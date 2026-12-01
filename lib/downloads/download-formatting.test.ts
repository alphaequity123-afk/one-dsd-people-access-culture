import { expect, it } from "vitest";
import { footerName, linkRuns } from "./links";
import { runsToText } from "./model";
import { documentToHtml } from "./exporters/text";

it("prints addresses as links with readable words, and no address in the footer (owner rule 2026-12-01)", () => {
  const runs = linkRuns("Spokesman-Recorder, 2026 (https://www.spokesman-recorder.com/2026/finalists) see https://mn.gov/dhs/");
  expect(runs.find(r => r.link === "host")?.text).toBe("spokesman-recorder.com");
  expect(runsToText(runs)).toContain("(https://www.spokesman-recorder.com/2026/finalists)");
  const html = documentToHtml({ title: "T", meta: [], sections: [{ blocks: [{ kind: "paragraph", runs }] }], attribution: "Program" });
  expect(html).toContain('<a href="https://mn.gov/dhs/">https://mn.gov/dhs/</a>');
  expect(footerName({ attribution: "One DSD People, Access and Culture. Copy made from the published page: https://x.example/r/y" })).toBe("One DSD People, Access and Culture");
});
