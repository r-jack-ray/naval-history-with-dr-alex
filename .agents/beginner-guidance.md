# Beginner guidance for new and revised time notes

## Within one transcript task

Apply these checks to the selected video only. Keep the skill’s usual evidence, validation, synchronisation and logging rules. Apply [time note eligibility](../AGENTS.md#time-note-eligibility) before proposing examples or terms. A possible analogy suggested by the reviewer cannot justify a note or a topic. Check existing selections even when a target now appears out of scope.

### Write for someone arriving from search

- Use UK English in authored prose, including Q&A. Keep official spellings, proper names, quotations, source identifiers and the source’s dating system intact.
- Read each note without the preceding one. Name the subject and give the reader a concrete reason to watch at that point. In the body, use the example to explain how a decision worked or why it mattered. Preserve technical detail and any uncertainty about what happened.
- Check the title with the summary and each question with its short answer without looking at the body. For Q&A, also check the title with the short answer when it substitutes for a missing summary. Keep qualifications that change the meaning visible on the card. If an escort could leave only after relief arrived, the short answer needs that condition.
- When the passage supports it, explain an unfamiliar term through its function or expand an essential abbreviation at first use in that note. Keep the technical name searchable. If the meaning is unclear, describe only what the passage establishes and flag the gap. Do not import a textbook definition or guess at a caption.
- For example, if the passage says escorts took turns refuelling so the convoy stayed protected, write “The escorts refuelled one at a time so the convoy still had protection.” If the passage gives only the order, leave out the reason.
- Keep a real question and its direct answer together. A good example from a lecture stays a lecture note. Never manufacture an audience question to imitate a topic page.

### Protect the two features

**Terms used here** displays existing nonblank descriptions for the note’s own topic slugs. A video-level tag alone does not supply a term. Tag significant concepts where the passage explains or uses them. Avoid incidental tags, repeated glossary lists and assumptions that readers can open a definition. Do not inspect the registry or decide which descriptions are blank.

**Start here** uses fixed editorial choices in [beginner-guide.ts](../src/site/beginner-guide.ts). Before revising an existing shard, use its exact root `videoId` to read all matching entries. Use a current extract for that video or this read-only lookup from the repository root, substituting the exact ID.

```powershell
node --import tsx --input-type=module -e 'import { topicIntroductions } from "./src/site/beginner-guide.ts"; console.log(JSON.stringify(topicIntroductions.filter(x => x.videoId === process.argv[1])))' -- '<exact video ID>'
```

Read every returned choice. Only a successful lookup for the correct ID returning `[]` confirms no matches. Treat a failed or incomplete lookup as unchecked.

Compare each choice with the proposed shard and the cited passage, including before a removal and after a split, merge, retiming or topic change. The same `segmentSlug` must still belong to the same video, carry the selected `topicSlug` itself and lead to the example promised at the new start. Keep the original slug on the supported part of a split. A valid link alone does not prove the preview is still accurate.

If a choice is already misleading, correct the note or timing where the transcript supports the same example. If no passage supports the promise, or a necessary correction would break the choice, flag the conflict for coordinated repair. Defer only the conflicting edit. Never create a false tag, misleading timestamp or empty replacement to satisfy the link. If the choices cannot be checked, defer changes that could invalidate them. Continue independent improvements and follow the skill’s incomplete-work rules for unresolved corrections. Do not edit the selection file.

### Handoff to the coordinator

Include a short beginner-guidance note in the normal response. Reuse the reported video ID and exact shard path.

- Flag strong standalone examples and unresolved terms from eligible notes only with the note slug, start, relevant topic slug and a brief reason or evidence range. If the term itself is unclear, quote the uncertain wording instead of inventing a slug.
- For a changed or broken choice, include the old and proposed targets with both start times, or explain why there is no supported replacement. Distinguish unchanged links, no matching choices and checks that could not run.
- Report known removed or moved topic references with the previous note slug or video-level location. Use the version already read for this task. If unavailable, state the limit on comparison.

Report no candidates when appropriate. Do not add shard fields, extra log rows or columns, worksheets or queue files. A candidate for later review alone does not block completion.

## Separate editorial review

Run this stage only when requested. Use the current shard and available handoffs for each selected video. When the request includes curation and audits, finish those file-scoped tasks before integrating their results. Report conflicts as soon as they appear. Follow the [archive controller plan](../task-notes/beginner-full-archive/2026-12-25_T19-08-32-0600_beginner-full-archive-plan.md) within the requested scope.

1. Reconcile direct and note-level topics from the selected guides with current choices, descriptions and earlier decisions. Include removed or moved targets. Deduplicate by topic and decision within the request. Check the final notes even if no worker nominated an example. The corpus-wide synchronisation count cannot identify new subjects.
2. Preserve valid choices and nonblank summaries. Consider a missing introduction and a blank definition independently. A topic with only video links has no introductory target. Reassess eligibility when it gains a time note. Revisit omissions or holds only when the evidence changes.
3. Reuse matching assignments and prior evidence. Keep the original priority lists and verified records intact. Follow the [research and review procedure](../task-notes/beginner-full-archive/2026-12-25_T19-47-19-0600_beginner-research-and-review.md). Check definitions against all uses and authoritative sources. Compare introductory passages across all pages and existing examples, including nearby offsets. Require independent historical and beginner UK English reviews of each revision. Preserve reasons for omissions and holds.
4. Follow the [implementation procedure](../task-notes/beginner-full-archive/2026-12-25_T19-47-19-0600_beginner-implementation.md) only for requested stages. Combine authorised changes for one verification run. A transcript request alone ends with the handoff and authorises no shared editorial changes, builds or publication.

**Unassigned additions.** Check earlier supplements as well as P1 to P5. For new pairs, record a dated assignment TSV under `task-notes/beginner-full-archive/` with columns `segment`, `topic slug` and `decision` (introduction or definition). Use a separate worksheet with the existing decision template. The archived selector only accepts the original batches. For a supplement, use its exact two files in place of the batch lookup, mapping each unique (topic slug, decision) pair to its assigned segment. Retain all selection, revision, approval and freshness checks. Do not reuse a priority ID for new work.

**Corrections.** The additions procedure accepts only absent choices or blank summaries. For a separately authorised correction, record the existing value, evidence, reviewed replacement or removal and any deferred shard edit. Recheck the old value before changing it. If a choice would break, move it to a supported existing destination or remove it with approval before resuming the affected file’s own workflow. If a new destination is needed, confirm it exists and supports the promise before linking it. Preserve prior decisions and verify the final note, topic membership, watch time and introductory text together before release.
