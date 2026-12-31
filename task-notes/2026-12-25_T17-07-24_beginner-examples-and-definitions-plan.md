# Beginner pilot controller plan

Timestamp: 2026-12-25T17:07:24

First proposed 25 December 2026 at 17:07 CST. Revised for a controller and helpers at 18:31 CST.

Status: Implemented and verified locally after two plan reviews. See the [editorial decisions and verification record](2026-12-25_T18-41-32_beginner-pilot-results.md). Reader study pending. The [site evaluation](2026-12-25_T14-36-26_site-improvement-priorities.md) used simulated walks. Its 4,083 Naval Logistics notes and three missing definitions on the Burke page are observations from that build. Recheck live data. No benefit to real readers has been measured.

## Scope

- On the Naval Logistics landing page, help a newcomer answer "How does a fleet get supplies far from home?" Start with one source-checked time note above the existing chronological lists. Keep normal access to the latest notes.
- On the 0:42 Burke note, explain three linked concepts in place. Keep the reader's question in view. Why might adding destroyers leave the existing ships just as busy?
- Keep both changes independent of the [completed pagination and search work](2026-12-25_T17-06-24_search-navigation-and-topic-pagination-plan.md). No new routes, glossary, dependencies, site-wide rollout, home-page changes, taxonomy changes or edits to videos, shards, transcripts or processing logs. No commit or deployment.

## Dispatch and gates

The controller owns the plan, all source changes, shared commands and the final evidence record in a timestamped task note. Helpers work read-only, without further delegation. Give each helper this plan, its linked brief and the prior handoff. Ask for exact paths, evidence, checks actually run, issues and a release or hold decision. The controller resolves conflicts and reassigns a check when its inputs change.

1. **Review the plan before implementing.** Ask a specialist in execution and site integration to check the plan against the repository. Fix actionable issues. Have an independent specialist check the revised plan, repeating until no blocking findings remain. Record findings and dispositions.
2. **Capture the baseline.** Follow `AGENTS.md`, `.agents/site-archive-builder.md` and `$naval-video-page-prototype`. Confirm the scope includes the selected topic descriptions and production validation. Record the current registry and relevant fields, build identity, landing counts, first and selected list positions, watch links and original Burke topic links. Record missing or stale output explicitly. Run `report:video-topic-usage` and read both reports. The controller alone runs Bun-backed commands with the fixed npm path and first-attempt escalation per repository guidance.
3. **Release editorial work in parallel.** Give [the editorial brief](2026-12-25_T18-31-45_beginner-editorial-review.md) to a passage reviewer and topic researchers. Split the three topic slugs among researchers if helpful. Have an independent plain-language and naval history reviewer check the exact proposals against the sources. Request rechecks for any material changes. Hold unresolved entries. Release the introduction only when the first example passes. Release the terms only if the Burke host and at least one definition pass. Defer all three summary edits if that host fails. Drop held terms from both the edit list and disclosure. If one journey passes, ship only that journey and record the other as incomplete. With neither, stop before implementation.
4. **Implement approved items.** Use [the site and validation brief](2026-12-25_T18-31-46_beginner-site-and-validation.md). Controller makes all edits. Ask a read-only accessibility and test helper to check the integrated diff against the brief before the production build. Fix and retest any failures. Preserve unrelated changes.
5. **Verify and report.** Record editorial approvals, exclusions, build identity, commands, actual results and outstanding limitations. Require passing source, build and rendered checks for shipped selections. Give a separate verdict on usability. Keep the pilot limited while that verdict is unknown.

## Plan review record

The execution reviewer found conflicting partial-release rules, a risk of comparing new wording with the previous generated data, and missing repeatable browser checks. The controller tied each edit and check to an enabled selection, moved rendered checks after generation, and specified automated keyboard, link and Pagefind assertions. The second specialist cleared the revised plan and clarified the Pagefind check. Keep the existing topic names searchable.

## Reader study before expansion

Compare the previous experience with the pilot using the same prompts and readers with similar prior knowledge. Give each reader the question without naming the target link. Record first choice, time to a useful explanation, requests for help, unfamiliar words and their explanation afterwards.

- Starting at Home or Topics, ask a newcomer how a fleet stays supplied far from home. Can they find a relevant moment and distinguish work done at a base from deliveries at sea?
- Begin at the Burke note and ask why another destroyer might attract more work. Can a newcomer consult a term and resume the note without losing their place?
- Ask an experienced reader to find the latest note and the complete subject list. Record extra steps or obscured controls.

An agent walkthrough can check navigation. It cannot establish human comprehension. If no readers are available, mark the study untested and do not expand. Extend only if newcomers find useful explanations more readily and explain them accurately while experienced readers retain direct access. Revise confusing wording or selection before considering another subject.
