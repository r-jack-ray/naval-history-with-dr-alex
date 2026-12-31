# 04. Bound large topic pages and preserve every destination

Timestamp: 2026-12-25T17:15:30

[Coordinator plan](2026-12-25_T17-06-24_search-navigation-and-topic-pagination-plan.md) | Medium priority | Astro routing and performance specialist

**Start after baseline capture.** Work in parallel with the search agents. Agree on the two landing headings with [03. Keyboard and anchors](2026-12-25_T17-15-30_03-keyboard-and-anchors-plan.md). Agent 03 owns shared CSS. Agent 05 owns validators and tests. You own the topic page and routing changes below.

## Size and layout decision

Use **96 rows per list**, applied independently to every public topic. The Royal Navy page had 16,451 time notes, 1,856 guides, 7,634,585 raw HTML bytes and 157,424 elements. Keeping the first 96 of each in memory produced about 76 KB of serialised HTML and 1,429 elements before adding navigation.

**Both size limits are acceptance requirements for the Royal Navy landing page.** Allow at most 150,000 bytes for the uncompressed built HTML file and 2,500 elements from `document.querySelectorAll("*").length` after load at 390 CSS pixels. If either limit is exceeded, report the measurements to the coordinator, reduce the markup and remeasure on fresh output. Keep the 96-row contract unless the coordinator explicitly revises it with 05 and recalculates the expected routes.

At the evaluated counts this adds 3,420 routes for 671 topics. A limit of 48 would add 8,210 routes for 1,223 topics. Small subjects should stay on one page. Preserve current subject URLs, links from other pages and existing subject metadata.

| URL relative to the configured site base | Contents |
| --- | --- |
| `topics/{slug}/` | Summary, aliases, further reading, totals and the first slice of both lists |
| `topics/{slug}/segments/{page}/` | Additional time notes from page 2 onward |
| `topics/{slug}/videos/{page}/` | Additional guides from page 2 onward |

## Work and ownership

1. **First handoff to 05.** Create `src/site/topic-pagination.ts`. Export a pure `paginateTopicRows<T>(rows: readonly T[]): T[][]` that splits an ordered list into nonempty consecutive slices of up to 96, starting with page 1 at index 0. Empty input returns `[]`. Do not mutate the input, read files or import the archive adapter. Give 05 the import path and contract as soon as this helper is ready. Agent 05 owns the test file.
2. **Data.** In `site/src/data/archive.ts`, use the existing public topic selection and date, timestamp and tie-break ordering. Preserve guides associated through a video-level topic alone. Compute each ordered sequence once per topic per routing pass. Use the helper on each list before resolving video details. Pass only the needed rows and navigation data to each page. Keep reusable path helpers imported into Astro's isolated `getStaticPaths`. Do not change the archive schema or generated files.
3. **Landing page.** In `site/src/pages/topics/[slug].astro`, put IDs `topic-time-notes` and `topic-video-guides` on the respective headings and mark the lists `data-topic-time-notes` and `data-topic-video-guides`. Keep further reading outside those selectors. Show total counts, label video dates and offer a direct link to the guides above the long notes list. For a guide-only topic keep the landing page, render an empty notes state and omit notes pagination. Do not embed hidden remaining rows.
4. **Compact navigation.** Use ordinary links to page 2 near the start and end of each overflowing list. The full directory picker in the existing two-column layout widened a 768 px viewport to 841 px in simulation. Reserve full pickers for full-width continuation pages. Keep navigation text out of the landing page's Pagefind body with `data-pagefind-ignore`.
5. **Continuation routes.** Add `site/src/pages/topics/[slug]/segments/[page].astro` and `site/src/pages/topics/[slug]/videos/[page].astro`. Generate exactly pages 2 through the last page of the relevant list. Share row markup with the landing page where practical. Keep list markers, ordinary Previous and Next links and a return to the relevant heading. Avoid page-one duplicates, empty trailing pages, bare list roots and combinations of two page numbers. You may extract topic-only components under `site/src/components/`.
6. **Picker.** In `site/src/components/ArchivePagination.astro` and `site/src/scripts/archive-page-jump.js`, distinguish the numbered path prefix from the first-page URL. The latter defaults to the existing browse URL for directories. On continuations, use the landing URL with its list fragment for page 2 Previous, the page 1 link, numeric jump to 1 and a valid fallback form action. Numbered links start at 2 under their own prefix. Use unique form/input IDs by list and position. Load the jump script once per route. Provide ordinary links with scripts disabled.
7. **Indexing.** Use `src/site/page-metadata.ts` and the existing `BaseLayout` to provide distinct titles and self-canonicals. Retain the indexable directory policy in `site/src/data/page-indexing.js` for the sitemap. Keep the Pagefind body marker and subject metadata on the landing page alone. Omit that marker on continuations. Leave existing directory, segment and video URLs unchanged.

## Local release and integrated acceptance

Release the files when the routing logic and markup have been reviewed, available fixture checks are complete and the handoff below has been sent. Agent 05 checks the rendered HTML, navigation and index after the coordinator builds the site.

- With 05, check input lengths 0, 1, 96, 97, 192 and 193 before generation. After build, require exactly one landing per public topic and precisely pages 2 through `ceil(count / 96)` per list. The snapshot implies 172 note pages and 20 guide pages for Royal Navy, each including the shared landing page.
- For each list on page `p`, require the ordered destinations and parent dates to equal `source.slice((p - 1) * 96, p * 96)` from 05's independent reference sequence. Check both lists separately on the landing. A split of 97 and 95 fails even if concatenation is correct. Test both page 2 returns and typed page 1. Check the base prefix, no horizontal overflow, working directories and page links with scripts disabled.
- Send the coordinator and 05 the route patterns, example URLs, list selectors, counts and size expectations. Report the measured values only after an integrated build. Do not launch an independent site build.
