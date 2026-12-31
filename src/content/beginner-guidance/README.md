# Beginner guidance editorial source

Published **Start here** examples live in [`topicIntroductions`](../../site/beginner-guide.ts). **Terms used here** uses the nonblank summaries in the [topic registry](../../derived/video-segments/topics.json) for the topics on each time note. Use the [manifest](../../transcripts/manifest.json) and its stored `fileStem` to locate exact transcripts and authored shards.

[Held decisions](held-decisions.md) records unresolved evidence, naming and example problems from the archive review. Check it by topic slug when revisiting a missing introduction or definition. Recheck the current topic, references and existing values before acting. Use the [decision worksheet header](decision-template.tsv) for new editorial tasks and keep each task’s worksheet and supporting record under `task-notes/`.

## Research and review

- Work on the requested topics and decisions. Review missing introductions and blank definitions independently. Reconcile video-level tags and note-level uses, including removed or moved references. Reuse prior evidence where the source and its context still match.
- For an introduction, compare eligible notes across all pages and avoid duplicating a lesson already represented. Read the proposed passage in context. Record the topic slug, video ID, note slug, timing, evidence, question and preview. With a single usable note, assess whether an introduction gives the reader more than the direct link. Record a reason for omissions and a condition for revisiting holds.
- For a definition, assess all authored uses for differences in meaning. Record the intended referent, a reliable source and the exact wording with any necessary qualifications. Write an accessible UK English description that adds information beyond the title. Refer uncertain names or taxonomy changes for separate review.
- Have an independent naval history reviewer and an independent beginner editor check the same evidence and revision. Record each verdict and reason. Obtain fresh approvals for changes to evidence or wording. Identify what the stored captions support and disclose the limits of any review.

Use one worksheet row per topic and decision within the selected work segment. Start with revision `1` and increment it on material changes. The `before` value is `absent` for a new introduction or `blank` for a new definition. Use `draft`, `accepted`, `hold` or `omit` for `state`. Set `application` to `pending` for accepted work or `none` otherwise. Record applied writes as `written`, then as `verified` after checking output. Use `unchanged` when the live value and its verification already match.

## Apply and verify

Apply approved decisions only when implementation is requested. Before writing, reconcile the approved revision and its original empty state with current topic usage, exact note destination and published values. Deduplicate by topic and decision. Preserve valid existing selections and nonblank summaries. Handle corrections to existing values as separately authorised work.

Write introductions to `topicIntroductions` and definitions to the registry’s `summary` fields. Compare the final delta with the approved wording. Verify changes to rendered output through the repository’s [build and validation commands](../../../AGENTS.md#build-test-and-development-commands). On fresh output, run `npm run check:search-ranking -- --interactions-only` for the beginner interactions. Check the changed example links and watch times, term displays and affected topic pages. Record what was applied, verified or deferred in the task record.
