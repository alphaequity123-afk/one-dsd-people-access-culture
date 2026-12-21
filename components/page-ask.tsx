"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { agencyZoneEnabled } from "@/lib/program/agency-zone";
import { useReaderHref } from "@/components/reader-site";
import { useNotFoundPage } from "@/lib/client/not-found-page";

/**
 * Ask about this page (owner, 2026-12-01): on a community brief or any other page here, the person can question
 * the page they are reading, in place. The question goes to the program's Ask with this page's own text, and Ask
 * searches the whole library and the web at the same time, then writes one answer. The person can dictate the
 * question (the words appear in the box; they send it) and hear the answer read aloud in John's voice.
 * Pages here are always shown through the One DSD front door, whose Ask answers at /api/ask on the same site.
 */
type Citation = { n: number; slug: string; title: string; parentTitle: string | null; sourceUrl: string | null };
type Turn = { question: string; answer: string; citations: Citation[]; followUps: string[]; done: boolean };

const WITHOUT_PAGE_ASK = /^\/(ask|embedded-tools|share|owner|manage)(\/|$)/;
const PAGE_TEXT_LIMIT = 24_000;
const clean = (value: string | null | undefined, max: number) => (value ?? "").replace(/\s+/g, " ").trim().slice(0, max);

/** The page's own words, folded sections included: no menus, buttons, form fields, hidden parts or Ask itself. */
export function pageText(main: Element): string {
  const copy = main.cloneNode(true) as Element;
  copy.querySelectorAll("input, textarea, select, button, script, style, noscript, [hidden], [aria-hidden='true'], nav, [data-ask-panel], #dsd-ask-panel").forEach(node => node.remove());
  copy.querySelectorAll("p, li, h1, h2, h3, h4, h5, h6, div, section, article, summary, td, th, br, dt, dd, a").forEach(node => node.after(" "));
  return clean(copy.textContent, PAGE_TEXT_LIMIT);
}

export const isWebSource = (c: Citation) => /^web-\d+$/.test(c.slug) && /^https?:\/\//.test(c.sourceUrl ?? "");
const sourceHref = (c: Citation, link: (href: string) => string) => isWebSource(c) ? c.sourceUrl! : link(`/r/${c.slug}`);

/** Bold, italic and source marks; nothing else is turned into markup. */
function inline(text: string, turn: number): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[\d+(?:\s*[,;]\s*\d+)*\]|(?<![\w*])\*(?![\s*])[^*\n]+?(?<!\s)\*(?![\w*]))/).map((part, i) => {
    const mark = part.match(/^\[(\d+(?:\s*[,;]\s*\d+)*)\]$/);
    if (mark) return mark[1].split(/[,;]/).map(n => <sup key={`${i}-${n}`}><a href={`#page-ask-source-${turn}-${n.trim()}`} aria-label={`Source ${n.trim()}`}>[{n.trim()}]</a></sup>);
    if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{inline(part.slice(2, -2), turn)}</strong>;
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={i}>{inline(part.slice(1, -1), turn)}</em>;
    return part;
  });
}
export function AnswerBody({ text, turn }: { text: string; turn: number }) {
  return <>{text.split(/\n{2,}/).filter(Boolean).map((block, i) => {
    const lines = block.split("\n").filter(line => line.trim());
    if (lines.every(line => /^[-*]\s+/.test(line))) return <ul key={i}>{lines.map((line, j) => <li key={j}>{inline(line.replace(/^[-*]\s+/, ""), turn)}</li>)}</ul>;
    if (lines.every(line => /^\d+\.\s+/.test(line))) return <ol key={i}>{lines.map((line, j) => <li key={j}>{inline(line.replace(/^\d+\.\s+/, ""), turn)}</li>)}</ol>;
    const heading = block.match(/^#{1,3}\s+(.+)$/);
    if (heading) return <h3 key={i}>{inline(heading[1], turn)}</h3>;
    return <p key={i}>{inline(block, turn)}</p>;
  })}</>;
}

/** Plays an answer in John's voice from the program's read-aloud service, one clip after another. */
async function readAloud(text: string, signal: AbortSignal, onAudio: (audio: HTMLAudioElement) => void) {
  const spoken = text.replace(/\s*\[\d+(?:\s*[,;]\s*\d+)*\]/g, "").replace(/[*_#`>]/g, "").replace(/\s+/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim().slice(0, 10_000);
  const request = { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: spoken, voice: "john" }), signal };
  const reply = await fetch("/api/ask/read-aloud", request);
  if (!reply.ok || !reply.body) throw new Error("voice unavailable");
  const reader = reply.body.getReader(), decoder = new TextDecoder();
  let receivedAudio = false;
  let pending = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done || signal.aborted) break;
    pending += decoder.decode(value, { stream: true });
    let at: number;
    // One packet per line: "data: {...}" from the front door's voice route, plain "{...}" from this program's.
    while ((at = pending.indexOf("\n")) >= 0) {
      const line = pending.slice(0, at).replace(/^data:\s*/, "").trim(); pending = pending.slice(at + 1);
      if (!line.startsWith("{")) continue;
      const packet = JSON.parse(line);
      if (packet.error) throw new Error("voice could not finish");
      if (!packet.audio) continue;
      receivedAudio = true;
      const bytes = Uint8Array.from(atob(packet.audio), c => c.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: "audio/wav" }));
      const audio = new Audio(url); onAudio(audio);
      await new Promise<void>((resolve, reject) => {
        audio.onended = () => resolve(); audio.onpause = () => resolve(); audio.onerror = () => reject(new Error("audio failed"));
        signal.addEventListener("abort", () => { audio.pause(); resolve(); }, { once: true });
        void audio.play().catch(reject);
      }).finally(() => URL.revokeObjectURL(url));
    }
  }
  if (!receivedAudio && !signal.aborted) throw new Error("No audio received");
}

type Recognition = { lang: string; continuous: boolean; interimResults: boolean; onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null; start(): void; stop(): void; abort(): void };
const recognitionConstructor = () => typeof window === "undefined" ? undefined : ((window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }).SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: new () => Recognition }).webkitSpeechRecognition);

const MIC = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>;
const STOP = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="1.5" /></svg>;
const SPEAKER = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>;
const SEND = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>;

export function PageAsk() {
  const path = usePathname() ?? "/";
  const link = useReaderHref();
  const missing = useNotFoundPage(path);
  const own = useRef<HTMLElement>(null);
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [canDictate, setCanDictate] = useState(false);
  const [dictating, setDictating] = useState(false);
  const [reading, setReading] = useState<number | null>(null);
  const recognition = useRef<Recognition | null>(null);
  const playing = useRef<{ controller: AbortController; audio?: HTMLAudioElement } | null>(null);
  useEffect(() => { setCanDictate(Boolean(recognitionConstructor())); }, []);
  useEffect(() => () => { recognition.current?.abort(); playing.current?.controller.abort(); }, []);
  useEffect(() => { setTurns([]); setQuestion(""); setError(""); }, [path]);
  if (!agencyZoneEnabled || missing || path === "/" || WITHOUT_PAGE_ASK.test(path)) return null;

  function stopDictation() { recognition.current?.stop(); recognition.current = null; setDictating(false); }
  function toggleDictation() {
    if (dictating) { stopDictation(); return; }
    const Impl = recognitionConstructor();
    if (!Impl) return;
    setError("");
    const before = question.trim();
    const r = new Impl(); recognition.current = r;
    r.lang = navigator.language || "en-US"; r.continuous = true; r.interimResults = true;
    let finalText = "";
    r.onresult = event => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) { const res = event.results[i]; if (res.isFinal) finalText += res[0].transcript; else interim += res[0].transcript; }
      setQuestion(`${before ? before + " " : ""}${(finalText + interim).trim()}`.slice(0, 2000));
    };
    r.onerror = event => { if (event.error === "not-allowed" || event.error === "service-not-allowed") setError("Allow microphone access for this site to dictate your question."); stopDictation(); };
    r.onend = () => { if (recognition.current === r) { recognition.current = null; setDictating(false); } };
    r.start(); setDictating(true);
  }

  function toggleRead(turn: Turn, i: number) {
    playing.current?.controller.abort(); playing.current = null;
    if (reading === i) { setReading(null); return; }
    const controller = new AbortController(); const holder: { controller: AbortController; audio?: HTMLAudioElement } = { controller };
    playing.current = holder; setReading(i);
    readAloud(turn.answer, controller.signal, audio => { holder.audio = audio; })
      .catch(() => { if (!controller.signal.aborted) setError("This answer couldn't be read aloud right now. The written answer is here."); })
      .finally(() => { if (playing.current === holder) { playing.current = null; setReading(null); } });
  }

  async function submit(event?: React.FormEvent, asked?: string) {
    event?.preventDefault();
    const q = (asked ?? question).trim();
    if (!q || busy) return;
    stopDictation(); playing.current?.controller.abort(); setReading(null);
    setBusy(true); setError("");
    const main = own.current?.closest("main") ?? document.querySelector("main");
    const screen = main ? { path: window.location.pathname.slice(0, 300), title: clean(main.querySelector("h1")?.textContent || document.title.split(" | ")[0], 300), text: pageText(main) || undefined } : undefined;
    const earlier = turns;
    const show = (turn: Partial<Turn>) => setTurns([...earlier, { question: q, answer: "", citations: [], followUps: [], done: false, ...turn }]);
    show({});
    try {
      const response = await fetch("/api/ask", { method: "POST", headers: { "content-type": "application/json", accept: "application/x-ndjson" },
        body: JSON.stringify({ question: q, history: earlier.slice(-3).map(t => ({ question: t.question, answer: t.answer.slice(0, 12000) })), ...(screen ? { screen } : {}) }) });
      if (!response.ok || !response.body) throw new Error((await response.json().catch(() => ({}))).error || "An answer could not be completed. Please try again.");
      const reader = response.body.getReader(), decoder = new TextDecoder();
      let pending = "", written = "", finished = false;
      const handle = (line: string) => {
        if (!line.trim()) return;
        const e = JSON.parse(line);
        if (e.type === "text") { written += e.delta; show({ answer: written.split(/^[ \t]*[*_#]*[ \t]*Questions to explore next/im)[0] }); }
        else if (e.type === "restart") { written = ""; show({}); }
        else if (e.type === "done") { finished = true; show({ answer: String(e.answer ?? written), citations: Array.isArray(e.citations) ? e.citations : [], followUps: Array.isArray(e.followUps) ? e.followUps.filter((f: unknown): f is string => typeof f === "string").slice(0, 3) : [], done: true }); }
        else if (e.type === "error") throw new Error(e.error || "An answer could not be completed. Please try again.");
      };
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        pending += decoder.decode(value, { stream: true });
        let at: number;
        while ((at = pending.indexOf("\n")) >= 0) { handle(pending.slice(0, at)); pending = pending.slice(at + 1); }
      }
      if (pending.trim()) handle(pending);
      if (!finished) throw new Error("An answer could not be completed. Please try again.");
      setQuestion("");
    } catch (e) {
      setTurns(earlier);
      setError(e instanceof Error ? e.message : "An answer could not be completed. Please try again.");
    } finally { setBusy(false); }
  }

  const last = turns.length - 1;
  return <section ref={own} id="page-ask" className="page-ask dsd-shell" data-ask-panel aria-labelledby="page-ask-title">
    <h2 id="page-ask-title">Ask about this page</h2>
    <form className="page-ask-composer" onSubmit={submit}>
      <label htmlFor="page-ask-question" className="sr-only">Ask about this page</label>
      <textarea id="page-ask-question" rows={2} maxLength={2000} value={question} onChange={e => setQuestion(e.target.value)}
        placeholder={dictating ? "Listening…" : "Ask about this page. Leave out names and case details."}
        onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} />
      <span className="page-ask-icons">
        {canDictate ? <button type="button" className="page-ask-icon" aria-pressed={dictating} onClick={toggleDictation} disabled={busy} aria-label={dictating ? "Stop dictation" : "Dictate"} title={dictating ? "Stop" : "Dictate"}>{dictating ? STOP : MIC}</button> : null}
        <button type="submit" className="page-ask-icon page-ask-send" aria-disabled={busy} aria-label="Send" title="Send">{SEND}</button>
      </span>
    </form>
    <p className="sr-only" role="status" aria-live="polite">{busy ? "Thinking…" : turns.length ? "Answer ready." : ""}</p>
    {error ? <p className="page-ask-error" role="alert">{error}</p> : null}
    {turns.length ? <div className="page-ask-log" role="log" aria-label="Conversation about this page" aria-busy={busy}>
      {turns.map((turn, i) => <article key={i} className="page-ask-turn">
        <p className="page-ask-you">{turn.question}</p>
        <div className="page-ask-reply">
          {turn.answer ? <AnswerBody text={turn.answer} turn={i} /> : <p className="page-ask-thinking">Thinking…</p>}
          {turn.done ? <div className="page-ask-tools">
            <button type="button" className="page-ask-icon" aria-pressed={reading === i} onClick={() => toggleRead(turn, i)} aria-label={reading === i ? "Stop reading aloud" : "Read aloud"} title={reading === i ? "Stop" : "Read aloud"}>{reading === i ? STOP : SPEAKER}</button>
          </div> : null}
          {turn.done && turn.followUps.length && i === last && !busy ? <div className="page-ask-next" role="group" aria-label="Next questions">
            {turn.followUps.map(f => <button type="button" key={f} onClick={() => { setQuestion(f); void submit(undefined, f); }}>{f}</button>)}
          </div> : null}
          {turn.citations.length ? <details className="page-ask-sources"><summary>Sources ({turn.citations.length})</summary><ol>
            {turn.citations.map(c => <li key={c.n} id={`page-ask-source-${i}-${c.n}`} value={c.n}><a href={sourceHref(c, link)} {...(isWebSource(c) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.parentTitle ? `${c.parentTitle} › ` : ""}{c.title.replace(/^Web:\s*/, "")}</a>{isWebSource(c) ? <span className="page-ask-web"> (web)</span> : null}</li>)}
          </ol></details> : null}
        </div>
      </article>)}
    </div> : null}
  </section>;
}
