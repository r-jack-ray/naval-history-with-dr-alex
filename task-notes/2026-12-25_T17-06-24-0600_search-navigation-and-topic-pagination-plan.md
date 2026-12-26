# Coordinator plan for search, navigation and large topic pages

Timestamp: 2026-12-25T17:06:24-06:00

**Implemented and verified locally on 2026-12-25.** All 318 tests, 23 production ranking cases and 125 interaction checks passed. No deployment was performed. See the [verification record](../reports/2026-12-25-search-navigation-and-topics-verification.md) for the build identity and results by client.

The Royal Navy landing page fell from 7,634,585 to 79,799 bytes and from 157,424 to 1,535 elements. The build added 3,420 continuation routes across 671 topics. Every list matched its archive slice and every public topic appeared in Pagefind exactly once.

Both clients now share recovery and focus handling in `site/src/scripts/search-results.js`. A stalled first batch no longer blocks a replacement query in Search. The site build took 12 minutes 48 seconds and produced Pagefind index `en_265eb5f697`.

**Coordinator goal.** Deliver reliable search on both clients, independent quoted rankings, keyboard-accessible results and jumps, and bounded topic pages. This file owns the assignment order and acceptance decision. The linked briefs contain the implementation details. The [initial evaluation](../reports/2026-12-25-site-evaluation.md) and [priority note](2026-12-25_T14-36-26-0600_site-improvement-priorities.md) are background. The report is Git-ignored. Each brief includes the evidence needed to proceed without it.

## Dispatch

Use one coordinator and five subagents in the shared workspace. Numbers identify assignments. **Ask 05 to capture the baseline first. Then start 01, the layout portion of 03 and 04 in parallel.** While waiting for 01, agent 02 can send fixture requirements to 05. The search clients pass from 01 to 02 to 03. Cache identity comes first because it affects the clean comparison used for recovery.

| Assignment | Write access starts | Required handoff |
| --- | --- | --- |
| [01. Search cache](2026-12-25_T17-15-30-0600_01-search-cache-plan.md) | After baseline capture | Literal query keys in both caches. Release Search to 02. |
| [02. Result recovery](2026-12-25_T17-15-30-0600_02-search-recovery-plan.md) | After 01 releases Search | Both clients retain pending results and expose retry, continuation and end states. Release both to 03. |
| [03. Keyboard and anchors](2026-12-25_T17-15-30-0600_03-keyboard-and-anchors-plan.md) | Layout after baseline capture. Client edits wait for 02. | Keyboard behaviour across every outcome and clearance for existing and new anchors. |
| [04. Topic pagination](2026-12-25_T17-15-30-0600_04-topic-pagination-plan.md) | After baseline capture, independently of client changes | Give 05 the pure pagination helper first, then the routes, return links and list selectors. |
| [05. Verification](2026-12-25_T17-15-30-0600_05-site-verification-plan.md) | Immediately, in test and validation files only | Reproducible checks and a pass, fail or pending result for each required scenario on each applicable client. |

**File release and final acceptance are separate.** Release files after local review and available focused checks, listing any tests that require built output. Agent 05 runs those cases after integration. No worker should wait for the final build before releasing files.

Pass this instruction to each agent with its brief and current handoffs.

> Read the coordinator plan, your assignment, AGENTS.md and the site archive guidance. Work only in the files assigned to you and only after release. Re-read shared files when ownership transfers. Preserve earlier work. Tell the coordinator before crossing a file boundary. Return the changed paths, behaviours delivered, checks actually run with outcomes, unresolved issues and the next owner. Do not launch a shared build, deploy, commit or delegate.

## Coordinator checklist

- [x] Confirm the implementation scope and build authorisation for this run. Use `.agents/site-archive-builder.md` and `$naval-video-page-prototype`. Leave the beginner pilot, topic lookup outage fallback, ranking tuning, transcript and registry work outside this change.
- [x] Before client or route edits, have 05 report the available build identity described below, archive counts, Royal Navy bytes and element count, and representative failures. Reuse matching evaluation evidence. If output is missing or stale, record that and release the workers. Defer browser reproductions until fresh output is available.
- [x] Assign each file to one writer at a time. Agent 05 owns shared tests. Agent 03 owns `site/src/styles/site.css`. Agent 04 supplies the agreed topic markup. Route any additional file or fix to one named owner. For a later search fix, pause the current writer and explicitly release the file before reassignment.
- [x] Check the 01 to 02 and 02 to 03 handoffs. Require explicit confirmation that earlier edits remain present. Have 03 and 04 confirm the anchor names below. Confirm 05 can run the pagination fixtures without generated files, then give 05 the final controls and routes. Collect outstanding failures before integration.
- [x] Review the combined changes for unintended files and run the checks below. Return failures to their owners. Re-run affected checks on current output before accepting the work.

## Shared interfaces

- Preserve the existing Search and Time Notes form, status, results and More selectors. One card destination means its `article h2 a`. Preserve `aria-busy` and healthy status text. During recovery the existing More button becomes **Retry**. A separate **Continue without unavailable results** action explicitly accepts omissions. Provide a focusable end message after the results. The [recovery brief](2026-12-25_T17-15-30-0600_02-search-recovery-plan.md) defines the exact states.
- Use `#topic-time-notes` and `#topic-video-guides` on the landing headings. Mark the corresponding lists with `data-topic-time-notes` and `data-topic-video-guides`. All site paths use the configured base, currently `/naval-history-with-dr-alex/`.
- Use one freshly generated index for both clean and altered trials. Pagination changes the text indexed on topic pages. Historical ranks and counts are diagnostic examples. Compare each query with its own clean run on the integrated index and retain the existing ranking assertions.

## Integration and sign-off

The coordinator owns shared commands. Agents can run focused Node fixtures in their assigned areas. Only run an authorised pipeline. Use first-attempt sandbox elevation for `check:ci` and `site:build` on this machine and allow at least 15 minutes for either.

1. **Run the normal pipeline once after release.** Use `& 'C:\Program Files\nodejs\npm.cmd' run check:ci`. It runs tests before generation, then the cache-aware site build and production checks. Do not precede it with another full pipeline. A route change requires a successful full render.
2. **Verify freshness before accepting any rendered results.** Check the log for successful Astro build and Pagefind indexing after the last render-affecting edit. Record the completion time and fingerprint from `.tmp/site-build-cache.json`, the archive manifest digest, the Pagefind language hash and the emitted JS and CSS names or digests for the pages under test. Include inline assets via their HTML digest. Confirm the expected changed markup or title on a representative affected page. The Pagefind hash can stay the same after a client edit.
3. **Recover only if needed.** If the wrapper skips Astro and Pagefind after a render-affecting edit, or current output cannot be established, discard the stale results. The site fingerprint now includes `src/site/page-metadata.ts` and `src/site/topic-pagination.ts`. Archive regeneration alone does not establish HTML freshness. For an authorised recovery run, use `& 'C:\Program Files\nodejs\npm.cmd' run site:build -- --force` directly. Do not pass `--force` to `check:ci`. Verify both stages and the new output again, then run `& 'C:\Program Files\nodejs\npm.cmd' run check:production`. If the recovery build is outside the current authorisation, report the blocked checks as pending.
4. **Give 05 the verified build identity.** Run the [focused checks](2026-12-25_T17-15-30-0600_05-site-verification-plan.md) on that output. After a repair repeat affected source checks. For render changes refresh the output and repeat production and browser checks, including clean comparisons on the new index. A test-only repair can reuse verified output.
5. **Decide acceptance from individual results.** Require passing source and production checks, every required interaction including real fragment retries on each client, exact topic routes and slices, and both Royal Navy size limits in 04. A failed or pending requirement blocks sign-off. Report timing observations separately. Return actual commands, build identity, measured sizes, route growth and remaining risks. No deployment is included.
