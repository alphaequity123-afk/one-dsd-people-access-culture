/**
 * Pages search must know about that the program library does not list, and the current address of pages that
 * have a newer version. Search only; Ask keeps its own list.
 */
import type { Doc } from "@/lib/intelligence/retrieval/search";

const page = (id: string, title: string, href: string, summary: string, tags: string[]): Doc => ({
  kind: "content", id: `page-${id}`, title, href, authority: "program_reference", type: "page", status: "published", reviewDate: "",
  scope: "public", summary, text: summary, tags, intents: [], graphRelated: [],
});

export const programPageDocs = (): Doc[] => [
  page("research-and-evidence", "Research and evidence", "/research-and-evidence",
    "Find the studies, data, laws, guidance and community background behind the work, and see what kind of evidence each one is.",
    ["research", "evidence", "studies", "data", "laws", "guidance", "training basis"]),
  page("cq-research", "Cultural intelligence research and articles", "/learn/cultural-intelligence/research",
    "What studies say about cultural intelligence, in plain language, with what each one may mean for your work.",
    ["cultural intelligence", "CQ", "research", "studies", "articles"]),
];

const CURRENT_STYLES = new Set(["adaptive-situational", "authoritarian", "charismatic", "coaching", "directive", "empowering", "ethical",
  "inclusive", "laissez-faire", "participative", "procedural", "servant", "shared", "transactional", "transformational", "transformative"]);

/**
 * The current page for an older leadership styles address. A section marker belongs to the older page, so it is
 * dropped when the page changes; every other address is returned unchanged, marker included.
 */
export function currentPageHref(href: string): string {
  const path = href.split("#")[0];
  if (path === "/learn/leadership-styles") return "/learn/leadership";
  const style = path.match(/^\/learn\/leadership-styles\/([a-z-]+)$/)?.[1];
  return style && CURRENT_STYLES.has(style) ? `/learn/leadership/styles/${style}` : href;
}

/** Older titles carry the earlier collection's name in brackets, which the current page does not use. */
export function currentPageTitle(title: string, href: string): string {
  const current = currentPageHref(href);
  if (current === href) return title;
  // The older page titles its sections "Style name: section"; the current page is named for the style alone.
  if (current === "/learn/leadership") return "Leadership styles";
  const name = title.split(":")[0].replace(/^How (.+?) leadership resolves a conflict$/i, "$1 leadership").trim();
  return name.charAt(0).toUpperCase() + name.slice(1);
}
