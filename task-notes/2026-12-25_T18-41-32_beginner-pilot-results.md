# Beginner pilot decisions and verification

Timestamp: 2026-12-25T18:41:32

[Controller plan](2026-12-25_T17-07-24_beginner-examples-and-definitions-plan.md) | [Editorial assignments](2026-12-25_T18-31-45_beginner-editorial-review.md) | [Site checks](2026-12-25_T18-31-46_beginner-site-and-validation.md)

## What changed

A single question leads to a chapter on the Naval Logistics landing page. A reader looking for recent notes can jump straight past the introduction. A collapsed **Terms used here** list follows the explanation on the 0:42 Burke note. The three definitions also appear wherever the site normally displays a topic summary. Both additions work without a client script. The term links in the existing header remain available.

## Passage decisions

The passage reviewer matched the manifest stems, corresponding stored text, authored notes and evidence intervals. An independent editor approved the exact public wording and the scope of each example. Checks covered stored text and link destinations. They did not include audiovisual playback.

| Selection | Evidence | Decision |
| --- | --- | --- |
| [Naval Logistics example](https://www.youtube.com/watch?v=XkQLnAFpvng&t=132s) | `naval-logistics-needs-hubs-and-replenishment`, chapter 2:12 to 4:31. Read 0:01 to 5:02. The sequence from slow convoys through bases to delivery ships starts at 3:32. Port calls for crew rest, medical care and repairs follow at 4:03. | Use a short preview in place of the chapter summary's technical terms. Keep the note and its existing title in the chronological sequence. |
| [Possible later example](https://www.youtube.com/watch?v=a1SLIX5SzPE&t=999s) | `fuel-is-only-one-part-of-replenishment`, chapter 16:39 to 18:54. Read 15:58 to 20:08. The opening caption is unclear. At 17:17 to 18:25, moving heavy shells between ships in the 1930s is compared with transferring fuel by hose. | Defer to keep one starting point. If revisited, preserve the interwar setting. |
| [Burke note](https://www.youtube.com/watch?v=_2MRFYD-4yc&t=42s) | `burke-mission-pool-and-distinct-ship-roles`, notable point 0:42 to 1:25. Read 0:00 to 1:50. More general-purpose ships could prompt more commitments. A ship with a distinct job could take over some existing assignments. | Keep the conditional argument, topic links, watch action and note text unchanged. Explain the terms below the text. |

**How does a fleet get supplies far from home?** Supply ships can carry goods from a naval base to warships at sea, while a visit to port gives crews time to rest and make repairs.

## Definition decisions

The topic reviewers checked the matching video and segment references. The counts below overlap. Together the three topics cover 235 videos and 512 distinct time notes. An independent naval history and plain-language review accepted all three descriptions.

| Topic | Videos | Video tags | Notes | Approved text and scope |
| --- | ---: | ---: | ---: | --- |
| Fleet Composition | 84 | 5 | 153 | How many ships of each type a fleet has and how that mix shapes what it can do. |
| Large Surface Combatants | 17 | 1 | 30 | Heavily armed warships that fight from the sea’s surface, such as modern US cruisers and destroyers. |
| Naval Force Structure | 147 | 31 | 335 | How a navy organises its warships and support units for the missions it undertakes. |

- [US Government Accountability Office, Shipbuilding and Repair, Appendix II, pp. 81-82, Table 5](https://www.gao.gov/assets/gao-25-106286.pdf#page=89) relates the mix of ships to naval tasks and includes logistics and support. Fleet composition applies to historical and imagined fleets as well as present-day navies. Naval force structure overlaps the existing general Force Structure topic, including three notes tagged with both. Preserve that overlap and both naval aliases.
- [US Congressional Budget Office, Large Surface Combatants](https://www.cbo.gov/publication/62917) includes Arleigh Burke destroyers and cruisers as examples. The archive also uses the term for historical, non-US and hypothetical designs. A universal tonnage rule or an exclusive class list would mislead.

## Source controls

The usage reports before and after the edits both showed 31,462 topics across 2,284 videos, 66 unused entries, 288 similarity candidates and zero unregistered topics, blockers or normalisation reviews. The companion review table contained only its header. The three descriptions were absent originally. After removing only those fields in memory, the ordered registry comparison gave the same SHA-256 before and after (`a2daa2c43ed90dfd35998544cbc816edc7d3c12a4d4f6075b6be3e08c6271bd0`, Python JSON serialisation). No transcript, authored segment, alias, link, identifier or normalisation rule needed editing.

## Production evidence

| Item | Previous local output | Verified local output |
| --- | --- | --- |
| Cache completion in UTC | 2026-12-26T00:00:56.737Z | 2026-12-26T00:56:05.932Z |
| Site fingerprint | `db525fb91592c1c113c168b13823bde3e52a5969e3a9849835b633b7351b365e` | `92e65982847682c6d5d372f9d02b36718e1888db198fb0b4ca78443dfc19b564` |
| Archive manifest SHA-256 | `94f760e05c78f0f65d26a08b814386e87156f7a2c83e3ab68f420de636fe5e4f` | `95e28a5ba87291839f176295d8d309204d197e9afbc968f3dd645b5b394366bd` |
| Pagefind 1.6.0 | `en_265eb5f697` | `en_5a72fa9719` |
| Naval Logistics | 4,083 notes and 1,324 video guides, no introduction | Same counts and first note, one introduction |
| Burke note | Five subject links, no disclosure | Same links, body and watch destination, three definitions |

The 2:12 note remains item 3,325 (page 35, position 61). The 16:39 note remains item 3,301 (page 35, position 37). The first note is still "Crewing 36 Burkes or 12 larger warships". Confirmed the video IDs and start offsets of 132, 999 and 42 seconds independently of the new selector.

- `node --import tsx --test src/site/beginner-guide.test.ts src/pipeline/shared-output.test.ts` - All 11 checks passed, including failures for missing selections, mismatched links and lost descriptions.
- `npm run check:types` and `npm run site:check:generated` - Passed. Astro reported no errors, warnings or hints across 38 files. These were source diagnostics before generation.
- `npm run check:ci` - All 323 tests passed. Fresh archive generation, Astro and Pagefind completed. The build wrapper ran for 13 minutes 36 seconds. SEO checked 119,351 pages without warnings or errors. Date validation covered 839,088 semantic dates and 113,557 Pagefind fragments. All 23 ranking cases passed at rank one.
- Independent source and browser checks matched the approved descriptions and preserved aliases against the new archive. With JavaScript disabled and 20px text, all three themes passed at 320, 390 and 1366 CSS pixels. Links worked without overflow. Verified the rendered Topics search route through Naval Logistics to the selected note, the skip link to the latest item, and the Burke disclosure link to Fleet Composition on the local production output.
- `npm run check:search-ranking -- --interactions-only` - 157 passed, 0 failed, 0 pending. The suite checked all 31,396 topic landings and 3,420 continuations, ordered links, canonical URLs, sitemap and Pagefind coverage. The new introduction and disclosure were excluded from the host search text. The original topic names remained indexed. Rendered definitions matched across the note, topic pages, paginated directory and actual Search cards.
- Keyboard tests confirmed visible focus, Enter to open, Tab through the linked definitions, Shift+Tab to return and Space to close without a scroll jump on either toggle. Both Naval Logistics heading jumps cleared the sticky header at 320, 390, 760, 761, 768 and 1366 CSS pixels. Tests included Back and repeated jumps with scripts enabled and with enlarged text and scripts disabled.

## Decision

Technical checks passed for both selections. The implementation reviewer found no blocking issues. The controller added the requested checks for the exact label and the absence of the other pilot block on each page. Human usability remains untested. No reader sessions were available. Keep the pilot limited to these pages pending the comparison in the controller plan. No deployment was performed.
