# Full archive expansion plan for beginner guidance

The [batch index](2026-12-25_T19-38-21-0600_beginner-batch-index.tsv) and five work lists are ready. All batches are queued. The [first rollout](2026-12-25_T19-08-31-0600_beginner-first-rollout.md) already displays every applicable reviewed definition and 14 introductory examples. This expansion covers the remaining decisions. No new copy has been approved or published as part of batching.

## Scope and counts

The 25 December 2026 archive contains 31,396 public topics. The numbers below describe the starting point after the first rollout. Refresh them before each batch. Use site coverage, not assumed popularity, for prioritisation.

| Population | Count | Treatment |
| --- | ---: | --- |
| Topics with at least one note | 31,386 | Account for each as selected, deferred or unsuitable with a reason. |
| Topics with multiple notes | 17,072 | Prioritise genuine choices, starting with the 671 above one page of 96 notes. |
| Topics with a single note | 14,314 | Usually leave the direct list alone. Only add an introduction if a plain-language route clearly adds value. |
| Guide-only topics | 10 | Keep the guide links. Revisit when an actual time note exists. |
| Topics with notes but no topic summary | 24,110 | Research the referent and its archive uses before adding a summary. |
| Notes still without any definition | 3,134 | Give priority to terms that help these notes and to blockers encountered by readers. |

Aim to give every subject a documented decision. Never fabricate a definition, promote an incidental mention or duplicate a lone entry merely to drive coverage to 100%. Keep unused registry records. They do not create a route or an editorial requirement.

## Choose a batch

Start with **P1-001** for the timed 50-topic trial, or **P1-001-A** for the first ten ship design and equipment topics. Each batch contains up to five independently assignable segments of up to ten topics. A segment here is a work assignment. The `only note slug` column refers to an actual video time note.

Use the [batch index](2026-12-25_T19-38-21-0600_beginner-batch-index.tsv) to find each batch's line range in the corresponding list, workload and status. Line 1 is the header. Priority sets the suggested order. Any ID can run independently, including a partial final batch.

| Priority and work list | Selection rule applied in order | Batches | Work segments | Topics | Definition reviews |
| --- | --- | ---: | ---: | ---: | ---: |
| [P1](2026-12-25_T19-38-21-0600_beginner-p1-first-priorities.tsv) | At least 1,000 time notes, at least 10 additional uncovered notes, or a missing term on a live example | 3 | 14 | 138 | 106 |
| [P2](2026-12-25_T19-38-21-0600_beginner-p2-coverage-and-pagination.tsv) | Remaining topics above 96 notes or with any additional uncovered note | 22 | 110 | 1,091 | 724 |
| [P3](2026-12-25_T19-38-21-0600_beginner-p3-longer-lists.tsv) | Remaining lists of 25 to 96 notes | 26 | 127 | 1,261 | 740 |
| [P4](2026-12-25_T19-38-21-0600_beginner-p4-shorter-lists.tsv) | Remaining lists of 2 to 24 notes | 292 | 1,458 | 14,579 | 10,740 |
| [P5](2026-12-25_T19-38-21-0600_beginner-p5-single-notes.tsv) | Remaining single-note subjects, grouped by video and note for shared reading | 287 | 1,431 | 14,303 | 11,800 |
| **Total** | **One assignment per topic slug** | **630** | **3,140** | **31,372** | **24,110** |

Every assigned topic needs an introduction decision. For `review`, look for an accessible first example. For `exception`, check whether the sole note benefits from an introduction. Usually record the reason to keep its direct link alone. Eleven single-note topics appear in P1 or P2 for their definitions. The definition column independently requests `review` of a missing term or `retain` for an existing summary. The 7,262 retained summaries need no new decision. The initial total is **55,482 decisions**. Each of the 14 previously approved topics already has its own definition, so those subjects are absent from both queues.

The planning cutoffs of 1,000, 10 and 25 separate workloads. The 96-note boundary comes from site pagination. P1-001 alternates large topics with definition research. A covers ship design and equipment, B and D the first 20 coverage candidates, C ten terms from live examples, and E ten other large topics. Its 30 missing terms occur on 796 distinct uncovered notes. Measure the actual research, review, corrections and verification time separately, including deferrals, before forecasting later batches.

### Select one assignment

From the repository root in PowerShell, change only `$id` to select a batch or a single work segment.

```powershell
$id = 'P1-001-A'
if ($id -cnotmatch '^P[1-5]-[0-9]{3}(-[A-E])?$') { throw 'Invalid assignment ID' }
$priority = $id.Substring(0, 2).ToLowerInvariant()
$file = Get-Item -Path "task-notes/2026-12-25_T19-38-21-0600_beginner-$priority-*.tsv"
$rows = @(Import-Csv -LiteralPath $file.FullName -Delimiter "`t" -Encoding utf8 |
    Where-Object { $_.batch -ceq $id -or $_.segment -ceq $id })
if (!$rows.Count) { throw 'No such assignment' }
$rows | Format-Table segment, 'topic slug', 'time notes', introduction, definition
```

Example handoff for a research-only run

> Review P1-001-A under this plan. Use only the matching rows and their indicated decisions. Read the source passages and return evidence, proposed wording or a reason to hold or omit each item. Flag reader prerequisites outside the list by topic slug. Leave all files and shared commands to the controller.

### Interpret coverage

The snapshot uses archive manifest SHA-256 `95e28a5ba87291839f176295d8d309204d197e9afbc968f3dd645b5b394366bd`. It counts distinct time notes per topic from all 64 buckets. The `live examples` column names existing introductory topics whose selected notes use that missing term. All 30 such terms are in P1. A long list of references increases the review effort. The index counts note references for definitions separately from distinct uncovered notes.

Of the missing terms, 5,697 occur on at least one note with no definition. To compute `coverage rank`, start with all 3,134 such notes. Pick the term reaching the most still-uncovered notes, break ties by higher time-note count then ascending slug, credit it with that many `additional notes` and remove those notes. Repeat until none remain. The simulation selects 703 terms, all in P1 and P2. The other terms have blank rank and zero additional notes. This is a way to prioritise research. A high count alone cannot justify a description, especially for a format label such as Live Q&A.

`Uncovered notes` measures the original distinct notes touched by the row or batch. These counts overlap across batches. Count the union when combining them. The additional counts assume acceptance in coverage rank order, which can differ from assignment order. After decisions, recalculate reach against the actual still-uncovered notes. If a candidate is held, prioritise an alternative in its own assigned segment, including P3 to P5. Keep IDs stable and record any change in processing order.

## Controller sequence

1. **Establish coverage and reader needs.** Preserve the [pilot reader tasks](2026-12-25_T17-07-24-0600_beginner-examples-and-definitions-plan.md). Include both new and experienced visitors. Record the first choice, time to a useful explanation, requests for help and ability to explain what was heard. Compare direct list access with the first rollout. Separate reader evidence from scripted checks. If no sessions are available, mark outcomes unknown and report the risk before widening.
2. **Claim the selected work.** The controller alone updates the index, ledger, site and shared outputs. Mark the batch `active` and record the assigned segment IDs and owner in a timestamped `task-notes/` ledger named for the batch. On resume, read that ledger first. Claim only unfinished decisions. Refresh `report:video-topic-usage` and read both reports. Check current public eligibility, note counts, summaries, topic membership and existing selections against the manifest. Skip already approved decisions, document changed scope and put new subjects in a later supplement without renumbering this snapshot.
3. **Assign research.** With nine slots use one controller, up to five read-only researchers, separate naval-history and plain-language reviewers and a verification specialist. Hand one segment to each researcher, dividing heavy segments by exact slug if needed. Give both decisions on a slug to one researcher. Never assign the same slug twice concurrently. A ten-topic segment can run alone. Flag missing prerequisites for the owning segment. Hold only the example that depends on them.
4. **Review independently.** Check exact wording and evidence in both queues, including revised copy. Compare suggested note slugs against live and pending selections to catch reuse across topics. Escalate transcript or identity corrections separately. Record segment ID, topic slug, decision type, outcome (accept, hold or unsuitable), reason, evidence, proposed copy or selection, reviewers, date and next action per decision. Track unresolved work separately from decisions awaiting integration. A hold in one queue need not delay the other.
5. **Integrate approved work.** One segment can be verified on its own. For throughput, combine ready work from up to two full batches (100 topics) in one production check. Run the checks below once per integrated set. Compare the registry against the pre-edit snapshot, preserving all fields except selected summaries. Refresh both reports for registry edits. Record deltas for partial, empty and fully defined notes, introductions by page size and holds. Measure typical and longest definition output and inspect the longest disclosure on a phone.
6. **Close or resume.** Keep the index `active` for partial batches. Use `reviewed` once every requested decision is recorded and `verified` only after all accepted changes pass validation. Record the release evidence for each included segment, or that no source changes were needed. On failure keep affected work open. Report outcomes by queue, remaining IDs and holds. Revisit holds when evidence changes. Recheck changed memberships, dates and passages. Verify or withdraw stale selections and restore only disputed fields from the approved snapshot. Rebuild after corrections.

## Research handoffs

| Helper | Evidence to return | Hold when |
| --- | --- | --- |
| Introductory example | Topic, video ID, exact manifest stem, segment slug, time span, source context, question and one-sentence preview. Check kind, watch link and whether a first-time viewer can follow the explanation. | The passage assumes unexplained background, merely mentions the subject or needs a shard correction. |
| Topic description | Every matching video and note reference, representative uses, exceptions, direct institutional or scholarly sources, existing metadata, proposed compact UK English description. | The referent is ambiguous, sources conflict, removal of qualifications misleads, or the description repeats the title. |
| Independent editor | Accept, revise or hold for each specific selection and sentence. Check historical scope, counterfactuals and any conflicting use across navies or periods. | Evidence or judgement remains unresolved. |
| Accessibility and verification | Actual keyboard, script-free and small-screen behaviour, direct watch destinations, Pagefind inclusion and exclusions, list access, regressions and source preservation. | A required check fails, was skipped or used stale output. |

## Implementation and acceptance

- Keep the selection source separate from generated archive data. If the list outgrows the current module, split the approved records into reviewable subject batches with one validated topic lookup. Include any new render inputs outside `site/src/` in the build fingerprint and its regression test. Keep the selection lookup independent of page one and avoid new browser payloads. Do not choose notes by automatic ranking alone.
- Use the existing manual `summary` field. Avoid mass generation, alias changes, taxonomy merges and copying definitions into segments. Follow the [summary guidance](2026-09-07_T03-21-40-0500_topic-summary-extension.md). Keep displayed terms in topic order and hide empty disclosures. A topic with a new definition automatically reaches its associated notes.
- Retain synthetic selector tests. Run `check:types`, `site:check:generated`, then a single `check:ci` using the repository's Bun permissions and 15-minute minimum build allowance. Confirm archive, Astro and Pagefind freshness. Run `check:search-ranking -- --interactions-only` on the completed output. Compare every emitted selection and definition with source, including original ordering, timestamps, topic counts, unselected pages, guide-only pages and continuations. Check real directory and Search cards for changed terms. At scale reuse file scans for exhaustive checks and reserve browser actions for representative, boundary and changed interactions.
- Require no unexplained discrepancy in source or output. Keep the full ordered lists, normal watch actions, keyboard focus, anchor clearance and existing ranking checks. Confirm Pagefind ignores the disclosure region. Test the new heading and unique examples. An original passage can legitimately contain the same sentence as a definition, as on the HMS Foxglove note. Record current build identity, tests, holds, corrections, human outcomes and unresolved risks for the next controller. No automatic publication or future task scheduling is part of this plan.
