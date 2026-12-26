# Full archive expansion plan for beginner guidance

**Resuming P4 or P5 after the 26 December pause?** Use the [rolling plan](2026-12-26_T11-14-03-0600_beginner-rolling-plan.md) and [remaining tasks](2026-12-26_T11-14-03-0600_beginner-rolling-tasks.tsv). They identify the exact topics still open in each segment. P3 is complete.

Start from the [batch index](2026-12-25_T19-38-21-0600_beginner-batch-index.tsv). Choose any batch, work segment or explicit topic subset. **Every selection can be researched, reviewed, applied and verified on its own.** Later batches have no prerequisite role. The [first rollout](../2026-12-25_T19-08-31-0600_beginner-first-rollout.md) already supplies 14 examples and displays all applicable reviewed definitions.

## Controller instructions

| Request | Work and stopping point | Local production builds |
| --- | --- | ---: |
| Research | Use the [dispatch table](2026-12-25_T19-47-19-0600_beginner-dispatch.tsv) and [research brief](2026-12-25_T19-47-19-0600_beginner-research-and-review.md). Save evidence and both independent reviews in the selected batch's worksheet. | 0 |
| Compile | Freeze just the selected, approved, still-pending revisions in a ready file using the [implementation brief](2026-12-25_T19-47-19-0600_beginner-implementation.md). Save holds separately from accepted changes. | 0 |
| Apply approved changes | Use only the requested, approved revisions. Skip unfinished research. | 1 for changed output, 0 for a proven no-op |
| Implement | Research missing decisions if needed, compile the requested subset and apply it. Verify the actual changes together. | 1 for changed output, 0 for a proven no-op |
| Verify or retry | Reuse valid evidence for identical inputs. Resume at the first incomplete or failed step. Verify any written changes still lacking evidence. | Only if current output is missing, stale or failed to build |

The controller owns all writes and shared commands. Store worksheets, evidence, ready files and verification records in this folder, using timestamp-first lowercase filenames. Only create them for started work. The [decision template](2026-12-25_T19-47-19-0600_beginner-decision-template.tsv) has the exact worksheet header. Research never edits live copy. An implementation request for one segment never sweeps in another ready segment.

**Ready work can share a build.** For a request covering several batches, combine already approved changes within that scope. Start with up to four ready batches when available, then tune by affected pages, recovery cost and reviewer capacity. There is no minimum size or requirement to wait. If an item has unresolved evidence or an unmet prerequisite, isolate just that decision. A successful release can cover one row. The [specialist review](2026-12-25_T19-47-19-0600_beginner-efficiency-review.md) explains the timing assumptions and trial.

Example instructions for a future run

- “Research and compile P1-001-B. Leave the site untouched.”
- “Implement P5-287-A alone and verify the result.”
- “Apply the approved work from P1-001 and P2-002 together. Leave all other work queued.”

## Progress and resumption

1. Select exact IDs. Mark an authorised assignment `active` in the index when starting editorial work. Reuse the existing worksheet on resume and claim unfinished decisions only. Preserve the original work lists. Supplement new subjects separately.
2. Keep one current row per (topic slug, introduction or definition). For a partial batch, the worksheet indicates which rows are finished. An unstarted row is never an omission. Report acceptance, omission and hold counts separately for each decision type and list the next unresolved IDs.
3. Record completion for each segment as soon as its own decisions are resolved. The index stays `active` until the whole batch has research outcomes, then `reviewed`. Mark it `verified` only after every approved change has passing evidence or a confirmed unchanged result. Held rows stay visible with their reason and next action even when all other work is verified. Reopen only affected rows if evidence changes.
4. A change of scope, failure or interruption leaves other decisions intact. Use the worksheet and verification record to resume, never infer completion from the batch number, elapsed time, or a green build alone. There is no automatic publication, scheduling, Git operation or deployment.

## Scope and counts

The 25 December 2026 snapshot contains 31,396 public topics. Use these figures for planning. Refresh affected counts on source changes. Coverage does not measure readership.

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

For timing, start with **P1-001** plus short P4 and P5 samples when authorised. **P1-001-A** covers introductions only. Each batch contains up to five independently assignable segments of up to ten topics. A segment here is a work assignment. The `only note slug` column refers to an actual video time note.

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

The planning cutoffs of 1,000, 10 and 25 separate workloads. The 96-note boundary comes from site pagination. P1-001 alternates large topics with definition research. A covers ship design and equipment, B and D the first 20 coverage candidates, C ten terms from live examples, and E ten other large topics. Its 30 missing terms occur on 796 distinct uncovered notes. The dispatch table lists the exact slug assignments by effort.

### Select one assignment

From the repository root in PowerShell, change only `$id` to select a batch or a single work segment.

```powershell
$id = 'P1-001-A'
if ($id -cnotmatch '^P[1-5]-[0-9]{3}(-[A-E])?$') { throw 'Invalid assignment ID' }
$priority = $id.Substring(0, 2).ToLowerInvariant()
$file = Get-Item -Path "task-notes/beginner-full-archive/2026-12-25_T19-38-21-0600_beginner-$priority-*.tsv"
$rows = @(Import-Csv -LiteralPath $file.FullName -Delimiter "`t" -Encoding utf8 |
    Where-Object { $_.batch -ceq $id -or $_.segment -ceq $id })
if (!$rows.Count) { throw 'No such assignment' }
$rows | Format-Table segment, 'topic slug', 'time notes', introduction, definition
Import-Csv -LiteralPath 'task-notes/beginner-full-archive/2026-12-25_T19-47-19-0600_beginner-dispatch.tsv' -Delimiter "`t" -Encoding utf8 |
    Where-Object { $_.segment -cin $rows.segment } |
    Format-List segment, 'triage slugs', 'standard slugs', 'extended slugs', 'specialist slugs'
```

Example handoff for a research-only run

> Review P1-001-A under this plan. Use only the matching rows and their indicated decisions. Read the source passages and return evidence, proposed wording or a reason to hold or omit each item. Flag reader prerequisites outside the list by topic slug. Leave all files and shared commands to the controller.

### Interpret coverage

The snapshot uses archive manifest SHA-256 `95e28a5ba87291839f176295d8d309204d197e9afbc968f3dd645b5b394366bd`. It counts distinct time notes per topic from all 64 buckets. The `live examples` column names existing introductory topics whose selected notes use that missing term. All 30 such terms are in P1. A long list of references increases the review effort. The index counts note references for definitions separately from distinct uncovered notes.

Of the missing terms, 5,697 occur on at least one note with no definition. To compute `coverage rank`, start with all 3,134 such notes. Pick the term reaching the most still-uncovered notes, break ties by higher time-note count then ascending slug, credit it with that many `additional notes` and remove those notes. Repeat until none remain. The simulation selects 703 terms, all in P1 and P2. The other terms have blank rank and zero additional notes. This is a way to prioritise research. A high count alone cannot justify a description, especially for a format label such as Live Q&A.

`Uncovered notes` measures the original distinct notes touched by the row or batch. These counts overlap across batches. Count the union when combining them. The additional counts assume acceptance in coverage rank order, which can differ from assignment order. After decisions, recalculate reach against the actual still-uncovered notes. If a candidate is held, prioritise an alternative in its own assigned segment, including P3 to P5. Keep IDs stable and record any change in processing order.

## Reader outcomes

Preserve the [pilot reader tasks](../2026-12-25_T17-07-24-0600_beginner-examples-and-definitions-plan.md). When sessions are available, compare new and experienced visitors' first choice, time to a useful explanation, requests for help, ability to explain the passage and direct list access with the first rollout. Report the absence of sessions and remaining uncertainty separately from scripted checks. Avoid repeating this study for every batch.
