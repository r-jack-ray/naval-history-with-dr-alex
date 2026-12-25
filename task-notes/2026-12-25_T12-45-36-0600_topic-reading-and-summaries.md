# Topic summaries and further reading

25 December 2026, America/Chicago

The [review table](2026-12-25_T12-45-36-0600_topic-reading-and-summaries.tsv) records 7,366 decisions, sorted by usage. It includes every topic that already had a summary or reference, the additions and the candidates held back. Filter the two decision columns independently. A blank summary or held link marks a deliberate omission in this pass. The table does not list topics excluded during initial screening.

## Coverage

| Registry state | Initial | Final |
| --- | ---: | ---: |
| Summary and links | 1,262 | 7,227 |
| Links only | 4,444 | 0 |
| Summary only | 90 | 69 |
| Neither | 25,659 | 24,166 |
| Total | 31,455 | 31,462 |

The initial inventory had 30,103 missing summaries and 25,749 topics without links. Seven additional references appeared in a concurrent Historiophon Part 15 edit. The normal synchroniser created their blank records, then the same subject and source checks covered those seven topics. No shard, topic name, identifier, alias or normalisation policy was edited in this pass.

- Added 5,944 descriptions and revised 186. The median new or revised description has 14 words. Generic wording uses UK spelling, with official names and titles preserved.
- Added the first reference to 1,521 topics, including 70 of the 90 original summary-only topics. Revised links or labels on 22 previously linked topics. The number of individual links rose from 5,707 to 7,289.
- Of the topics initially missing both fields, 1,444 received both and 49 received a description alone. The 24,166 remaining blanks include generic topics, low-use subjects and entries requiring more specific source work. The review table contains 139 link holds, 69 with a summary and 70 with neither field.
- The 6,169 records with edited metadata include the seven new records. The final registry has 7,296 summaries and 7,227 topics with links.

## How the sources were checked

I used the [September summary guidance](2026-09-07_T03-21-40-0500_topic-summary-extension.md), the [individual ship research](2026-09-08_T18-43-07-0500_individual-ship-summary-research-plan.md), its [corrections](2026-09-09_T02-45-31-0500_individual-ship-summaries-applied.md), the [Wikipedia review plan](2026-09-12_T20-06-02-0500_topic-wikipedia-links-plan.md) and [tracker](2026-09-12_T20-06-02-0500_topic-wikipedia-links.tsv), and the [gun-calibre evidence](2026-09-29_T00-08-30-0500_game-gun-topic-curation.md).

The full registry and usage report supplied the inventory. The selection favoured already linked subjects, named ships, classes, aircraft, people, weapon systems, naval institutions, campaigns, places and frequently used concepts. Broad tags whose description would add little beyond the heading were lower priority. Current segment references were indexed by slug. Reviewers checked titles, aliases, article introductions and earlier evidence, with targeted reads of passages, article sections and other records for disputed matches. Separate checks covered the proposed descriptions and potential namesake, chronology and spelling errors. This was a metadata review. It did not re-audit each transcript or every statement in each article.

The English Wikipedia Action API received serial queries with a descriptive user agent, a six-second pause between batches, a server-lag guard and backoff for failures. The first stage checked the 5,197 distinct decoded titles behind 5,700 existing Wikipedia links in batches of up to 50. Source lookups used up to 20 titles per batch. Cached article revisions and prior identity decisions covered 5,695 existing topic links. The live checks compared current titles, redirects, page IDs and disambiguation flags. The live revision number records what the API returned, even where reviewers used the saved article text. A changed revision alone did not trigger a full article reread. The review table gives revision numbers for Wikipedia in link order, omitting other publishers. The other title column records an initial lookup when it differed from the selected title or was held.

### Decisions worth revisiting

- The former Furor link led to a ship list. The replacement covers the [Spanish destroyer of 1896](https://en.wikipedia.org/wiki/Spanish_destroyer_Furor_%281896%29). Peter Pett’s former article was missing. The [National Portrait Gallery biography](https://www.npg.org.uk/collections/search/person/mp03526/peter-pett) identifies the Chatham shipwright. HMS Brissenden acquired a new page ID but retained the correct ship.
- Shared names now have labelled links where several historical referents are established. HMS Ferret covers both the [Laird destroyer](https://www.rmg.co.uk/collections/objects/rmgc-object-532081) and the [reserve intelligence unit](https://publications.parliament.uk/pa/cm200506/cmhansrd/vo060418/text/60418154.htm). Cape Finisterre distinguishes the two actions in 1747 and the battle of 1805. Where a reference covered only one of several possible subjects, it was withheld or labelled for that specific subject.
- The [RMG collection](https://www.rmg.co.uk/collections/objects/rmgc-object-1148403) names Charybdis in its records for the Astraea class. The [Royal Navy’s Medway profile](https://www.royalnavy.mod.uk/organisation/units-and-squadrons/river-class/hms-medway) and [Havock’s wartime record](https://uboat.net/allies/warships/4400.html) corrected namesake matches. Other articles were accepted for individual variants where dedicated coverage could be confirmed.
- Three existing references returned HTTP 403 to direct requests. The [MoMA photograph](https://www.moma.org/collection/works/176892), [Coast Guard record](https://www.history.uscg.mil/Browse-by-Topic/Assets/Water/All/Article/2425149/champlain-1929-wpg-319/) and [US Naval Institute article](https://www.usni.org/magazines/proceedings/1929/may/typical-vessels-and-boats-u-s-coast-guard) matched publisher or indexed text and were retained. The US Navy’s UC-97 page was indexed, but direct checks returned a certificate error and then HTTP 404. The replacement [museum inventory](https://www.govinfo.gov/content/pkg/SERIALSET-02812_00_00-436-2084-0000/pdf/SERIALSET-02812_00_00-436-2084-0000.pdf#page=65) documents a different example of the 3.4-inch bore. Other failed requests supplied no new links.
- Existing naming issues such as HMS Australia versus HMAS Australia, Basset versus Bassett, and the unprefixed fictional USS Venture remain separate taxonomy questions. The descriptions identify the intended subjects without moving references.

## Validation

The initial normalisation audit detected seven references introduced after the first usage snapshot. `sync:video-topics` added those records without changing earlier metadata. The final `report:video-topic-usage` covered 2,284 videos and 31,462 topics, of which 31,396 were used and 66 unused. It found zero unregistered topics, zero blockers and zero review findings. The 288 advisory similarity candidates were unchanged. The companion review report contained only its header.

Both `audit:topic-normalization` and `check:video-topics` passed. Independent checks compared the review table to the final report and registry, verified URL and label uniqueness within each topic, checked Wikipedia destinations against live page identities and confirmed preservation of the original record order and all non-metadata fields. The usage column reflects the final report snapshot.

The subsequent `site:build` passed in 10 minutes 28 seconds. Pagefind indexed 113,557 pages. All 7,273 summaries and 7,266 further reading URLs checked against the rendered topic pages matched the review table. The remaining 23 topics with summaries had no video references and no rendered page.
