import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
vi.mock("./request", () => ({ ownerFromCookies: async () => null, ownerFromRequest: async () => null }));
vi.mock("./team-request", () => ({ teamMemberFromCookies: async () => null, teamMemberFromRequest: async () => null }));
import { analysisRoleFromCookies, analysisRoleFromRequest, EQUITY_WORKSPACE_OPEN } from "./consultant-or-team";

/** Owner decision, December 21, 2026: no anonymous access to the Equity workspace or the team space. */
describe("the Equity workspace requires a sign-in", () => {
  it("gives a visitor who has not signed in no role, so every workspace route refuses them", async () => {
    expect(EQUITY_WORKSPACE_OPEN).toBe(false);
    expect(await analysisRoleFromCookies()).toBeNull();
    expect(await analysisRoleFromRequest({} as never)).toBeNull();
  });
});
