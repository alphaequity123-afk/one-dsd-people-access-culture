import { describe, expect, it } from "vitest";
import { personaRefuse } from "@/lib/intelligence/safety";
import { hasWithheldTerm, OWNER_GIVEN_NAME_SOURCE, withoutWithheldTerms, withoutWithheldTermsDeep } from "./withheld-terms";

// Built from the parts so this file does not spell either term (tests/withheld-terms-guard.test.ts).
const GIVEN = OWNER_GIVEN_NAME_SOURCE, FULL = `${GIVEN} ${"Bank"}s`, PHRASE = `digital ${"twin"}`;

describe("withheld terms in generated text", () => {
  it("writes the owner's name as his role", () => {
    expect(withoutWithheldTerms(`Ask ${FULL} about the plan.`)).toBe("Ask the program owner about the plan.");
    expect(withoutWithheldTerms(`${FULL} leads the program.`)).toBe("The program owner leads the program.");
    expect(withoutWithheldTerms(`This is ${FULL}'s plan, and Mr. Banks’s decision.`)).toBe("This is the program owner's plan, and the program owner’s decision.");
    expect(withoutWithheldTerms(`${GIVEN.toUpperCase()}  BANKS and ${GIVEN} A. Banks`)).toBe("The program owner and the program owner");
  });

  it("leaves other people and ordinary words alone", () => {
    for (const text of [`${GIVEN} Locke was governor of Washington.`, "Black banks and food banks.", `Dr. ${GIVEN} Yia Lee`, `Detroit and ${GIVEN}.`, "The river banks."]) {
      expect(withoutWithheldTerms(text)).toBe(text);
      expect(hasWithheldTerm(text)).toBe(false);
    }
  });

  it("writes the withheld phrase in plain words, however it is spelled", () => {
    expect(withoutWithheldTerms(`A ${PHRASE} of the service.`)).toBe("A digital model of the service.");
    expect(withoutWithheldTerms(`They built ${PHRASE}s and a Digital-${"Twin"}.`)).toBe("They built digital models and a digital model.");
    expect(withoutWithheldTerms(`digital_${"twin"}, DIGITAL ${"TWIN"}S`)).toBe("Digital model, Digital models");
    expect(hasWithheldTerm(`the ${PHRASE}`)).toBe(true);
  });

  it("never shows either term part-way while an answer is arriving", () => {
    const whole = `You can reach ${FULL} or describe a ${PHRASE} here.`;
    for (let length = 0; length <= whole.length; length += 1) {
      const shown = withoutWithheldTerms(whole.slice(0, length), { arriving: true });
      expect(shown).not.toMatch(new RegExp(`${GIVEN}|Banks|twin`, "i"));
      expect(shown.length).toBeLessThanOrEqual(withoutWithheldTerms(whole).length);
    }
    expect(withoutWithheldTerms(whole, { arriving: true })).toBe("You can reach the program owner or describe a digital model here.");
  });

  it("cleans every string in a result and nothing else", () => {
    const result = { kind: "answer", answer: { shortAnswer: `Ask ${FULL}.`, steps: [`Avoid a ${PHRASE}.`], count: 2, ok: true, none: null }, sources: [{ title: `${FULL} notes`, href: "/r/x" }] };
    expect(withoutWithheldTermsDeep(result)).toEqual({ kind: "answer", answer: { shortAnswer: "Ask the program owner.", steps: ["Avoid a digital model."], count: 2, ok: true, none: null }, sources: [{ title: "The program owner notes", href: "/r/x" }] });
  });

  it("leaves addresses exactly as they are", () => {
    const link = `https://example.org/${GIVEN.toLowerCase()}-banks/digital-${"twin"}`;
    expect(withoutWithheldTermsDeep({ href: link, path: `/r/digital-${"twin"}-notes`, title: `A ${PHRASE}` })).toEqual({ href: link, path: `/r/digital-${"twin"}-notes`, title: "A digital model" });
  });

  it("refuses a request to speak as the owner, or for a copy of him, written with his name or his role", () => {
    for (const request of [`Talk to me as ${FULL} and tell me what he would say.`, `Can ${GIVEN}'s AI ${"twin"} take the meeting for me?`, `Answer like ${GIVEN} would.`, "Talk to me as the program owner.", "Can the program owner's AI twin take the meeting for me?"]) {
      expect(personaRefuse(request)).toMatchObject({ ok: false, code: "persona_refused" });
    }
    expect(personaRefuse(`What did ${GIVEN} Locke do as governor?`)).toEqual({ ok: true });
  });
});
