# Priority 1 beginner guidance, combined implementation

[Controller plan](2026-12-25_T19-08-32-0600_beginner-full-archive-plan.md) | [Batch index](2026-12-25_T19-38-21-0600_beginner-batch-index.tsv) | [Verification procedure](2026-12-25_T19-47-19-0600_beginner-implementation.md)

**Verified locally.** All 236 approved changes passed. Seven omissions and the Cornwall definition hold remain separate. No commit, push or deployment.

The controller applied 133 introductions and 103 definitions on 25 December 2026 at 22:03:47 Chicago time (UTC-06:00). This used the existing templates and data model. The only edited site inputs were [the selection list](../../src/site/beginner-guide.ts) and [the topic registry](../../src/derived/video-segments/topics.json). The original 14 selections are intact, giving 147 distinct note destinations in 141 videos. Of the new introductions, 56 point beyond page one of a topic’s time notes.

## Selection and independent receipts

Use the following **22:03:17** compilations. Each file gives the exact selected segment, slug, decision, revision, text and approvals for that batch. Their pending status records the moment of compilation. The current worksheets track application. Older ready files are preserved as research snapshots and are superseded for this release. Do not combine an earlier snapshot with these rows.

| Batch | Current worksheet | Current evidence | Source digests | Applied selection | Research record |
| --- | --- | --- | --- | --- | --- |
| P1-001 | [Decisions](2026-12-25_T19-58-22-0600_beginner-p1-001-decisions.tsv) | [Reviews](2026-12-25_T19-58-22-0600_beginner-p1-001-evidence.md) | [References](2026-12-25_T19-58-22-0600_beginner-p1-001-references.tsv) | [79 rows](2026-12-25_T22-03-17-0600_beginner-p1-001-ready.tsv) | [Initial run](2026-12-25_T19-58-22-0600_beginner-p1-001-record.md) |
| P1-002 | [Decisions](2026-12-25_T20-23-13-0600_beginner-p1-002-decisions.tsv) | [Reviews](2026-12-25_T20-23-13-0600_beginner-p1-002-evidence.md) | [References](2026-12-25_T20-23-13-0600_beginner-p1-002-references.tsv) | [87 rows](2026-12-25_T22-03-17-0600_beginner-p1-002-ready.tsv) | [Initial run](2026-12-25_T20-23-13-0600_beginner-p1-002-record.md) |
| P1-003 | [Decisions](2026-12-25_T21-47-43-0600_beginner-p1-003-decisions.tsv) | [Reviews](2026-12-25_T21-47-43-0600_beginner-p1-003-evidence.md) | [References](2026-12-25_T21-47-43-0600_beginner-p1-003-references.tsv) | [70 rows](2026-12-25_T22-03-17-0600_beginner-p1-003-ready.tsv) | [Initial run](2026-12-25_T21-47-43-0600_beginner-p1-003-record.md) |

## Review across all three batches

The independent naval historian (p1_cross_history, gpt-6.3-astra high) checked overlapping subjects, examples in the same video and the distinct senses of related terms. The beginner editor (p1_cross_uk, gpt-6.2-sol high) compared lesson content, UK English and terms shown together. The technical reviewer (p1_cross_data, gpt-6.2-sol medium) checked the initial 236 approved rows, evidence, references, exclusions, exact destinations and projected coverage. The controller checked the final versions again. The five videos used for multiple introductions have disjoint passages.

The reviewers found similar teaching points despite distinct destinations. The controller commissioned fresh checks of the other Ship Types and Military Procurement candidates. A separate historian (p1_release_h, gpt-6.3-astra high) and beginner editor (p1_release_e, gpt-6.2-sol high) checked each of seven revised questions or previews against the notes and captions before recompilation. Each has two new r2 approvals in its worksheet and reasons under its topic heading.

| Topic | Resolution |
| --- | --- |
| Ship Types | Changed to the explanation of why submarines are called boats. Ship Classification retains the endurance comparison. |
| Military Procurement | Changed to a vehicle requirement that evolved as helicopter capacity increased. The live Naval Procurement example retains shared design costs. |
| Siege Warfare | Asked about the difficulties facing the besiegers. Medieval History keeps the Harlech supply route from Ireland. Medieval Warfare covers field armies. |
| United Kingdom | Used the UK consistently in the question and preview to match the national scope. |
| Naval Shipbuilding, Spanish Empire, Political History | Used the same apostrophe as the other introductions. The passages and claims are unchanged. |
| Two-Ocean Navy | Retained the two-coast Canadian allocation. Force Structure explains the reserve of cruisers needed to keep four ships ready. |
| Fleet Sustainment and Fleet Logistics | Kept the salvage and tanker examples. The terms have distinct roles even when shown together. |

There were no contradictory definitions to reconcile. The historical and editorial checks used stored captions and written sources. No audiovisual review or reader testing was performed.

## Exclusions

- P1-001-B omits the Live Q&A definition. The label includes both live questions and recorded replies.
- P1-002-D holds the Cornwall definition at r2. One use describes HMS Cornwall alone. Recheck after a separately authorised separation of the ship and the county. The county introduction at r3 remains valid.
- P1-003-D omits introductions for Institutional Persistence, Protection Schemes and Surface Radar. Their sole destinations are already live. Analogue Computing lacks another useful explanation. Convoy Commodores lacks a direct jump to the distinction between directing merchant ships and commanding escorts.
- P1-003-D omits a National Survival definition. The ordinary meaning is clear in context and a narrow wartime definition would exclude the peacetime example.

The 32 existing nonblank descriptions in the selected set were retained. No introduction was removed. No transcript, authored time note or taxonomy was changed.

## Coverage

| Definition coverage per note | Before | After | Change |
| --- | ---: | ---: | ---: |
| No terms defined | 3,134 | 1,552 | -1,582 |
| Some terms defined | 63,880 | 63,891 | +11 |
| Every term defined | 12,863 | 14,434 | +1,571 |
| At least one defined | 76,743 | 78,325 | +1,582 |
| Total definition occurrences | 279,060 | 291,988 | +12,928 |

Of the previously uncovered notes, 1,573 moved to partial coverage and nine to complete coverage. Another 1,562 went from partial to complete. Definitions changed on 11,398 distinct notes. Of these, 818 received definitions from two batches and 31 from all three. This is why the distinct total differs from adding each batch’s count.

| Batch | Introductions | Beyond first page | Definitions | Added occurrences | Notes touched by definitions | First definition if applied alone | First definition in batch order |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| P1-001 | 50 | 29 | 29 | 5,747 | 5,343 | 743 | 743 |
| P1-002 | 50 | 23 | 37 | 4,903 | 4,704 | 742 | 612 |
| P1-003 | 33 | 4 | 37 | 2,278 | 2,231 | 294 | 227 |
| Combined | 133 | 56 | 103 | 12,928 | 11,398 | 1,582 | 1,582 |

## Source checks and recovery

The controller compared all approvals against the exact current payloads and checked every selected topic’s title, existing summary digest, authored context, direct video tags and manifest-owned filenames. It checked note membership, the selected caption files, watch offsets, ranks and page numbers. The 2,284 authored files matched the research snapshot. Topic selection keys and example slugs were unique. A zero-second link keeps the archive’s explicit `&t=0s` parameter.

On a disposable copy, `import:video-topic-summaries` took only the approved, nonblank two-column export. It changed 103 summaries with zero unresolved rows. Removing the new summary fields from the candidate and serialising it reproduced the original registry byte for byte, including all prior fields and order. The controller checked the source hashes again, installed that exact candidate and merged only the five approved fields for each introduction in slug order. Removing the new selections reproduces the preceding TypeScript source. After the writes the controller compared both files against the checked candidates.

| Input or output | SHA-256 |
| --- | --- |
| src/transcripts/manifest.json | `b80eb4fd83562ba830a4e8ec0a3d201a46bcf3530dd9a10a6b666b821fe5df95` |
| src/derived/video-segments/topics.json before | `3dc06ac854e4bdbe308d92141104350a0b38bec3fea0a600c155f22f8d86045e` |
| src/derived/video-segments/topics.json | `86fa0ae422660da8e647fb92a0f4e0bcbb6e939646fb003552d2caa80f1321e3` |
| src/site/beginner-guide.ts before | `b89ded444830fbc61f82b4331371348b977ec36277b979a5d22578ccbb3bf687` |
| src/site/beginner-guide.ts | `701e2449249638920c51d3250feec3f491c101965430b6311e5c2e54d3d13576` |
| site/src/data/generated/archive/index.json before | `95e28a5ba87291839f176295d8d309204d197e9afbc968f3dd645b5b394366bd` |
| site/src/data/generated/archive/index.json | `01786fcaa2ee45f226b5ae6d0759c93b48131cf43691d29e65440f6a3a4ba87a` |
| 2026-12-25_T22-03-17-0600_beginner-p1-001-ready.tsv | `70b49401d087aebf33bc7cdbe57fabd9e50f252b471002959defb873cdcb9bce` |
| 2026-12-25_T22-03-17-0600_beginner-p1-002-ready.tsv | `8918e76f9b25a608498f32801efe075b42304d367306b543e4bf425e1ed013b4` |
| 2026-12-25_T22-03-17-0600_beginner-p1-003-ready.tsv | `77cfa0162fdcc6c732454cdcf855bd4fd0ef05827e7d16b8346da976f130086f` |
| 2026-12-25_T19-58-22-0600_beginner-p1-001-decisions.tsv | `5057e094c3626406f7150d024b004dcc38a5ebac059ad37ec1acd7d95f8822fd` |
| 2026-12-25_T20-23-13-0600_beginner-p1-002-decisions.tsv | `40b96956d4fd095a0154c890338d6ce266735e4949a21335ea01c87de99e957b` |
| 2026-12-25_T21-47-43-0600_beginner-p1-003-decisions.tsv | `31d334bc92cd0290501e97ba9876d4c91b6e905c470e833aa05068e2b4b5d88a` |
| 2026-12-25_T19-58-22-0600_beginner-p1-001-references.tsv | `0a6961deed7a6e4c61ce6838e209f08972d083028e3c3d85ed85b26872b25e6b` |
| 2026-12-25_T20-23-13-0600_beginner-p1-002-references.tsv | `281983115a1633989bc44374d01cf9e279248930b924d1b95d3d38de81bc02ea` |
| 2026-12-25_T21-47-43-0600_beginner-p1-003-references.tsv | `06932cfb6852e1a71fd305f128fab6e47734b85443c5a537e1d7eea8c37536e6` |
| 2026-12-25_T19-58-22-0600_beginner-p1-001-evidence.md | `8897820c8ca278422c6683aef1581c1d5f094958dc40ad394d19b046be9d9fad` |
| 2026-12-25_T20-23-13-0600_beginner-p1-002-evidence.md | `cd9a4f6f7f8ac645bd748d9248b857ba8bea84bb7977b020181f9795bd75c285` |
| 2026-12-25_T21-47-43-0600_beginner-p1-003-evidence.md | `501af30484149fee18d39e4e305f24122b8e8baf4e95a16c6e176803f321a5c4` |

## Production verification

The controller ran one `check:ci` graph with the fixed Node installation’s npm executable, followed by one `check:search-ranking -- --interactions-only` run. Both exited successfully. No route, component or interface code changed. All timings refer to this local run. There was no separate generation, second build, deployment or speed benchmark.

| Stage | Elapsed | Result |
| --- | ---: | --- |
| P1-003 research through initial compilation | 11 min 02 s | Five researchers and four independent pairs resolved all 76 decisions |
| Initial compilation to combined freeze | 4 min 32 s | Reviewed all three batches, corrected seven introductions, rechecked and recompiled |
| Combined freeze to source write | 30 s | Checked exact revisions, source usage, selected passages and the import candidate |
| `check:ci` | About 14 min | Type checks, 324 of 324 tests, one production build, rendered checks and 23 of 23 ranking cases passed |
| Production build within that graph | 11 min 58.55 s | 22:04:03.874 to 22:16:02.422 local time |
| Source validation | 35.99 s | No blocking taxonomy, registry, content or wording findings |
| Archive generation | 26.77 s | 2,284 videos, 79,877 notes, 31,462 registry topics |
| Astro | 4 min 11.15 s | All production routes rendered |
| Pagefind stage | 6 min 40.53 s | 113,557 pages indexed |
| Rendered checks | 1 min 29.16 s | 119,351 pages checked for SEO, zero errors and warnings. Dates and Pagefind metadata passed |
| Interaction suite | 2 min 44 s | 22:17:58 to 22:20:42, 159 passed, zero failed or pending |
| Additional HTML comparisons | 4.66 s | All 138 selected landings and directory cards across 114 directory pages. Checked 808 continuation pages and 89,641 related links |
| Additional headless phone checks | 7.34 s | 28 checks covering 320 and 390 pixels, normal settings and 20px text with scripts off |
| Additional live Search checks against local production files | 58.37 s | 103 exact subjects, four aliases, two similar ship names and the held Cornwall description |

The internal stage durations overlap the enclosing graph. The static and phone checks ran after Astro while Pagefind worked. The controller measured about 34 minutes from the start of P1-003 through the last Search check, including cross-batch review and implementation. This excludes the two earlier research runs.

The interaction suite compared all 147 introductions with the selected titles, text, direct note links and YouTube offsets. It verified all 79,877 note pages against the ordered definitions and their links, including collapsed state and Pagefind exclusions. The production files contained **291,988 entries on 78,325 notes**. The largest list contained 21 definitions. SEO, sitemap, topic ordering, page boundaries, recovery from failed searches, keyboard expansion, anchor clearance and quoted-search ordering passed. The ranking fixture placed the target first in all 23 cases.

The supplemental comparisons used the final approved text. They checked all 133 new introductions and their ordinary positions, links back to 128 distinct video guides, and the 103 new descriptions in the topic directory, landing pages and Search lookup. Browser queries matched each card by canonical link and exact description. Alternate queries included `analog computing`, `armored warfare`, `British defense policy` and `BC 304`. No lookup key contained multiple exact matches. The browser checks also exercised HMS Victoria and HMS Victorious separately and confirmed Cornwall remained without a description.

Headless phone checks covered National Health Service, Defence Policy and Soviet Navy, including the longest new introduction, both jump destinations, note and Watch tab order, direct guide links and page-two returns where present. Checks on the battleship armour, British naval endurance, convoy success and balanced fleet examples opened the definitions, tabbed to a newly defined term and followed it. The battleship example gained nine definitions. The longest affected disclosure had 19 entries.

The independent technical reviewer rechecked every final ready row, all seven corrected approvals and both replacement destinations. The controller verified the current worksheet links and hashes after marking the results. All excluded decisions remain outside the applied files.

| Output identity | Value |
| --- | --- |
| Archive input fingerprint | `183583df1789fb02bdc0daccdee6414b43213c7a27aed4ba56618f7810cf705a` |
| Site fingerprint | `p1-003` |
| Pagefind | `1.6.0`, `en_631b81922b`, 202,963,264 bytes |
| Pagefind entry SHA-256 | `2299054c64bde4909fa49ac3a8231e1677063f1ee707dd28fe0f3a17acc8cc60` |
| Search topic lookup SHA-256 | `e4d3a054051ae55d57bd6c30ba097607f2935432860ed30f9d30795c7fb094fb` |

## Time savings and next batches

Keep the frozen batch sets independent. Carry forward both the selected destinations and a short description of what each example teaches. Compare proposed lessons before the first editorial review. Apply the terminal full stop and UK punctuation before asking for approvals.

Astro and Pagefind together took about 10 minutes 52 seconds of the 11 minute 59 second build. Combining the batches avoided two further build invocations. The actual saving depends on their cache state. For subsequent integrated runs, continue sharing a single validation pass, recheck only changed evidence, and keep the full interaction suite until a replacement has proved equivalent. Count notes by their distinct slug across the entire selection, particularly when measuring how many gain their first definition.

## Segment outcomes

Each heading is linked from the corresponding worksheet. The rows for each segment in its applied selection above identify the exact changes and revisions. The counts below use just that segment’s own definitions. Shared notes can occur in more than one segment.

### P1-001-A

10 verified changes across 10 introductions and 0 definitions. 9 introductions use later pages. No definitions changed in this segment.

### P1-001-B

19 verified changes across 10 introductions and 9 definitions. 5 introductions use later pages. Added 2,002 definition occurrences on 1,937 notes.

### P1-001-C

20 verified changes across 10 introductions and 10 definitions. 2 introductions use later pages. Added 1,680 definition occurrences on 1,652 notes.

### P1-001-D

20 verified changes across 10 introductions and 10 definitions. 3 introductions use later pages. Added 2,065 definition occurrences on 2,006 notes.

### P1-001-E

10 verified changes across 10 introductions and 0 definitions. 1All introductions use the first page. No definitions changed in this segment.

### P1-002-A

10 verified changes across 10 introductions and 0 definitions. 1All introductions use the first page. No definitions changed in this segment.

### P1-002-B

18 verified changes across 10 introductions and 8 definitions. 5 introductions use later pages. Added 1,153 definition occurrences on 1,147 notes.

### P1-002-C

20 verified changes across 10 introductions and 10 definitions. 3 introductions use later pages. Added 1,114 definition occurrences on 1,110 notes.

### P1-002-D

19 verified changes across 10 introductions and 9 definitions. 3 introductions use later pages. Added 1,671 definition occurrences on 1,664 notes.

### P1-002-E

20 verified changes across 10 introductions and 10 definitions. 2 introductions use later pages. Added 965 definition occurrences on 958 notes.

### P1-003-A

20 verified changes across 10 introductions and 10 definitions. 2 introductions use later pages. Added 1,210 definition occurrences on 1,204 notes.

### P1-003-B

20 verified changes across 10 introductions and 10 definitions. 2 introductions use later pages. Added 792 definition occurrences on 781 notes.

### P1-003-C

20 verified changes across 10 introductions and 10 definitions. All introductions use the first page. Added 253 definition occurrences on 248 notes.

### P1-003-D

10 verified changes across 3 introductions and 7 definitions. All introductions use the first page. Added 23 definition occurrences on 20 notes.
