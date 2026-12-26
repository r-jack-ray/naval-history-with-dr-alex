# 03. Keep keyboard focus and jump destinations visible

Timestamp: 2026-12-25T17:15:30-06:00

[Coordinator plan](2026-12-25_T17-06-24-0600_search-navigation-and-topic-pagination-plan.md) | High priority | Accessibility specialist

**Start the layout work after baseline capture.** Only edit the two search clients after 02 releases them. Coordinate directly with [04. Topic pagination](2026-12-25_T17-15-30-0600_04-topic-pagination-plan.md) on the landing headings. Agent 05 owns the browser tests.

- `site/src/styles/site.css` - You are the only stylesheet writer. Own focus indication, busy styling, responsive clearance and any compact link styling requested by 04.
- `site/src/pages/topics/browse/all.astro` and `site/src/pages/videos/[slug].astro` - Adjust fragment markup only if necessary. Preserve existing IDs and incoming links.
- `site/src/scripts/site-search.js` and `site/src/scripts/time-notes-finder.js` - After release, edit focus, activation and control visibility only. Preserve cache identity, request guards, recovery order and omission counts.

## Anchor work

On the evaluated build, the video heading landed about 25 to 62 px below the top edge under headers 69 or 108 px tall. The A-Z target is a child heading while the present scroll margin is on its parent. The sticky letter bar can cover it a second time.

1. Reserve space for the responsive header at the actual fragment targets. Account for text enlargement, wrapping and the change in layout at 760 px. Use CSS that works on direct visits with scripts disabled. Do not add the offset twice via both container padding and target margin.
2. Keep the A-Z letter bar in normal flow at narrow widths. Retain desktop stickiness only if both the bar and the target remain visible when letters wrap. Prefer normal flow to a fragile fixed height.
3. Apply clearance to `#segments`, the A-Z heading IDs and the two topic landing headings `#topic-time-notes` and `#topic-video-guides`. Agent 04 writes those two headings. Include newly focused result links in visibility checks.

## Search controls after the handoff

Read [02. Result recovery](2026-12-25_T17-15-30-0600_02-search-recovery-plan.md) and inspect the final control update order. Today native disabling drops focus to the body. Keep an active control focusable during a request. If using `aria-disabled`, preserve visible busy styling and the synchronous in-flight guard on every activation path. That attribute alone cannot prevent a second request.

Capture keyboard or assistive activation before loading starts. Cancel pending focus on blur, user navigation, query or mode change, even if focus later returns to the same button. Check request identity and focus again before any transfer. Do not steal focus on typing, pointer expansion or background completion.

| Outcome of a deliberate keyboard action | Focus before removing or hiding the control |
| --- | --- |
| One or more new cards, including on the final batch | First new title link, scrolled clear of sticky controls |
| Failed request | Keep focus on Retry and announce the failure. If Continue leads to a new failure, transfer focus to Retry before hiding Continue. |
| Successful empty batch with more results | Keep or return focus to More so the next batch remains reachable |
| Final batch yields only duplicates, invalid rows or accepted omissions | Reveal and focus the post-list end message, including the omission notice if applicable |
| Reader already left or the request is stale | No focus transfer |

## Local release and integrated acceptance

Release the files after reviewing all control outcomes and completing available focused checks. Send 05 these cases for post-build verification.

- Test Enter and Space on More, Retry and Continue with actual keyboard events. Verify focus lands on card 25 after a healthy second batch and Tab proceeds from it. Test the last partial batch, all-duplicate ending, repeated activation, pointer operation and a delayed response with Tab away and back.
- Check `/topics/browse/all/#topics-m`, `/videos/bruships-270-naval-history-questions-answered-live/#segments` and both Royal Navy return links. Cover 320, 390, 760, 761, 768 and 1,366 CSS pixels, enlarged text, direct load, repeated jumps, Back and disabled JavaScript. Measure the target and first link against the lower edge of any sticky controls.
- Send 05 the final focus targets, selectors and any layout exceptions. Report what was checked on current code and what awaits the integrated build. Release both clients and the stylesheet to the coordinator.
