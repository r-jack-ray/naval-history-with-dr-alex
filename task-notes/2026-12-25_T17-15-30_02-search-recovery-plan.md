# 02. Recover failed search results without silently skipping matches

Timestamp: 2026-12-25T17:15:30

[Coordinator plan](2026-12-25_T17-06-24_search-navigation-and-topic-pagination-plan.md) | High priority | JavaScript reliability specialist

**Wait for 01 to release Search before editing.** During preparation trace the failure paths and share fixture requirements with 05. After release, re-read the clients. Preserve the [cache changes](2026-12-25_T17-15-30_01-search-cache-plan.md). You own the following files until handoff to 03.

- `site/src/scripts/site-search.js` - General Search ranking, initial render and expansion error paths.
- `site/src/scripts/time-notes-finder.js` - Equivalent recovery for All, Explanations and Q&A. Preserve mode, URL and history behaviour.
- `site/src/pages/search/index.astro` and `site/src/pages/segments/index.astro` - Recovery controls and end-of-results markup. Agent 03 owns CSS and subsequent focus handling.

## Required behaviour

Both clients currently increment `batchOffset` for every attempted handle. When all 24 second-batch requests failed, Search silently substituted later matches and Time Notes skipped the same 24 matches on its next click. A single failure during the first batch can also lose a match. Merely throwing from `loadNextBatch` reaches initial-load handlers that reset the results and hide the retry control.

| Failure or outcome | State to retain | Reader action |
| --- | --- | --- |
| First or later card batch has a rejected request | Previously committed cards, start offset, staged successes and failed positions | Offer Retry at that position. After a repeated failure also offer Continue without unavailable results. |
| A ranking fragment fails before Search builds the ordered list | General response and current query, with no incomplete promotions cached | Offer a retry of ranking. On repeated failure allow the reader to use standard Pagefind order and state that ranking is incomplete. |
| Duplicate destination | Existing matching card | Consume the duplicate without counting a failure. |
| Loaded record lacks required metadata | Preserve other valid cards and count unusable items separately | Explain omissions. Never retry malformed data indefinitely. |
| New query, mode, clear or history change | Only state for the new request | Discard staged work and pending focus. Stale completions must not clear the new busy state. |

Keep missing core indexes and unavailable topic lookup files separate from fragment failures. Preserve their existing error paths. The standard-order option only applies if a general result list is available.

## Implementation sequence

1. Identify the request by search ID, trimmed query and finder mode where applicable. Guard all expansion, Retry and Continue handlers synchronously against repeat activation. Keep existing selectors and result ordering. Distinguish a failed ranking fragment from a failed lookup in the initial parallel loads.
2. Stage the requested slice, resolved data, candidate URLs and next offset locally. Check identity after each await. On a rejected fragment, leave the committed position unchanged, end busy state and announce the failure. Never fetch a later batch to conceal a rejection. Route first-page failures to this same recoverable state before any broad reset handler.
3. Retry the pending positions on user activation. Retain successful data and the existing rejected-promise eviction in `loadResultData`. Verify re-fetch with the installed Pagefind version. On success, commit rendered cards, deduplication entries and offset together in rank order. Keep healthy batches at 24. Bound duplicate refills to at most one additional batch worth of handles per activation and allow a short batch. Ensure the cursor makes progress even when all rows are duplicates.
4. On explicit Continue, commit valid staged rows, advance beyond the accepted omissions and retain a visible cumulative omission count for that query. Make later matches reachable. If standard order is used after ranking failure, run ordinary card recovery on it and avoid caching it as a completed ranked search. No silent skips or automatic retry loops.

## Interface for 03 and 05

Use the existing More button for Retry. Keep the existing status announcement, results `aria-busy` and healthy status format. Put a second button marked `data-results-continue` after More for the explicit bypass, labelled according to the failure. Add a normally hidden `data-results-end` message with `tabindex="-1"` after the results for terminal focus. Keep inactive controls hidden.

Before hiding any active control, make the first newly inserted title link, remaining-results flag and outcome (success, recoverable failure, exhausted or stale) available locally to 03. A batch can succeed with no new link. Agree on the exact call site with 03. No public API is needed.

## Local release and integrated acceptance

Review the [verification cases](2026-12-25_T17-15-30_05-site-verification-plan.md) for one and all failures, recovery of the initial and later batches, repeated failure and explicit continuation, metadata errors, duplicates and superseded requests. Report available fixture results, pending browser checks, control selectors and the point where focus can move. Release both scripts to 03 through the coordinator. Agent 05 confirms on the integrated build that both clients retain earlier cards and restore the clean sequence after a successful retry.
