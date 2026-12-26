# Plan for introductory examples and plain-language definitions

Timestamp: 2026-12-25T17:07:24-06:00

Status: Proposed pilot. The examples come from rendered pages. Source review, implementation and testing with readers remain future work.

## Aim and scope

Help a newcomer choose a useful first explanation and understand unfamiliar naval terms without losing their place. Start with two journeys from the [site evaluation](2026-12-25_T14-36-26-0600_site-improvement-priorities.md). Each can be delivered independently of the [technical plan](2026-12-25_T17-06-24-0600_search-navigation-and-topic-pagination-plan.md).

| Reader's question | Where to start | What success looks like |
| --- | --- | --- |
| How does a fleet get supplies far from home? | Home or Topics, then Naval Logistics | The reader finds an introductory example above the chronological list and can explain why ships still need bases. |
| Why might adding destroyers leave the existing ships just as busy? | The 0:42 Burke time note | The reader can check the unfamiliar terms in context, return to the explanation and describe the argument in their own words. |

The evaluation used simulated novice walkthroughs. It found 4,083 time notes on Naval Logistics and three undefined concepts among five topics linked from the Burke note. These are good places to test the idea. They do not establish how often visitors encounter either problem.

## 1. Choose one introductory example and a possible follow-up

Keep the Naval Logistics definition and the full time-ordered list. Add a brief **Start here** section between them on `/topics/naval-logistics/`. The following questions are proposed navigation copy. Both examples are chapters. Keep their original segment kinds.

| Role | Question and candidate note | What to verify |
| --- | --- | --- |
| First example | “How does a fleet get supplies far from home?” Use `naval-logistics-needs-hubs-and-replenishment`, video `XkQLnAFpvng`, 2:12 to 4:31. | Does the explanation clearly follow supplies from bulk transport through defended bases to ships at sea? Check which work still needs a port. |
| Optional follow-up | “Why is moving ammunition harder than pumping fuel?” Use `fuel-is-only-one-part-of-replenishment`, video `a1SLIX5SzPE`, 16:39 to 18:54. | Check how the interwar example distinguishes moving liquids by hose from handling heavy stores. Keep that historical scope in the preview. |

1. Resolve each candidate through the video ID, manifest-owned transcript and exact segment. Read the relevant timestamped passage and its surrounding context. Check the existing explanation and any qualifications. Record the source range and the editorial decision. Hold an example if the proposed question promises more than the passage answers.
2. Show the question, a one-sentence preview, the timestamp, a link to the complete note and a direct watch link. Prefer the existing segment summary when it works for beginners. Read the title, time and destination from the selected segment so future corrections carry through. Verify the two proposed links start at 132 and 999 seconds respectively.
3. Present the first example on its own initially. Keep the follow-up only if it adds a distinct lesson without obscuring the chronological list. Retain each note in its usual place and count it once. The introductory link must work even when the note falls on a later page.

## 2. Explain the terms where the reader encounters them

Use `/segments/burke-mission-pool-and-distinct-ship-roles/`, video `_2MRFYD-4yc`, 0:42 to 1:25. Confirm how the passage connects ship roles with new commitments. Preserve the conditional nature of that argument. Keep the existing 42-second watch link and links to the Arleigh Burke class and Destroyers.

| Topic to review | Question a useful definition should answer | Editorial check |
| --- | --- | --- |
| `fleet-composition` | What mix of ships is in the fleet being discussed? | Explain what the mix tells a reader beyond the total number of ships. |
| `large-surface-combatants` | Which fighting ships does this term cover here? | Check the navy and time period. Avoid implying a universal size threshold or class list. |
| `naval-force-structure` | How does a navy organise the forces and support it needs for its missions? | Compare existing usage of `force-structure`. Explain the naval context without inventing a distinction between overlapping terms. |

These are research prompts. The [previous topic review](2026-12-25_T12-45-36-0600_topic-reading-and-summaries.md) did not establish approved definitions for these three subjects. Check current summaries before proposing any change.

- Review the selected topics' uses across the archive, especially different periods and navies. Verify each proposed definition against an appropriate naval, museum or scholarly reference. Record the source, scope and any ambiguity. A single Burke example cannot define every use of a term.
- Follow the [topic summary guidance](2026-09-07_T03-21-40-0500_topic-summary-extension.md). Use compact UK English, lead with the distinguishing feature and avoid repeating the heading. Ask an independent reviewer to check accuracy and plain language. Hold unresolved definitions and record why.
- In an authorised topic-description edit, store only approved wording in the selected topics' existing `summary` fields. Preserve aliases, slugs, further reading, other descriptions and all shard references. Keep summary creation manual. Do not infer a definition from an alias, automatically fill blanks or merge related topics.

## 3. Build the smallest useful pilot

- `site/src/pages/topics/[slug].astro` - Render the introduction only for the selected subject on its landing page. Keep the existing topic summary, subject links and chronological browsing available. Do not repeat the introductory block on continuation pages.
- `site/src/data/archive.ts` - Resolve the selected notes with `findSegmentBySlug` and check they belong to Naval Logistics. Use the existing topic lookup for approved summaries. Segment topic references carry a slug and title, so resolve definitions at build time instead of copying descriptions into every segment.
- `site/src/pages/segments/[slug].astro` - Trial a compact, keyboard-accessible “Terms used here” disclosure beside the Burke explanation. Include short definitions and normal topic links. Keep the main watch action easy to reach. Hide the disclosure if there are no reviewed definitions. Avoid hover-only text.
- `site/src/styles/site.css` - Reuse existing type, spacing and focus styles. Check wrapping at phone widths and enlarged text. Keep the introduction and definitions readable without JavaScript.

Keep pilot selections small and explicit, keyed by stable slugs. No separate glossary, new archive schema, home-page redesign or broad automated rollout is needed. If a source note needs correction, handle it through the repository's separate transcript-backed process.

## 4. Decide whether to extend the pilot

**Content and technical checks.** Confirm every chosen example resolves to the right topic, note, video and timestamp. Exercise a missing note, a mismatched topic and a blank definition with fixtures. A broken selection should be caught during validation. A subject without a selection keeps its current layout. Check the topic page, note, directory and search result for consistent wording after the approved build. Verify search ranking, list counts, direct links, keyboard operation and script-free use. Use the existing production checks once for the combined changes if the two plans ship together.

**Reader checks.** Compare the current experience with the pilot using the same tasks and readers of similar experience. Give the question without naming the intended link. Record the first example chosen, time to a useful explanation, requests for help, unfamiliar words and the reader's explanation afterwards.

- Ask a newcomer to explain how a fleet stays supplied far from a home port. Check whether they can find the relevant moment and explain a role for both a base and a supply ship.
- Ask a newcomer to explain why another destroyer might attract more work. Check whether they can consult a term and resume the note without losing their place.
- Ask an experienced reader to reach the latest note and the complete topic list. Check whether the introduction adds a forced step or hides the usual controls.

**Decision.** Extend to another subject only if newcomers find the intended explanation more readily and explain it accurately, while experienced readers retain direct access to the full list. If readers find the example but misunderstand it, revise the preview or selection first. If no reader sessions are available, record the usability outcome as untested and keep the pilot limited.
