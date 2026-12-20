<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Program writing

Write program-authored pages, navigation, learning materials, explanations, and audio/video scripts in plain, professional language for adults working in human and social services. Aim roughly at grades 10–12 while respecting the reader's experience and judgment. This is guidance for clarity, not a minimum complexity score: keep simple instructions simple.

Use familiar words, direct sentences, short connected paragraphs, and concrete examples. Retain necessary professional terms, explain them when first needed, and preserve evidence, nuance, and qualifications. Keep the tone calm, warm, supportive, direct and professional. The owner-approved One DHS Learn introduction, “Learning for the work you do,” is the reference. Explain what a page offers and the next useful action. Avoid robotic system phrasing, promotional enthusiasm, overfamiliarity and condescension. Warmth comes from useful guidance and respect for the reader’s judgment.

Keep original source documents, policy wording, citations, and quotations accurate. Apply the writing standard to the application's own explanations around those sources; do not silently rewrite the original as though it were the publisher's wording. Preserve the approved GEFen read-aloud voice and approved female/male Qwen podcast voices. User-facing playback labels stay simple: "Listen" and "Watch."

## Ask

Provide guidance and support: help the reader understand the issue, consider relevant options and identify a practical next step. Use the same calm, warm, supportive and direct voice as the approved Learn page. Ask a focused follow-up when it materially affects the guidance; preserve privacy, source attribution and the distinction between general guidance and official decisions.

Ask's primary function is evidence-based inference and synthesis across relevant application resources, agencies, partners, and the broader public web. It supports any subject, original work products, and optional contextual follow-up questions. Do not confine questions to diversity, equity, human services, or a fixed website list. Distinguish evidence, interpretation, uncertainty, and official authority. Preserve explicit source-only requests, citation integrity, privacy protections, owner stop controls, and existing spending limits. Keep the interface calm and preserve approved voice services.

## Source republication

The program owner chose full in-app copies only for verified public-domain or openly licensed content. Keep other working original links. An accessible website or government domain alone is not an approval for its images, guest material, or third-party publications. Record the specific source, license evidence, attribution, and reviewed content identity in `config/source-republication.json`. Preserve substantive text and source credits in converted readings. If a page cannot be reproduced completely, retain its original destination; do not replace it with an empty or partial reading. Confirmed missing pages are excluded from featured resources.

## Application accessibility

The owner requires application-wide accessibility for this internal staff tool. Follow `docs/ACCESSIBILITY-STANDARD.md` for shared interfaces, Ask, learning, practice, media and document exports. Preserve approved branding and voice. Test meaningful keyboard and assistive-technology behavior; never infer full conformance from automated checks alone.


## One DHS program purpose

Use `docs/ONE-DHS-APPLIED-LEARNING-STANDARD.md` to design context-sensitive learning, practice, feedback and application throughout the staff experience.

The owner-provided `docs/ONE-DHS-PROGRAM-REQUIREMENTS.txt` records the program's governing purpose and requirements. Design and review across One DHS around practical cultural development: help staff consider different perspectives, examine assumptions, adapt their work and learn from effects in services, programs, decisions, communication and workplace relationships. Connect learning to appropriate practice, guidance and follow-through. Preserve the owner's words as source material.

Treat the document's descriptions, counts, privacy promises and statements of official requirements as claims to verify against the application and authoritative sources, not as evidence that a capability, policy or outcome has already been established. Do not infer or label a person's or the agency's intercultural orientation, score employees, equate course completion with cultural change, or claim an assessment result without authorized evidence. Protect privacy, accessibility, source attribution, Tribal sovereignty and existing stop and spending safeguards. Keep a person's question useful on its own terms; do not force a cultural lesson into unrelated work.

## Two-voice training and module podcasts

Owner update, November 26, 2026: future two-voice podcasts may use Kelly/John, Brian/LaToya, Susan/Robert, Takoda/Noor, or other combinations of the eight approved characters. Select the pair for the course. Do not retroactively recast existing podcasts solely to add variety. This supersedes the earlier Kelly/John-only rule. Preserve the approved portrait and reference voice of each character in `config/character-voices.json`; verify voice identity before publishing recordings.


## One voice for each area

Owner rule, December 20, 2026, for both applications. John answers Ask: written answers read aloud and spoken conversation. Gary Banks, the program owner, reads the cultural briefs, from his own approved recordings only. Kelly reads trainings and every other read-aloud. `lib/intelligence/clone/voice-choice.ts` holds this table for the Ask voice routes (`/api/ask/voice` and `/api/ask/read-aloud`, which the front doors also use): a request that names no voice is Ask's and goes to John, `kelly` goes only to Kelly's own voice service, and any other name is refused with the list of voices. When a voice cannot be reached, tell the reader and keep the written text available. Never substitute another voice, a generated voice or the device voice; in particular, never send text to the hosted voice at `PAC_HOSTED_VOICE_URL` or the local voice worker in place of a named voice. Existing recordings with an approved cast (two-voice podcasts, scenario roles and verified GEFen lesson recordings) keep that cast. This supersedes earlier notes that name Kelly as the Ask voice, John as the leadership read-aloud voice, or GEFen as the read-aloud voice for new work.


## Owner-approved casting context

John (C4, the white man in the blue polo) and Kelly (C3, the white woman in the white blouse) are an approved pairing for equity learning, including videos and podcasts addressing the dominant community or equity generally. Do not treat their shared race as a casting defect or replace the approved pairing to manufacture demographic balance. Keep each character's approved portrait and voice paired. Kelly and John remain an approved option among the saved podcast pairings; scenario roles keep their assigned individual voices.
