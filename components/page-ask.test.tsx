// @vitest-environment jsdom
import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const nav = vi.hoisted(() => ({ path: "/minnesota-communities/african-american" }));
const zone = vi.hoisted(() => ({ on: true }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.path }));
vi.mock("@/lib/program/agency-zone", () => ({
  get agencyZoneEnabled() { return zone.on; },
  agencyHref: (href: string) => `https://front.example${href}`,
}));

import { AnswerBody, PageAsk, pageText } from "./page-ask";

const PAGE = "African American Minnesotans have deep roots in Rondo, a Saint Paul neighborhood split by I-94 in the 1960s.";
const stream = (events: unknown[]) => {
  const body = events.map(e => JSON.stringify(e)).join("\n") + "\n";
  const bytes = new TextEncoder().encode(body);
  return new Response(new ReadableStream({ start(c) { c.enqueue(bytes.slice(0, 40)); c.enqueue(bytes.slice(40)); c.close(); } }), { status: 200 });
};
const DONE = {
  type: "done",
  answer: "Rondo was **split by I-94** [1, 2], and the page says it in *one* line [1].",
  citations: [
    { n: 1, slug: "rondo-history", title: "Rondo history", parentTitle: "Library", sourceUrl: null },
    { n: 2, slug: "web-1", title: "Web: Rondo neighborhood", parentTitle: "mnhs.org", sourceUrl: "https://www.mnhs.org/rondo" },
  ],
  followUps: ["What happened to Rondo's businesses?"],
};

function mount() {
  return render(<main><article><h1>African American</h1><p>{PAGE}</p><nav>Menu Library Ask</nav><button>Share</button></article><PageAsk /></main>);
}

beforeEach(() => { nav.path = "/minnesota-communities/african-american"; zone.on = true; });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("Ask about this page", () => {
  it("sends the page's own words with the question and shows the answer in place, with sources", async () => {
    const fetchMock = vi.fn(async () => stream([{ type: "text", delta: "Rondo was " }, { type: "text", delta: "split." }, DONE]));
    vi.stubGlobal("fetch", fetchMock);
    mount();
    expect(screen.getByRole("heading", { name: "Ask about this page" })).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Ask about this page", { selector: "textarea" }), { target: { value: "Why was Rondo split?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    await screen.findByText("split by I-94");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/api/ask");
    const sent = JSON.parse(String(init.body));
    expect(sent.question).toBe("Why was Rondo split?");
    expect(sent.screen.path).toBe("/");
    expect(sent.screen.title).toBe("African American");
    expect(sent.screen.text).toContain(PAGE);
    expect(sent.screen.text).not.toMatch(/Menu Library|Share|Ask about this page/);

    // Grouped marks become one link each, to that turn's numbered source.
    const marks = screen.getAllByRole("link", { name: /^Source \d$/ }).map(a => a.getAttribute("href"));
    expect(marks).toEqual(["#page-ask-source-0-1", "#page-ask-source-0-2", "#page-ask-source-0-1"]);
    expect(screen.getByText("one").tagName).toBe("EM");
    const library = screen.getByRole("link", { name: /Rondo history/ });
    expect(library.getAttribute("href")).toBe("https://front.example/r/rondo-history");
    const web = screen.getByRole("link", { name: /Rondo neighborhood/ });
    expect(web.textContent).toBe("mnhs.org › Rondo neighborhood");
    expect(web.parentElement?.textContent).toBe("mnhs.org › Rondo neighborhood (web)");
    expect(web.getAttribute("href")).toBe("https://www.mnhs.org/rondo");
    expect(web.getAttribute("target")).toBe("_blank");
    expect(screen.getByRole("button", { name: "What happened to Rondo's businesses?" })).toBeTruthy();
    expect((screen.getByLabelText("Ask about this page", { selector: "textarea" }) as HTMLTextAreaElement).value).toBe("");
  });

  it("asks a follow-up with the earlier turn as history", async () => {
    const fetchMock = vi.fn(async () => stream([DONE]));
    vi.stubGlobal("fetch", fetchMock);
    mount();
    fireEvent.change(screen.getByLabelText("Ask about this page", { selector: "textarea" }), { target: { value: "Why was Rondo split?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    fireEvent.click(await screen.findByRole("button", { name: "What happened to Rondo's businesses?" }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const second = JSON.parse(String((fetchMock.mock.calls[1] as unknown as [string, RequestInit])[1].body));
    expect(second.question).toBe("What happened to Rondo's businesses?");
    expect(second.history).toEqual([{ question: "Why was Rondo split?", answer: DONE.answer }]);
  });

  it("dictation fills the box and never sends", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const held: { live?: { onresult: ((e: unknown) => void) | null } } = {};
    class FakeRecognition { lang = ""; continuous = false; interimResults = false; onresult: ((e: unknown) => void) | null = null; onend: (() => void) | null = null; onerror = null;
      start() { held.live = this as never; } stop() { this.onend?.(); } abort() {} }
    vi.stubGlobal("SpeechRecognition", FakeRecognition);
    mount();
    fireEvent.click(await screen.findByRole("button", { name: "Dictate" }));
    act(() => held.live!.onresult!({ resultIndex: 0, results: [{ isFinal: true, 0: { transcript: "what does the page say about Rondo" } }] }));
    expect((screen.getByLabelText("Ask about this page", { selector: "textarea" }) as HTMLTextAreaElement).value).toBe("what does the page say about Rondo");
    fireEvent.click(screen.getByRole("button", { name: "Stop dictation" }));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reads the answer aloud from the read-aloud service, without source marks", async () => {
    const fetchMock = vi.fn(async (url: string) => url === "/api/ask/speak" ? new Response("data: {\"done\":true}\n\n") : stream([DONE]));
    vi.stubGlobal("fetch", fetchMock);
    mount();
    fireEvent.change(screen.getByLabelText("Ask about this page", { selector: "textarea" }), { target: { value: "Why?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    fireEvent.click(await screen.findByRole("button", { name: "Read aloud" }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith("/api/ask/speak", expect.anything()));
    const spoken = JSON.parse(String((fetchMock.mock.calls.find(c => c[0] === "/api/ask/speak") as unknown as [string, RequestInit])[1].body)).text;
    expect(spoken).toBe("Rondo was split by I-94, and the page says it in one line.");
  });

  it("falls back to this program's voice route when the front door has no voice of its own", async () => {
    const fetchMock = vi.fn(async (url: string) => url === "/api/ask/speak" ? new Response(null, { status: 502 })
      : url === "/api/ask/read-aloud" ? new Response("{\"done\":true}\n") : stream([DONE]));
    vi.stubGlobal("fetch", fetchMock);
    mount();
    fireEvent.change(screen.getByLabelText("Ask about this page", { selector: "textarea" }), { target: { value: "Why?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    fireEvent.click(await screen.findByRole("button", { name: "Read aloud" }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith("/api/ask/read-aloud", expect.anything()));
    expect(screen.queryByText(/couldn.t be read aloud/i)).toBeNull();
  });

  it("shows the error and keeps the question when the answer fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => stream([{ type: "error", error: "Ask is busy right now." }])));
    mount();
    fireEvent.change(screen.getByLabelText("Ask about this page", { selector: "textarea" }), { target: { value: "Why?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Ask is busy right now.");
    expect((screen.getByLabelText("Ask about this page", { selector: "textarea" }) as HTMLTextAreaElement).value).toBe("Why?");
  });

  it("stays off the home page, Ask itself, and outside the front door", () => {
    for (const path of ["/", "/ask", "/embedded-tools/x", "/share/abc"]) {
      nav.path = path;
      const { container } = render(<PageAsk />);
      expect(container.innerHTML).toBe("");
      cleanup();
    }
    nav.path = "/minnesota-communities/somali"; zone.on = false;
    expect(render(<PageAsk />).container.innerHTML).toBe("");
  });

  it("pageText keeps folded sections and leaves out Ask's own panel", () => {
    const main = document.createElement("main");
    main.innerHTML = `<h1>Title</h1><p>Body text.</p><details><summary>More</summary><p>Hidden detail</p></details><section data-ask-panel><p>Earlier answer</p></section>`;
    const text = pageText(main);
    expect(text).toContain("Title");
    expect(text).toContain("Body text.");
    expect(text).toContain("More");
    expect(text).toContain("Hidden detail");
    expect(text).not.toContain("Earlier answer");
  });

  it("renders lists and headings in answers", () => {
    const { container } = render(<AnswerBody turn={3} text={"## Key points\n\n- First [2]\n- Second\n\n1. One\n2. Two"} />);
    expect(container.querySelector("h3")?.textContent).toBe("Key points");
    expect(container.querySelectorAll("ul li")).toHaveLength(2);
    expect(container.querySelectorAll("ol li")).toHaveLength(2);
    expect(container.querySelector("sup a")?.getAttribute("href")).toBe("#page-ask-source-3-2");
  });
});
