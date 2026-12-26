# 05. Verify search recovery, navigation and topic pagination

Timestamp: 2026-12-25T17:15:30-06:00

[Coordinator plan](2026-12-25_T17-06-24-0600_search-navigation-and-topic-pagination-plan.md) | Independent verification specialist

**First, send the baseline to the coordinator.** Record the build and asset identity specified in the coordinator plan, archive counts, Royal Navy HTML bytes and DOM elements at 390 px and representative search failures. Reuse matching evaluation evidence where available. If output is missing or stale, tell the coordinator immediately and prepare fixtures. Do not wait for an initial rebuild.

Own test and verification code. Do not change the clients, page templates, styles, package scripts or ranking expectations. Coordinate with agents 01 to 04 on observable behaviour. The coordinator runs the integrated build. Report any failure to the relevant owner.

## Test ownership and execution

- `src/scripts/check-search-ranking.ts` - Reuse the existing local server, headless browser and settled-state checks. Add a focused opt-in `--interactions-only` path, including CLI parsing and help, that bypasses the normal fixture and benchmark run. Extract focused browser cases into a sibling TypeScript file if needed. Keep the existing healthy-search checks, including the assertion that ordinary Show more makes progress.
- `src/site/topic-pagination.test.ts` - Create this test after 04 releases the proposed `src/site/topic-pagination.ts` helper. Import `paginateTopicRows` from `./topic-pagination.js`. Feed numbered rows of lengths 0, 1, 96, 97, 192 and 193. Expect page lengths `[]`, `[1]`, `[96]`, `[96, 1]`, `[96, 96]` and `[96, 96, 1]` respectively. Compare every row in order and check input immutability. Exercise an empty notes list alongside 97 guides.
- For topic integrity, reuse existing rendered snapshot and Pagefind helpers where practical. Agent 05 may export `readPagefindFragments` from `src/site/rendered-video-date-validation.ts` to reuse the existing reader. Limit changes there to exposing the reader and any required types. Keep expensive ordered-list comparisons in the opt-in check. Preserve all current validation and leave generated output untouched.

**Before release**, run `node --import tsx --test src/site/topic-pagination.test.ts` from the repository root. Default tests run before archive generation. Keep their imports independent of `site/src/data/archive.ts`, which reads generated files on import. They must work without a generated archive, rendered site or browser. Send the coordinator the results and pending post-build cases.

**After the authorised build**, confirm the coordinator's output identity and run the following proposed command once the flag exists.

```powershell
& 'C:\Program Files\nodejs\npm.cmd' run check:search-ranking -- --interactions-only
```

The normal `check:ci` graph does not run this new mode and skips the standalone benchmark. Keep this check read-only against the integrated output. Use isolated browser contexts for clean trials, preserve in-page caches for warm sequences and block unrelated external requests. Assert the configured base path before following internal links because the local server can also serve unprefixed URLs.

## Browser checks

Use the correct controls for each route. The existing helper assumes general Search. In each results region read one `article h2 a` per card. Require the requested action to begin, then wait for the corresponding settled state, including error, empty and retry states. A previous `aria-busy="false"` value cannot establish that the next action completed.

| Route | Form and input | Status, results and action |
| --- | --- | --- |
| `/search/` | `data-site-search-form`, `data-site-search-input` | `data-site-search-status`, `data-site-search-results`, `data-site-search-more` |
| `/segments/` | `data-time-notes-form`, `data-time-notes-query` | `data-time-notes-status`, `data-time-notes-results`, `data-time-notes-more` |

Run both sets of cases against the actual rendered pages and client scripts. Keep the two evidence sources distinct.

- **Installed Pagefind.** Leave the module intact for clean and warm rankings, real request failures and retries, normal keyboard navigation and timing trials. Use the same integrated index throughout. Fault injection targets only the specified fragment requests.
- **Controlled Pagefind.** In a separate browser context, install interception before navigation. Respond in memory at the same-origin module URL from `data-pagefind-url` with JavaScript exporting both `search` and `createInstance`. Return distinct instances with `search`, honour `type` and `kindKey` filters and record calls. Supply stable string IDs and promise-returning `data()` handles. Use valid segment metadata including both date fields, base-prefixed detail and guide URLs and an HTTPS YouTube watch URL. Verify healthy rendering first. Only then inject delays, failures or invalid records. Use this context for counters and hard-to-trigger recovery and focus outcomes. Leave the real ranking helper and UI intact.

### [01. Cache identity](2026-12-25_T17-15-30-0600_01-search-cache-plan.md)

Check the three quote forms and both orders in the cache brief. Compare ordered first-page links and totals against fresh runs. Exercise promotion reuse after complete-result eviction and verify both cache limits with controlled counters. Use the unique-title setup below. On a promotion hit after full-result eviction expect a new general search without another filtered search. Calls to `data()` alone are inconclusive because the client also caches handle data. Keep the existing HMS Victory, Victorious, acronym and ambiguous-name cases.

Separately measure first-batch Royal Navy timings in comparable sessions with and without a preceding verified type-filtered lookup. Confirm that the filtered branch ran using test-only observation. Repeat and report medians and spread, keeping timing separate from correctness. Do not interpret an unexercised filter path as a pass.

### [02. Recovery](2026-12-25_T17-15-30-0600_02-search-recovery-plan.md)

- On each client record the first 72 clean Jutland card links. In separate fresh trials block one requested fragment, then all requested fragments, during the first Show more action (cards 25 to 48). Disable HTTP caching. Log attempted and failed URLs, lift the fault before Retry and verify a new successful request for each failed fragment. Prefetch means 24 cards can require fewer than 24 requests. If no requests reach the network, retry with another recorded query with at least 72 results and its own clean run. An unexercised real case stays pending even if its controlled counterpart passes.
- Require the first 24 cards to remain in order with a reachable Retry and no silent refill. After recovery compare 48, then 72 links with the clean sequence. Keep this expected no-growth path separate from normal ranking checks.
- **Initial ranking and cards.** With controlled handles use a query absent from the topic lookup and verify the clean order. Search currently reads the first four handles for ranking. Reject handle 1 for ranking and handle 5 in a separate run for the initial card batch. Confirm the failing stage from the counters. Test ranking retry and standard-order fallback.
- **Filtered ranking in Search.** Choose a unique exact title from the real topic lookup. In the controlled results omit a matching video and segment pair from the first four general handles. Supply matching filtered video and segment records with distinct IDs outside that window. Confirm both filtered searches run and record the clean promoted order. In fresh trials reject `data()` for one filtered video, then separately for one filtered segment. Require a ranking Retry without an incomplete list. Lift the fault and confirm the failed ID is read again and the clean order and total return. In another trial leave the failed query and submit it again on the same page. Require fresh ranking work so an incomplete promotion or full-result cache entry cannot hide the failure.
- **Card recovery on both clients.** With controlled handles reject one and then all 24 handles at positions 25 to 48 in independent trials. Include initial card failure, repeated failures, explicit bypass with accurate omissions, duplicate and invalid metadata, a short last batch, stale results, Back and mode changes. Check the finder in All, Explanations and Q&A. Verify the bypass never discards successful staged rows.

### [03. Keyboard and anchors](2026-12-25_T17-15-30-0600_03-keyboard-and-anchors-plan.md)

Use real Enter, Space and Tab events. Assert active element, visible bounds and one expansion per activation. Cover first new card, final batch with and without new cards, failed Retry, Continue and cancellation on blur even after returning. Confirm pointer actions and typing do not steal focus.

Use the widths and fragment cases in 03. Include enlarged text and scripts disabled. Verify the actual hash, matching heading and first link below sticky controls. The standard internal-link validator strips fragments.

### [04. Topic routes](2026-12-25_T17-15-30-0600_04-topic-pagination-plan.md)

- Derive expected destinations and parent video dates independently from the integrated archive. Include video-level associations, segment-level associations and deduplication of guides. Sort by video date descending, then video ID ascending. Within a video, order notes by start seconds then slug. Use the repository's British English comparison for text ties. Build expectations without calling 04's pagination or routing helpers.
- Compare the complete set of built topic detail paths with the expected set, excluding the existing directory and browse routes. Expect one landing per public topic and only pages 2 through `ceil(count / 96)` for each list under its own prefix. Reject missing or unexpected routes, including bare list roots, page 1 aliases, mixed paths and empty trailing pages.
- For each topic compare each marked landing list and each continuation against `source.slice((p - 1) * 96, p * 96)` for that list and page number. Require exact length, ordered links and parent `time[datetime]` values. Count only the list's rows, exclude further reading and reject unrelated list rows on continuations. Verify landing totals, guide-only topics and nonempty continuations. Equal concatenated lists alone cannot detect a misplaced page boundary.
- Verify Previous, Next, both returns to page 1, typed jumps and script-free links. Check unique control IDs and heading targets. Inspect open and closed pickers at 760, 761, 768 and 1,024 px and narrow phones. Compare horizontal scroll width to viewport width.
- Confirm self-canonicals, sitemap coverage and real Pagefind fragment URLs. Require the canonical subject exactly once in Pagefind and zero continuations. A promoted topic card can mask a missing index entry. Apply both Royal Navy limits from 04. Fail above 150,000 raw HTML bytes or 2,500 DOM elements at 390 CSS pixels. Report measurements, actual route growth and coordinator-supplied build time.

## Final report to the coordinator

Report each required scenario separately, split by client, fault type and evidence source where applicable. Include the build identity, command or steps, expected and observed results and a short reproduction for any mismatch. Record **pass** for observed success, **fail** for a broken assertion or execution error and **pending** for a required case that did not run or reach the intended path. Include the reason for every pending result.

The interaction command must exit nonzero for a failed assertion, execution error or pending required case. Keep timing observations separate from correctness. Record missing timing samples as unavailable without inventing a performance threshold. Send failures to the coordinator for reassignment and repeat affected checks on verified output after a fix.
