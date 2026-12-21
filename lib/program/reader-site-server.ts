import "server-only";
import { headers } from "next/headers";
import { agencyZoneEnabled } from "./agency-zone";
import { DIRECT_READER, readerSite, type ReaderSite } from "./reader-site";

/** The reader's site for the current request. Outside the connected program there are no front doors. */
export async function requestReaderSite(): Promise<ReaderSite> {
  if (!agencyZoneEnabled) return DIRECT_READER;
  const store = await headers();
  return readerSite(name => store.get(name));
}
