import Link from "@/components/app-link";
import { PageIntro } from "@/components/ui";
import { NotFoundMarker } from "@/components/not-found-marker";

export default function NotFound() {
  return (
    <>
      {/* Keeps Save resource and Ask about this page off a page that does not exist. */}
      <NotFoundMarker />
      <PageIntro title="We could not find that page" lede="The link may be old, or the page may not be available yet." />
      <div className="wrap py-8">
        <ul className="list-disc pl-6">
          <li>
            <Link href="/library">Search Resources</Link>
          </li>
          <li>
            <Link href="/ask">Ask a question</Link>
          </li>
          <li>
            <Link href="/support">Support</Link>
          </li>
        </ul>
      </div>
    </>
  );
}
