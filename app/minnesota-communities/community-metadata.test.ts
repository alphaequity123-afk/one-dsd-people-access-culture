import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ available: true, readingTitle: "Published community title", briefTitle: "Source title" }));
vi.mock("@/components/community-design-page", () => ({ CommunityDesignPage: () => null }));
vi.mock("@/lib/content/community-design", () => ({
  communityDesignEnabled: () => true,
  communityReading: (id: string) => id === "known" ? { title: "Archived source title" } : undefined,
}));
vi.mock("@/lib/content/briefs", () => ({ getBrief: (id: string) => id === "known" ? { title: "Source title" } : undefined }));
vi.mock("@/components/editable-surface", () => ({
  EditableSurfaceRegion: () => null,
  prepareEditableSurface: async () => ({ available: state.available, canEdit: true, values: { title: state.readingTitle } }),
}));
vi.mock("@/lib/content/staff-surface-registry", () => ({
  communityBriefSurfaceId: (id: string) => `brief.${id}`,
  applyCommunityBriefValues: () => ({ title: state.briefTitle }),
  stringValue: (values: Record<string, string>, key: string) => values[key],
}));
vi.mock("@/lib/intelligence/orchestrator", () => ({ communityBrief: vi.fn(), paused: async () => true }));

import { generateMetadata } from "./[id]/page";

describe("community page titles", () => {
  beforeEach(() => { state.available = true; state.readingTitle = "Published community title"; state.briefTitle = "Source title"; });
  it("uses the published reading title instead of the archived source", async () => {
    expect(await generateMetadata({ params: Promise.resolve({ id: "known" }) })).toEqual({ title: "Published community title (Minnesota Communities)" });
  });
  it("uses an owner-edited brief title just as the page does", async () => {
    state.briefTitle = "Edited community title";
    expect(await generateMetadata({ params: Promise.resolve({ id: "known" }) })).toEqual({ title: "Edited community title (Minnesota Communities)" });
  });
  it("does not expose withdrawn titles, including to an editor", async () => {
    state.available = false;
    expect(await generateMetadata({ params: Promise.resolve({ id: "known" }) })).toEqual({ title: "Minnesota Communities" });
  });
  it("keeps unknown communities generic", async () => {
    expect(await generateMetadata({ params: Promise.resolve({ id: "missing" }) })).toEqual({ title: "Minnesota Communities" });
  });
});
