import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { GeffenReadAloud } from "./geffen-read-aloud";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("lesson read-aloud (Kelly's area, owner rule 2026-12-20)", () => {
  it("asks for Kelly by name and tells the reader when her voice cannot be produced", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
    const send = vi.fn(async () => Response.json({ error: "Listening is not available yet. The written answer is still here." }, { status: 503 }));
    vi.stubGlobal("fetch", send);
    render(<GeffenReadAloud text="A lesson passage." label="Passage" />);
    fireEvent.click(screen.getByRole("button", { name: "Listen: Passage" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Audio is unavailable right now."));
    expect(send).toHaveBeenCalledTimes(1);
    const [address, init] = send.mock.calls[0] as unknown as [string, RequestInit];
    expect(address).toBe("/api/ask/voice");
    expect(JSON.parse(String(init.body))).toEqual({ text: "A lesson passage.", voice: "kelly" });
  });

  it("sends an answer to Ask's voice by naming no voice, never Kelly", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
    const send = vi.fn(async () => Response.json({ error: "Listening is not available yet." }, { status: 503 }));
    vi.stubGlobal("fetch", send);
    render(<GeffenReadAloud text="An answer to a question." label="Answer" area="ask" />);
    fireEvent.click(screen.getByRole("button", { name: "Listen: Answer" }));
    await waitFor(() => expect(send).toHaveBeenCalledTimes(1));
    const [address, init] = send.mock.calls[0] as unknown as [string, RequestInit];
    expect(address).toBe("/api/ask/voice");
    expect(JSON.parse(String(init.body))).toEqual({ text: "An answer to a question." });
  });
});
