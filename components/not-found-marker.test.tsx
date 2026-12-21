import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";

const nav = vi.hoisted(() => ({ path: "/library/areas" }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.path }));
vi.mock("./program-context", () => ({ useProgramContext: () => ({ context: "one_dhs" }) }));
vi.mock("./resource-creation-link", () => ({ ResourceCreationLink: () => null }));
vi.mock("@/lib/program/agency-zone", async original => ({
  ...(await original<typeof import("@/lib/program/agency-zone")>()), agencyZoneEnabled: true,
}));

import { ResourceActions } from "./dsd-saved-resources";
import { NotFoundMarker } from "./not-found-marker";
import { PageAsk } from "./page-ask";

const fetchMock = vi.fn(async (address: string) => Response.json({ available: true, address }));
beforeEach(() => { nav.path = "/library/areas"; fetchMock.mockClear(); vi.stubGlobal("fetch", fetchMock); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); localStorage.clear(); });

describe("page frame controls on a page that does not exist", () => {
  it("an existing page keeps Save resource and asks whether the learning assistant is available", async () => {
    render(<><ResourceActions /><main><h1>Areas</h1></main></>);
    await act(async () => {});
    expect(screen.getByRole("button", { name: "Save resource" })).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain("/api/learn/resources?resourcePath=%2Flibrary%2Fareas");
  });

  it("the not-found page shows no Save control, no page Ask, and sends no learning-assistant request", async () => {
    // Same order as app/layout.tsx: the frame controls come before the page, which here is app/not-found.tsx.
    render(<><ResourceActions /><main><NotFoundMarker /><h1>We could not find that page</h1></main><PageAsk /></>);
    await act(async () => {});
    expect(screen.queryByRole("button", { name: /Save resource|Saved to My work/ })).toBeNull();
    expect(screen.queryByText(/Ask about this page/i)).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("the controls return when the reader moves on to a page that exists", async () => {
    const view = render(<><ResourceActions /><main><NotFoundMarker /></main></>);
    await act(async () => {});
    nav.path = "/library/other";
    view.rerender(<><ResourceActions /><main><h1>Other</h1></main></>);
    await act(async () => {});
    expect(screen.getByRole("button", { name: "Save resource" })).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
