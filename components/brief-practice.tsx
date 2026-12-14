import cases from "./brief-cases.json";
import { InPractice } from "./in-practice";

export function BriefPractice({ slug, title }: { slug: string; title: string }) {
  const key = slug.replace(/^community-/, "");
  if (!Object.prototype.hasOwnProperty.call(cases, key)) return null;
  const person = cases[key as keyof typeof cases];
  const portrait = person.face < 36 ? undefined : person.face === 36
    ? { backgroundImage: "none" }
    : { backgroundImage: "url(" + ("/images/cast/C" + (person.face - 36) + ".webp") + ")", backgroundSize: "cover", backgroundPosition: "50% 10%" };
  return <InPractice key={slug} subject={title} person={person} portrait={portrait} />;
}
