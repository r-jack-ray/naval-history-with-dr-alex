# Independent review of full archive processing

Five specialists independently reviewed build costs, handoffs, source research, workload distribution and model allocation. The [revised plan](2026-12-25_T19-08-32-0600_beginner-full-archive-plan.md) keeps each selection independently usable. The former plan limited a build to two batches. This review recommends separating the date research finishes from the date the site changes.

## What saves time

| Finding | Change | How to measure it |
| --- | --- | --- |
| A fixed ten-topic assignment ranges from ten notes to thousands. | [Dispatch by evidence and scope](2026-12-25_T19-47-19-0600_beginner-research-and-review.md) and return decisions to reviewers as soon as each is ready. Limit each researcher's assignment by slug. | Record time to the first completed review, time to the last and outstanding review count. |
| The 24,110 missing definitions have 165,573 note references across 67,014 distinct (video ID, note slug) pairs. | Share evidence reading and context across terms. This avoids up to 98,559 repeated context copies if all evidence remains current. | Track distinct notes gathered, reuses, direct video tags and missing references. Each term still needs its own decision. |
| The 14,314 single-note topics lead to 10,545 distinct notes. Three of those topics span two guides. | Group reading by note identity. Check guide tags independently. Triage simple cases with a smaller model and review omissions. | Audit shared destinations, omitted useful introductions and any missed guide contexts. |
| Older work includes superseded recommendations. | Read the latest disposition before researching namesakes again. All 11 previously viable ship proposals still awaiting definitions were withheld in the [later review](../2026-09-09_T02-45-31-0500_individual-ship-summaries-applied.md). | Count prior evidence reused, decisions reopened on new evidence and mistaken identity findings. |
| An approved edit can be separated from the rest of its batch. | Freeze approved revisions once and let later controllers [apply just the requested set](2026-12-25_T19-47-19-0600_beginner-implementation.md). Keep original values and applied evidence. | Count repeated research, stale rows, no-op runs and rework after failure. |

### Initial research assignments

| Model and effort | Role | Topic assignments |
| --- | --- | ---: |
| `gpt-6-luna` medium | Triage | 2,503 |
| `gpt-6.2-sol` medium | Standard | 23,295 |
| `gpt-6.2-sol` high | Extended | 5,294 |
| `gpt-6.3-astra` high | Specialist | 280 |

These are planning defaults for researchers. Every proposed addition still receives independent historical and beginner review. No comparative speed or accuracy advantage has been measured for these models on editorial work.

## Build time scenarios

The [first rollout](../2026-12-25_T19-08-31-0600_beginner-first-rollout.md) measured 12 minutes 37 seconds for the site build. The illustrations use `ceil(630 / batches per build) × 757 seconds`, assuming every batch changes output, all changes fit the grouping and no retries. They exclude research, additional checks and remote deployment.

| Ready batches per build | Builds | Local build hours |
| ---: | ---: | ---: |
| 1 | 630 | 132.5 |
| 2 (previous cap) | 315 | 66.2 |
| 4 (initial combined trial) | 158 | 33.2 |
| 10 (sensitivity only) | 63 | 13.2 |

Four at a time could save about 33 build hours against two. A standalone implementation can still finish immediately. Research, compilation and decisions with no changes use no build. If four batches take more than one extra validation cycle in combined recovery or coordination versus two pairs, reduce the group. Count unique affected routes and maintain a small enough set to isolate failures. Increase group size only after verifying that per-batch checks and recovery remain reliable.

The [production graph](../../package.json) includes type checks, and the [build wrapper](../../src/scripts/site-build-if-changed.mjs) controls archive, Astro and Pagefind cache reuse. Planning files are outside its input lists. Editing the introduction module can regenerate identical archive data. Registry edits can also change indexed topic text. [Master pushes](../../.github/workflows/deploy-site.yml) start a separate fresh CI build. Sharing local verification does not remove that cost.

The [interaction suite](../../src/scripts/check-beginner-guide.ts) currently opens each approved introduction in a browser and rereads its archive bucket. Measure this as selections grow. A useful future change would read each bucket once, compare every introduction against rendered HTML in the existing file scan and reserve browser visits for changed behaviours and boundaries. Prove equivalent coverage, including failures for wrong timestamps and links, before replacing the current suite.

## What was checked

- The [dispatch sheet](2026-12-25_T19-47-19-0600_beginner-dispatch.tsv) was compared with authored references and independently reconciled to the hashed archive, all 64 buckets and the original work lists. All 31,372 topics have exactly one initial assignment in 3,140 segments. The queue remains unstarted.
- A `gpt-6-luna` medium read-only trial found 10 topics with 10 missing terms in P1-001-B, nine with seven missing in P4-292-C and three with three missing in P5-287-A. It correctly identified the two shared-note subjects in the last segment. It also used coverage gain to explain effort. Dispatch uses actual reference counts instead. This trial checked routing only.
- The selector passed 21 disposable worksheet tests. Cases included partial and mixed batches, short final segments, empty or narrow selections, prior application states, duplicate headers and decisions, invalid dates and statuses, stale approvals, repeated reviewer IDs, blank text, misplaced rows and retained definitions. No production changes were made.

## Time the next authorised run

Use P1-001 for heavy work. Its 30 definition decisions span 8,155 references to 7,584 notes. A and E need introductions only. B has 4,410 definition references, 2,408 for Live Q&A alone. Give that subject its own owner and judge whether a format label merits a definition. C has 1,680 references and D has 2,065. Share the live example passages in C.

Include small P4 and P5 samples before extrapolating. Those two priorities have 51,422 of 55,482 decisions. P4-292-C and P5-287-A exercise short and shared-note cases. Compare the same small sample against a fresh independent review, including proposed omissions. Record active elapsed time by stage, aggregate agent minutes where available, reviewer corrections, overlooked qualifications, holds, retry time and successful outputs. If a lower tier misses a material fact or an exception, reopen similar decisions from that trial and raise that assignment's effort. Forecast each work type from observed rates. No end-to-end editorial forecast follows from build time alone.
