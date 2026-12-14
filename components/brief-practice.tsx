import cases from "./brief-cases.json";
import { InPractice } from "./in-practice";

// IDs match the approved cast in config/character-voices.json.
const cast: Record<string, string> = { Brian: "C1", LaToya: "C2", Kelly: "C3", John: "C4", Noor: "C8" };

export function BriefPractice({ slug, title }: { slug: string; title: string }) {
  const key = slug.replace(/^community-/, "");
  if (!Object.prototype.hasOwnProperty.call(cases, key)) return null;
  const person = cases[key as keyof typeof cases];
  const portrait = person.face < 36 ? undefined : !cast[person.name]
    ? { backgroundImage: "none" }
    : { backgroundImage: "url(" + ("/images/cast/" + cast[person.name] + ".webp") + ")", backgroundSize: "cover", backgroundPosition: "50% 10%" };
  return <InPractice key={slug} subject={title} person={person} portrait={portrait} />;
}
