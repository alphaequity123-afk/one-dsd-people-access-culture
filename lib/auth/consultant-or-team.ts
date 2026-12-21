import "server-only";
import type { NextRequest } from "next/server";
import { ownerFromCookies, ownerFromRequest } from "./request";
import { teamMemberFromCookies, teamMemberFromRequest } from "./team-request";

// The equity analysis tools (the Equity Analysis Toolkit and the Equity Policy Analyzer) are
// for the Equity and Inclusion Operations Consultant and the One DSD Team.
//
// Owner decision, December 21, 2026, replacing the open workspace of November 6: no anonymous access at all. A
// visitor who has not signed in cannot read, create, change, delete or upload anything in the Equity workspace or the
// team space (a check that day found that anyone could). The program owner keeps full rights to edit, delete and
// change anything in the application at any time, through the owner's sign-in. A team session, if team sign-in is
// ever reopened, is still recorded as the One DSD Team.
export const EQUITY_WORKSPACE_OPEN: boolean = false;

export type AnalysisRole = "consultant" | "team";

/** The role behind a request, or null when a sign-in is required and absent. */
export async function analysisRoleFromRequest(request: NextRequest): Promise<AnalysisRole | null> {
  if (await ownerFromRequest(request)) return "consultant";
  if (await teamMemberFromRequest(request)) return "team";
  return EQUITY_WORKSPACE_OPEN ? "consultant" : null;
}

/** The role behind a server-rendered page, or null when a sign-in is required and absent. */
export async function analysisRoleFromCookies(): Promise<AnalysisRole | null> {
  try {
    if (await ownerFromCookies()) return "consultant";
    if (await teamMemberFromCookies()) return "team";
  } catch { /* no cookies in this context */ }
  return EQUITY_WORKSPACE_OPEN ? "consultant" : null;
}

export const ROLE_LABELS: Record<AnalysisRole, string> = {
  consultant: "Equity and Inclusion Operations Consultant",
  team: "One DSD Team",
};
