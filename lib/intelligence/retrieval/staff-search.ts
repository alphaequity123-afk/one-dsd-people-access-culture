import { engagementPdfDocs } from "./engagement-pdf-docs";
import { citationEvidenceFromDocs } from "./evidence";
import "server-only";

import {
  loadStaffContentSnapshot,
  type StaffProgramScope,
} from "@/lib/content/staff-publications";
import {
  docsFromStaffContent,
  searchDocs,

  type Citation,
  type Doc,
  type SearchHit,
  type SearchOptions,
} from "./search";
import type { AskIntent } from "@/lib/content/types";
import { publicRetrievalDocumentEligible } from "./public-course-boundary";
import { riseLessonDocs } from "./rise-lesson-docs";

export async function indexedStaffDocs(scope?: StaffProgramScope): Promise<Doc[]> {
  const snapshot = await loadStaffContentSnapshot({ scope });
  // Rise lessons are data in the repository rather than publications in the content database, so they
  // are added here, where search, semantic retrieval and citations all read from. They pass through the
  // same eligibility check as everything else, so a retired course cannot return by this route.
  return [...docsFromStaffContent(snapshot), ...engagementPdfDocs(snapshot.items), ...riseLessonDocs()].filter(publicRetrievalDocumentEligible);
}

export async function corpusSearchAsync(
  query: string,
  options: SearchOptions = {},
  scope?: StaffProgramScope,
): Promise<SearchHit[]> {
  return searchDocs(query, await indexedStaffDocs(scope), options);
}

export async function semanticRetrieveAsync(
  query: string,
  intents: AskIntent[],
  limit = 5,
  scope?: StaffProgramScope,
): Promise<SearchHit[]> {
  const { localSemanticRetrieve } = await import("./local-semantic"); return localSemanticRetrieve(query, intents, await indexedStaffDocs(scope), limit);
}

export async function citationAttachAsync(hits: SearchHit[], scope?: StaffProgramScope): Promise<Citation[]> {
  return citationEvidenceFromDocs(hits, await indexedStaffDocs(scope));
}

