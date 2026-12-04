"""Private, scale-to-zero Qwen voice in the approved John (C4) voice (owner, 2026-12-02).

John reads the leadership teaching aloud and, once the owner has heard him, answers spoken Ask. This is the
live voice Kelly has, with John's recording in place of hers: the same Qwen3-TTS 0.6B base model, the approved
reference used as a speaker identity only (x-vector), the same sampling settings, and the same short-opening, per-piece rendering behavior as Kelly. Every clip is checked against the approved reference before it
is sent.

It answers at two addresses, one for each kind of caller:
  web    the division program on Railway, which holds this workspace's Modal key (Modal-Key / Modal-Secret);
  staff  the public sites on Cloud Run, which prove who they are with their own Google service identity.

The reference is copied into the image at deploy time from cloud/voice/.private-john/identity.wav, a
Git-ignored copy of the approved C4 recording, so it never enters Git. load() verifies its hash.
"""

import hashlib
import io
import re
import time
from pathlib import Path

import modal


MODEL_ID = "Qwen/Qwen3-TTS-12Hz-0.6B-Base"
MODEL_REVISION = "5d83992436eae1d760afd27aff78a71d676296fc"
MODEL_DIR = "/opt/voice-model"
REFERENCE = "/opt/john/identity.wav"
JOHN_SHA256 = "b66b1c34a6aa25d52d47c1f51ff2e2fd0ebf7da16ef4b9a8afa85aa802e8ba86"
PROFILE = "approved-john-live-v1"
# The staff address accepts only the public sites' own Google service identity.
CALLER = "pac-run@project-a2308cbb-5248-45d0-9aa.iam.gserviceaccount.com"
AUDIENCE = "https://alphaequity123-afk--one-dsd-john-live-voice-johnvoice-staff.modal.run"
CPU_CORES = 2


def download_model():
    from huggingface_hub import snapshot_download

    snapshot_download(MODEL_ID, revision=MODEL_REVISION, local_dir=MODEL_DIR)


def speech_chunks(text):
    """Short first chunk for a quick start, then up to 24 words at sentence boundaries."""
    text = re.sub(r"\[\d+\]", "", text).replace("**", "").replace("`", "").strip()
    sentences = iter(re.split(r"(?<=[.!?])\s+|\n+", text))
    pending = next(sentences, "").split()
    if not pending:
        return
    if len(pending) <= 8:
        count = len(pending)
    else:
        count = next((index for index in range(7, 3, -1) if pending[index - 1].endswith((",", ";", ":"))), 6)
    yield " ".join(pending[:count])
    pending = pending[count:]
    for sentence in sentences:
        pending.extend(sentence.split())
        while len(pending) > 24:
            yield " ".join(pending[:24])
            pending = pending[24:]
        if len(pending) >= 10:
            yield " ".join(pending)
            pending = []
    while pending:
        yield " ".join(pending[:24])
        pending = pending[24:]



image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("libsndfile1", "sox")
    .pip_install("torch==2.11.0", "torchaudio==2.11.0", index_url="https://download.pytorch.org/whl/cu128")
    .pip_install("qwen-tts==0.1.1", "transformers==4.57.3", "huggingface-hub==0.36.2", "soundfile==0.14.0", "fastapi==0.115.12", "google-auth==2.40.3", "requests==2.32.4")
    .run_function(download_model)
    .add_local_file(Path(__file__).parent / "voice_http.py", "/root/voice_http.py", copy=True)
    .add_local_file(Path(__file__).parent / ".private-john" / "identity.wav", REFERENCE, copy=True)
    .env({"HF_HUB_OFFLINE": "1", "TRANSFORMERS_OFFLINE": "1"})
)
app = modal.App("one-dsd-john-live-voice", image=image)


# Faster GPUs only; stays warm 20 minutes after the last answer so conversations are not slowed by start-up.
@app.cls(gpu=["L4", "A10", "L40S"], cpu=CPU_CORES, memory=8192, min_containers=0, max_containers=1,
         scaledown_window=1200, timeout=600)
@modal.concurrent(max_inputs=1)
class JohnVoice:
    @modal.enter()
    def load(self):
        import torch
        from qwen_tts import Qwen3TTSModel

        reference = Path(REFERENCE)
        if hashlib.sha256(reference.read_bytes()).hexdigest() != JOHN_SHA256:
            raise RuntimeError("Approved John reference checksum mismatch")
        torch.set_num_threads(CPU_CORES)
        torch.set_num_interop_threads(1)
        dtype = torch.bfloat16 if torch.cuda.is_bf16_supported(including_emulation=False) else torch.float16
        self.model = Qwen3TTSModel.from_pretrained(
            MODEL_DIR, device_map="cuda:0", dtype=dtype, attn_implementation="sdpa", local_files_only=True,
        )
        self.prompt = self.model.create_voice_clone_prompt(ref_audio=str(reference), ref_text="", x_vector_only_mode=True)

    def render(self, text):
        import soundfile
        import torch
        from torch.nn.functional import cosine_similarity

        deadline = time.monotonic() + 530
        for chunk in speech_chunks(text):
            for attempt in range(3):
                if time.monotonic() >= deadline:
                    raise TimeoutError("Voice generation deadline exceeded")
                seed = int(hashlib.sha256(f"john:{chunk}:{attempt}".encode()).hexdigest()[:8], 16)
                with torch.inference_mode():
                    torch.manual_seed(seed)
                    waves, rate = self.model.generate_voice_clone(
                        text=chunk, language="English", voice_clone_prompt=self.prompt,
                        non_streaming_mode=True, do_sample=True, top_k=20, top_p=.8,
                        temperature=.7, repetition_penalty=1.05, max_new_tokens=min(500, len(chunk.split()) * 14 + 180),
                    )
                    if rate != 24000 or not 0.4 <= len(waves[0]) / rate <= 35:
                        continue
                    candidate = self.model.create_voice_clone_prompt(ref_audio=(waves[0], rate), ref_text="", x_vector_only_mode=True)
                    score = cosine_similarity(candidate[0].ref_spk_embedding.reshape(1, -1).float(),
                                              self.prompt[0].ref_spk_embedding.reshape(1, -1).float()).item()
                if score >= 0.93:
                    output = io.BytesIO()
                    soundfile.write(output, waves[0], rate, format="WAV", subtype="PCM_16")
                    yield output.getvalue()
                    break
            else:
                raise RuntimeError("Rendered clip failed approved John verification")


    @modal.asgi_app(requires_proxy_auth=True)
    def web(self):
        from voice_http import create_app

        return create_app(self.render, voice="john", profile=PROFILE, verified_packets=True)

    @modal.asgi_app()
    def staff(self):
        from fastapi.responses import JSONResponse
        from google.auth.transport import requests as google_requests
        from google.oauth2 import id_token
        from voice_http import create_app

        web = create_app(self.render, voice="john", profile=PROFILE, verified_packets=True)
        checker = google_requests.Request()

        @web.middleware("http")
        async def only_staff_apps(request, call_next):
            header = request.headers.get("authorization", "")
            try:
                claims = id_token.verify_oauth2_token(header.removeprefix("Bearer ").strip(), checker, AUDIENCE)
                allowed = claims.get("email") == CALLER and claims.get("email_verified") is True
            except Exception:
                allowed = False
            if not allowed:
                return JSONResponse({"error": "Not found"}, status_code=404)
            return await call_next(request)

        return web
