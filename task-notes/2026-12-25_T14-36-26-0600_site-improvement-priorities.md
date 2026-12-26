# Site evaluation and improvement priorities

Timestamp: 2026-12-25T14:36:26-06:00

**Start with search reliability and navigation.** The guide already helps a reader who reaches a time note decide whether to watch. The biggest obstacles come earlier. Search can lose matches after a failed request, the order of previous searches can change the next answer, and the most prominent subject pages can leave a beginner with thousands of undifferentiated choices.

Eight reviewers covered first-time learners, experienced researchers, UX and accessibility, search and discovery, performance, architecture, code quality, and security and privacy. The learner perspectives are simulated walkthroughs. The [local evaluation record](../reports/2026-12-25-site-evaluation.md) contains the browser results, source locations and measurement methods. The figures below describe the existing local build. No implementation work was done.

## Recommended order

| Priority | Improvement | Why it comes here | Estimated scope |
| --- | --- | --- | --- |
| 1 | Keep search results complete and repeatable | Both search pages silently skipped an entire 24-result batch. The same quoted search also returned a different order depending on the previous query. | Medium, two clients and browser tests |
| 1 | Keep search usable when the topic lookup fails | Losing one optional ranking input removed every result for HMS Victory. | Medium, fallback and retry |
| 1 | Make results and jump targets reachable | The starter panel remains visible over results, keyboard users skip newly added cards, and sticky bars cover destinations. | Small, separate CSS and focus fixes |
| 2 | Break up long subject lists | Royal Navy has 18,307 dated rows. A single page contains 7.63 MB of HTML before compression. | Larger, static routes and indexing |
| 2 | Give learners a first example and researchers a way back | The busiest topics dominate the starting choices. Opening the full guide loses the current note's position. | Small pilot, then extend |
| 2 | Narrow deployment permissions and cover build inputs | The build inherits publishing permissions. Render-only helpers can change without invalidating the site cache. | Separate, focused engineering checks |
| 3 | Reduce cold search cost and improve browsing | Every new general search session tested requested a 3.19 MB lookup. Directory navigation varies by content type. | Measure and trial independently |

Priority reflects the consequence for readers and the strength of the evidence. Scope is a relative estimate. There is no traffic or user-study data behind these rankings.

## What to change first

**Search.** Keep successfully loaded cards visible, retain failed positions for retry and bound additional requests. A failed ranking lookup should leave the ordinary Pagefind results available. Give quoted searches their own cache entries. Use the same small set of failure and retry tests for both clients while keeping the Time Notes filters independent. The pass condition is that the same query produces the same ordered links on a clean load, after another search and after a recovered request. Preserve existing exact-ship ranking checks.

**Navigation.** Hide the starter links once a query is active. On keyboard activation of Show more, put the reader at the first new result. Leave focus alone during ordinary typing. Reserve space for the header at the actual fragment targets and let long headings wrap. Give the 34 featured subject links visible names such as “Explore Royal Navy” that match their accessible names. These changes can be evaluated independently of a new page layout.

## Where different readers need help

### A first visit

The home page invites a search, but its main action opens the video directory. Try a small search field that submits to the existing Search page. Keep a browse option. A visitor who knows a ship's name can start typing immediately, and a visitor who has no term in mind still needs an inviting example.

Pilot one question-led starting point on **Naval Logistics**. Its definition is helpful. The 4,083 notes that follow start with “Crewing 36 Burkes or 12 larger warships”. A newcomer asking how fleets stay supplied far from port would benefit from a selected introductory note with a short preview above the chronological list. Choose an existing, source-checked explanation. A high note count alone says little about suitability for beginners.

Follow the 0:42 Burke note from the large and small surface combatants video. It explains the mission problem well, but three linked concepts, Fleet Composition, Large Surface Combatants and Naval Force Structure, open lists without a definition. Prioritise short, manually checked explanations where a learner meets unfamiliar terms. A useful trial is to ask a newcomer to explain why two fleets with the same number of ships can do different jobs and point to the moment that helped.

### A reader who knows the subject

Offer **View in video guide** at the current row, keeping the full-guide link. The French reconnaissance example in Bruships 270 is note 76 of 151. A stable fragment based on its slug would put the surrounding conversation within reach. In the Hood example, label the evidence as summaries and link both time ranges so a reader can check the second point directly. Preserve the distinction between a counterfactual and an event that happened.

On topic pages, show how many of a guide's notes actually match. Historiophon 2026 part 4 lists 262 notes on the HMS Victory page. Only one links to that topic. “1 matching note of 262” would tell the reader what to expect. When the subject applies to a whole video and no individual note, show the available guides first.

After bounding large pages, test an optional second subject on HMS Hood and German Battleship Bismarck. Those pages share 132 notes. A useful comparison view should return exactly that intersection, preserve a shareable URL and clear back to the first subject. This is a design opportunity, with lower priority than reliable single-subject navigation.

## What to preserve

- Keep direct timed YouTube links, short answers and source ranges. They let readers check an interpretation against the video.
- Keep general search and the Q&A and explanation modes. Connect them with a link that carries the current query. For ambiguous terms such as Skagerrak, offer the related Battle of Jutland topic while retaining literal results for the waterway and ships.
- Keep ordinary HTML links and stable public URLs. Use the existing pagination component, with a lightweight A-Z route to the right page. Preserve the non-scripted route through the archive.
- Retain the existing archive integrity checks, search ranking cases and public metadata. The evidence supports targeted fixes before considering a change of framework or search engine.

## How to judge a follow-up

Use the same index to compare search orders and retry behaviour. At phone width, check that a reader can reach a result, follow the cited time and return to the right guide row. For a large topic, compare the complete link set before and after pagination, alongside first-page HTML size and element count. For deployment and cache changes, use isolated fixtures or the next authorised workflow. No live user behaviour, YouTube playback, production security posture or deployment outcome was measured here.
