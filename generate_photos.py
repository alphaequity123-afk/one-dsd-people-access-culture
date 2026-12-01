"""Generate the replacement cover and community photos with Gemini on Google Cloud (Vertex AI).

Run on your own computer, where gcloud is already signed in:

    python generate_photos.py

It bills your Google Cloud project (your credits), shows the plan and the estimated cost,
and asks before it spends anything. Pictures are saved in candidates/ and, when the run ends,
committed and pushed to this branch so they can be reviewed. Running it again skips pictures
that already exist, so an interrupted run can simply be started again.

Options:
    --project ID      Google Cloud project to bill (default: gcloud's current project)
    --per-item N      pictures to make for each course (default 2, so the best can be chosen)
    --only KEY,KEY    make pictures only for these keys (used to redo rejected ones)
    --model NAME      Gemini image model (default: tries the models in MODELS in order)
    --yes             skip the confirmation question
    --no-push         do not commit and push at the end
"""
import argparse
import base64
import concurrent.futures
import json
import pathlib
import shutil
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "candidates"
MODELS = ["gemini-3-pro-image", "gemini-3-pro-image-preview", "gemini-3.1-flash-image", "gemini-2.5-flash-image"]
PRICE_PER_IMAGE = {"gemini-3-pro-image": 0.134, "gemini-3-pro-image-preview": 0.134, "gemini-3.1-flash-image": 0.067, "gemini-2.5-flash-image": 0.039}


def gcloud(*args):
    exe = shutil.which("gcloud") or shutil.which("gcloud.cmd")
    if not exe:
        sys.exit("gcloud was not found. Install the Google Cloud CLI and run: gcloud auth login")
    return subprocess.run([exe, *args], capture_output=True, text=True, check=False)


class Token:
    def __init__(self):
        self.lock = threading.Lock()
        self.value, self.at = None, 0.0

    def get(self):
        with self.lock:
            if not self.value or time.time() - self.at > 1500:
                result = gcloud("auth", "print-access-token")
                if result.returncode != 0 or not result.stdout.strip():
                    sys.exit("gcloud is not signed in. Run: gcloud auth login\n" + result.stderr)
                self.value, self.at = result.stdout.strip(), time.time()
            return self.value


def call(project, model, prompt, token, jpeg=True):
    url = f"https://aiplatform.googleapis.com/v1/projects/{project}/locations/global/publishers/google/models/{model}:generateContent"
    config = {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "3:2"}}
    if jpeg:
        config["imageConfig"]["imageOutputOptions"] = {"mimeType": "image/jpeg", "compressionQuality": 88}
    body = {"contents": [{"role": "user", "parts": [{"text": prompt}]}], "generationConfig": config}
    request = urllib.request.Request(url, data=json.dumps(body).encode(), method="POST",
                                     headers={"Authorization": f"Bearer {token.get()}", "Content-Type": "application/json"})
    with urllib.request.urlopen(request, timeout=300) as response:
        data = json.load(response)
    for candidate in data.get("candidates", []):
        for part in candidate.get("content", {}).get("parts", []):
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                return base64.b64decode(inline["data"]), inline.get("mimeType", "image/png")
    reason = (data.get("candidates") or [{}])[0].get("finishReason") or data.get("promptFeedback")
    raise RuntimeError(f"no picture returned ({reason})")


def pick_model(project, token, wanted):
    for model in ([wanted] if wanted else MODELS):
        try:
            call(project, model, "Photorealistic photograph of a calm Minnesota lake at dawn. No text.", token)
            return model, True
        except urllib.error.HTTPError as error:
            detail = error.read().decode(errors="replace")[:400]
            if error.code == 400 and "imageOutputOptions" in detail:
                call(project, model, "Photorealistic photograph of a calm Minnesota lake at dawn. No text.", token, jpeg=False)
                return model, False
            if error.code == 403 and "aiplatform" in detail.lower() and "disabled" in detail.lower():
                sys.exit("The Vertex AI API is off in this project. Turn it on with:\n  gcloud services enable aiplatform.googleapis.com\nthen run this again.")
            print(f"  {model}: not available here ({error.code}), trying the next model")
    sys.exit("None of the Gemini image models answered. Check that Vertex AI is enabled and billing is on.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--project")
    parser.add_argument("--per-item", type=int, default=2)
    parser.add_argument("--only")
    parser.add_argument("--model")
    parser.add_argument("--yes", action="store_true")
    parser.add_argument("--no-push", action="store_true")
    args = parser.parse_args()

    project = args.project or gcloud("config", "get-value", "project").stdout.strip()
    if not project:
        sys.exit("No Google Cloud project is set. Run with --project YOUR_PROJECT_ID")
    items = json.loads((HERE / "prompts.json").read_text(encoding="utf-8"))
    items = [item for item in items if not item.get("skip")]
    if args.only:
        keys = set(args.only.split(","))
        items = [item for item in items if item["key"] in keys]
    OUT.mkdir(exist_ok=True)
    jobs = [(item, n) for item in items for n in range(1, args.per_item + 1)
            if not any(OUT.glob(f"{item['key']}--{n}.*"))]
    token = Token()
    print(f"Project: {project}")
    model, jpeg = pick_model(project, token, args.model)
    cost = len(jobs) * PRICE_PER_IMAGE.get(model, 0.134)
    print(f"Model: {model}\nPictures to make: {len(jobs)} ({len(items)} subjects x {args.per_item})\nEstimated cost: about ${cost:.2f} of your Google Cloud credits")
    if not jobs:
        print("Nothing left to make.")
    elif not args.yes and input("Go ahead? (y/n) ").strip().lower() not in ("y", "yes"):
        sys.exit("Stopped. Nothing was spent beyond one small test picture.")

    made, failed, lock = 0, [], threading.Lock()

    def work(job):
        nonlocal made
        item, n = job
        for attempt in range(4):
            try:
                data, mime = call(project, model, item["prompt"], token, jpeg)
                ext = ".jpg" if "jpeg" in mime else ".png"
                (OUT / f"{item['key']}--{n}{ext}").write_bytes(data)
                with lock:
                    made += 1
                    print(f"  [{made}/{len(jobs)}] {item['key']} #{n}")
                return
            except urllib.error.HTTPError as error:
                if error.code in (429, 500, 503) and attempt < 3:
                    time.sleep(20 * (attempt + 1))
                    continue
                message = f"{error.code} {error.read().decode(errors='replace')[:200]}"
            except Exception as error:  # noqa: BLE001
                message = str(error)
                if attempt < 1:
                    continue
            with lock:
                failed.append((item["key"], n, message))
            return

    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(work, jobs))

    log = {"project": project, "model": model, "made": made, "failed": failed,
           "estimated_cost_usd": round(made * PRICE_PER_IMAGE.get(model, 0.134) + PRICE_PER_IMAGE.get(model, 0.134), 2),
           "finished": time.strftime("%Y-%m-%d %H:%M:%S")}
    runs = HERE / "runs.json"
    history = json.loads(runs.read_text()) if runs.exists() else []
    history.append(log)
    runs.write_text(json.dumps(history, indent=1))
    print(f"\nMade {made} pictures, {len(failed)} failed, about ${log['estimated_cost_usd']} spent.")
    for key, n, message in failed:
        print(f"  failed: {key} #{n}: {message}")

    if not args.no_push and made:
        git = shutil.which("git")
        tracked = set(subprocess.run([git, "ls-files", "candidates"], cwd=HERE, capture_output=True, text=True).stdout.split())
        new = sorted(str(p.relative_to(HERE)).replace("\\", "/") for p in OUT.iterdir() if p.is_file())
        new = [p for p in new if p not in tracked]
        ok = True
        for start in range(0, len(new), 60):  # small pushes, so a slow connection does not fail one huge push
            chunk = new[start:start + 60]
            subprocess.run([git, "add", *chunk, "runs.json"], cwd=HERE, check=True)
            subprocess.run([git, "commit", "-m", f"Gemini photo candidates {start + 1}-{start + len(chunk)} ({model})"], cwd=HERE, check=True)
            ok = subprocess.run([git, "push", "origin", "HEAD"], cwd=HERE).returncode == 0 and ok
        print("Pushed. Claude can review them now." if ok else "A push failed; run 'git push' in this folder.")


if __name__ == "__main__":
    main()
