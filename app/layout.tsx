
import { SourceLink } from "@/components/app-link";
import type { Metadata } from "next";
import "./globals.css";
import "./program-design.css";
import "./dsd-calm.css";
import "./development.css";
import "./approved-palette.css";
import "./internal-pages.css";
import "./area-colors.css";
import "./inner-theme.css";
import "./calm-system.css";
import "./dsd-pilot.css";
import "./source-readings.css";
import "./hybrid-reading.css";
import "./unified-borrowed.css";
import "./recovered-theme.css";
import "./page-ask.css";
import "./print.css";
import { ArticleLayoutMarker, ArticleLayoutScript } from "@/components/article-layout-marker";
import { InternalPage } from "@/components/internal-page";
import { PageAsk } from "@/components/page-ask";
import { PageCopy } from "@/components/save-this-page";
import { OpenDetailsForHash } from "@/components/open-details-for-hash";
import { CourseMediaForPage } from "@/components/course-media-for-page";
import { PROGRAM } from "@/lib/constants";
import { PublishedProgramHeader } from "@/components/published-program-header";
import { PacFooter } from "@/components/pac-footer";
import { DsdResourceActions } from "@/components/dsd-workspace";
import { ProgramContextProvider } from "@/components/program-context";
import { requestedProductContext } from "@/lib/product/request-context";
import { prepareEditableSurface, type PreparedEditableSurface } from "@/components/editable-surface";
import { fallbackEditableSurface } from "@/lib/content/editable-surfaces";
import { UniversalEditor } from "@/components/universal-editor";
import { PageEditOverlay } from "@/components/page-edit-overlay";
import { editingModeFromCookies } from "@/lib/auth/request";
import { ChromeGate } from "@/components/chrome-gate";
import { NavigationStatus } from "@/components/navigation-status";
import { loadPublishedPageCopy } from "@/lib/content/page-copy";
import { staticPageCopy } from "@/lib/content/page-copy-contract";
import { offlineShareOrigin } from "@/lib/offline/mode";
import { SHARE_ORIGIN_META } from "@/lib/product/share-link";
import { frontDoorScript } from "@/lib/program/front-door";
import { brandFor } from "@/lib/program/reader-site";
import { requestReaderSite } from "@/lib/program/reader-site-server";
import { ReaderSiteProvider } from "@/components/reader-site";
import { riseCourses } from "@/lib/content/courses/rise/courses";

/** Pages shown on their own, with no website banner or footer: shared links, embedded tools and video courses. */
const STANDALONE_PREFIXES = ["/share/", "/embedded-tools/",
  ...riseCourses.filter(course => course.presentation === "video").map(course => `/courses/${course.id}`)];

/**
 * A shared page (/share/…) hides the full footer, but two facts from it must still
 * reach the reader: the privacy warning and the program's DHS-system boundary. Falls
 * back to the registry wording if the published footer copy cannot be read.
 */
function firstSentence(text: string): string {
  const end = text.indexOf(". ");
  return end >= 0 ? text.slice(0, end + 1) : text;
}

function secondSentence(text: string): string {
  const end = text.indexOf(". ");
  return end >= 0 ? text.slice(end + 2).trim() : "";
}

async function ShareProgramNotice() {
  let privacyText = staticPageCopy("footer").privacyText;
  try {
    const copy = await loadPublishedPageCopy("footer");
    if (copy) privacyText = copy.privacyText;
  } catch (error) {
    console.error("share notice footer copy unavailable", error instanceof Error ? `${error.name}: ${error.message}` : error);
  }
  const ownershipNote = secondSentence(PROGRAM.ownership) || PROGRAM.ownership;
  return (
    <footer className="share-program-notice wrap text-sm text-muted py-6">
      <p>{firstSentence(privacyText)} {ownershipNote}</p>
    </footer>
  );
}

/** Root layout must always render readable text: when the database is unreachable, use registry defaults. */
async function surfaceOrFallback(surface: string): Promise<PreparedEditableSurface> {
  try {
    return await prepareEditableSurface(surface);
  } catch (error) {
    const name = error instanceof Error ? error.name : "Error";
    const message = error instanceof Error ? error.message : String(error);
    console.error("root layout surface unavailable", { surface, error: `${name}: ${message}` });
    return fallbackEditableSurface(surface);
  }
}


// Published content is loaded only for a request, never by an external build worker.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  // The reader's own site name is in the page as sent, not corrected afterwards by a script.
  const brand = brandFor(await requestReaderSite(), PROGRAM.staffBrand);
  return {
    title: { default: brand, template: `%s | ${brand}` },
    description: `${brand}: ${PROGRAM.heroLede}`,
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const initialContext = await requestedProductContext();
  const [contextSurface, owner, site] = await Promise.all([
    surfaceOrFallback("site.context"),
    editingModeFromCookies(),
    requestReaderSite(),
  ]);
  const shareOrigin = offlineShareOrigin();
  const frontDoor = frontDoorScript();
  return (
    <html lang="en" className="h-full" data-pac-unit={site.unit ?? undefined} suppressHydrationWarning>
      <body className="program-design dsd-calm flex min-h-full flex-col">
        {/* Marks a One DSD front door before the header paints; see lib/program/front-door.ts. */}
        {frontDoor ? <script dangerouslySetInnerHTML={{ __html: frontDoor }} /> : null}
        {/* Reading pages get one readable column before the first paint; see lib/article-layout.ts. */}
        <ArticleLayoutScript />
        <ArticleLayoutMarker />
        <NavigationStatus />
        {shareOrigin ? <meta name={SHARE_ORIGIN_META} content={shareOrigin} /> : null}
        <ReaderSiteProvider site={site}>
        <ProgramContextProvider
          initialContext={initialContext}
          copy={contextSurface.values}
          copyAvailable={contextSurface.available}
        >
          <ChromeGate hideOnPrefixes={STANDALONE_PREFIXES} hideOnExact={["/"]}>
            <SourceLink href="#main" className="skip-link">
              Skip to main content
            </SourceLink>
            <PublishedProgramHeader />
          </ChromeGate>
          <main id="main" tabIndex={-1} className="flex-1">
            <ChromeGate hideOnPrefixes={STANDALONE_PREFIXES} hideOnExact={["/"]}><DsdResourceActions canCreate={owner} /></ChromeGate>
            
            <InternalPage>{children}</InternalPage>
            <ChromeGate hideOnPrefixes={STANDALONE_PREFIXES} hideOnExact={["/"]}><PageCopy /></ChromeGate>
            <ChromeGate hideOnPrefixes={STANDALONE_PREFIXES} hideOnExact={["/"]}><PageAsk /></ChromeGate>
            <ChromeGate hideOnPrefixes={STANDALONE_PREFIXES} hideOnExact={["/"]}><CourseMediaForPage /></ChromeGate>
            <OpenDetailsForHash />

          </main>
          <ChromeGate hideOnPrefixes={STANDALONE_PREFIXES} hideOnExact={["/"]}>
            <PacFooter />
            <UniversalEditor owner={owner} />
          </ChromeGate>
          <ChromeGate onlyOnPrefixes={["/share/"]}>
            <ShareProgramNotice />
          </ChromeGate>
        </ProgramContextProvider>
        </ReaderSiteProvider>
        <PageEditOverlay />
      </body>
    </html>
  );
}


