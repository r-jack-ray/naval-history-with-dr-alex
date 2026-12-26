/// <reference lib="dom" />
import assert from "node:assert/strict";

import type { Page } from "puppeteer-core";

import {
  type Batch,
  type Client,
  type InteractionContext,
  PendingCase,
  configure,
  navigate,
  observations,
  readBatch,
  startQuery,
  submit,
  waitForResults,
  withPage,
} from "./site-interaction-harness.js";

const query = "staged-probe";
const exactTitle = "HMS Victory";
const controls = {
  search: {
    input: "[data-site-search-input]",
    results: "[data-site-search-results]",
    more: "[data-site-search-more]",
  },
  segments: {
    input: "[data-time-notes-query]",
    results: "[data-time-notes-results]",
    more: "[data-time-notes-more]",
  },
};
const bypass = "[data-results-continue]";
const end = "[data-results-end]";
const secondBatch = Array.from({length: 24}, (_, index) => index + 25);

function expected(ctx: InteractionContext, count: number, mode = "all", term = query): string[] {
  return Array.from({length: count}, (_, i) =>
    `${ctx.siteBase}segments/${encodeURIComponent(term)}-${mode}-${i + 1}/`,
  );
}

// A controlled handle can settle within the click task. Capture the transition even
// when a polling observer would see aria-busy="false" before and after the request.
async function update(page: Page, client: Client, action: () => Promise<unknown>): Promise<Batch> {
  const state = await page.evaluateHandle((selector) => {
    const region = document.querySelector(selector)!;
    const progress = {started: false, finished: false};
    const observer = new MutationObserver((records) => {
      const busy = region.getAttribute("aria-busy") === "true";
      if (busy || records.some((record) => record.oldValue === "true")) progress.started = true;
      if (progress.started && !busy) {
        progress.finished = true;
        observer.disconnect();
      }
    });
    observer.observe(region, {attributeFilter: ["aria-busy"], attributeOldValue: true});
    return progress;
  }, controls[client].results);
  await action();
  const started = await page.waitForFunction((progress) => progress.started, {timeout: 10_000}, state);
  await started.dispose();
  const finished = await page.waitForFunction((progress) => progress.finished, {}, state);
  await finished.dispose();
  await state.dispose();
  return readBatch(page, client);
}

async function activate(
  page: Page, client: Client, key: "Enter" | "Space" | "pointer", selector = controls[client].more,
): Promise<Batch> {
  return update(page, client, async () => {
    if (key === "pointer") return page.click(selector);
    await page.focus(selector);
    await page.keyboard.press(key);
  });
}

async function checkFocus(page: Page, client: Client, target: number | "input" | "more" | "end") {
  const focus = await page.evaluate((selectors, target, end) => {
    const element = typeof target === "number"
      ? document.querySelectorAll(`${selectors.results} article h2 a`)[target - 1]
      : document.querySelector(target === "end" ? end : selectors[target]);
    if (!element || document.activeElement !== element) {
      return {active: false, actual: document.activeElement?.outerHTML.slice(0, 180)};
    }
    const header = document.querySelector(".site-header")!;
    const ceiling = ["sticky", "fixed"].includes(getComputedStyle(header).position)
      ? header.getBoundingClientRect().bottom : 0;
    const {top, bottom, left, right, width, height} = element.getBoundingClientRect();
    return {
      active: true,
      visible: width > 0 && height > 0 && top >= ceiling - 1 && bottom <= innerHeight + 1
        && left >= -1 && right <= innerWidth + 1,
      top, ceiling, bottom, left, right,
    };
  }, controls[client], target, end);
  assert.ok(focus.active && focus.visible, `Expected visible focus on ${target}, got ${JSON.stringify(focus)}`);
}

function checkFailure(batch: Batch, previous: string[], repeated = false, ranking = false): void {
  assert.deepEqual(batch.links, previous);
  assert.match(batch.status, ranking ? /could not rank/i : /could not load/i);
  assert.ok(batch.retry, batch.status);
  assert.equal(batch.bypass, repeated, batch.status);
}

async function cleanSeventyTwo(ctx: InteractionContext, client: Client, term: string): Promise<string[]> {
  let links: string[] = [];
  await withPage(ctx, async (page) => {
    await navigate(ctx, page, client);
    const first = await submit(page, client, term);
    assert.equal(first.links.length, 24);
    const second = await activate(page, client, "Enter");
    assert.equal(second.links.length, 48);
    await checkFocus(page, client, 25);
    await page.keyboard.press("Tab");
    if (client === "search") {
      await checkFocus(page, client, 26);
    } else {
      assert.ok(await page.evaluate(() =>
        document.activeElement === document.querySelectorAll("[data-time-notes-results] article")[24]
          ?.querySelector(".parent-video a"),
      ), "Tab should proceed inside the new time note");
    }
    const third = await activate(page, client, "Space");
    await checkFocus(page, client, 49);
    links = third.links;
    assert.equal(links.length, 72);
    assert.equal(new Set(links).size, 72);
    assert.ok(links.every((href) => href.startsWith(ctx.siteBase)));
  });
  return links;
}

async function networkRetry(
  ctx: InteractionContext, client: Client, term: string, clean: string[], scope: "one" | "all",
): Promise<boolean> {
  let phase: "normal" | "fault" | "retry" = "normal";
  const attempts: string[] = [];
  const failed: string[] = [];
  const retried = new Set<string>();
  const recovered = new Set<string>();
  await withPage(ctx, async (page) => {
    page.on("response", (response) => {
      if (phase === "retry" && retried.has(response.url()) && response.ok()) recovered.add(response.url());
    });
    await navigate(ctx, page, client);
    assert.deepEqual((await submit(page, client, term)).links, clean.slice(0, 24));
    phase = "fault";
    const stopped = await activate(page, client, "Space");
    console.log(`${client} ${term} ${scope} fragment fault`, JSON.stringify({attempts, failed}));
    if (!failed.length) return;
    checkFailure(stopped, clean.slice(0, 24));
    await checkFocus(page, client, "more");
    phase = "retry";
    const resumed = await activate(page, client, "Enter");
    assert.deepEqual(resumed.links, clean.slice(0, 48));
    assert.deepEqual(recovered, new Set(failed), "Every failed fragment must return successfully on a new request");
    await checkFocus(page, client, 25);
    phase = "normal";
    assert.deepEqual((await activate(page, client, "Space")).links, clean);
  }, {
    intercept: async (request) => {
      const url = request.url();
      if (!url.startsWith(`${ctx.origin}${ctx.siteBase}pagefind/fragment/`)) return false;
      if (phase === "retry" && failed.includes(url)) retried.add(url);
      if (phase !== "fault") return false;
      attempts.push(url);
      if (scope === "one" && failed.length) return false;
      failed.push(url);
      await request.abort("failed");
      return true;
    },
  });
  return failed.length > 0;
}

async function checkNetwork(ctx: InteractionContext, client: Client) {
  const references = new Map<string, string[]>();
  await ctx.test(`${client} installed Pagefind, Jutland first 72, Enter, Tab and Space`, async () => {
    references.set("Jutland", await cleanSeventyTwo(ctx, client, "Jutland"));
  });
  for (const scope of ["one", "all"] as const) {
    await ctx.test(`${client} installed Pagefind, retry ${scope} requested fragment(s)`, async () => {
      if (!references.has("Jutland")) throw new PendingCase("Clean Jutland run failed");
      for (const term of ["Jutland", "Royal Navy"]) {
        const clean = references.get(term) ?? await cleanSeventyTwo(ctx, client, term);
        references.set(term, clean);
        if (await networkRetry(ctx, client, term, clean, scope)) return;
      }
      throw new PendingCase("No second-batch network requests for Jutland or Royal Navy");
    });
  }
}

function controlled(
  ctx: InteractionContext, client: Client, name: string, run: (page: Page) => Promise<void>,
) {
  return ctx.test(`${client} controlled Pagefind, ${name}`, () => withPage(ctx, async (page) => {
    await navigate(ctx, page, client);
    await run(page);
  }, {controlled: true}));
}

async function checkRanking(ctx: InteractionContext) {
  const client = "search";
  await controlled(ctx, client, "general ranking retry", async (page) => {
    await configure(page, {reject: [1]});
    checkFailure(await submit(page, client, query), [], false, true);
    const initial = await observations(page);
    assert.deepEqual(Object.keys(initial.reads).sort(), [1, 2, 3, 4].map((n) => `${query}:all:${n}`));
    await configure(page, {reject: []});
    const resumed = await activate(page, client, "Space");
    assert.deepEqual(resumed.links, expected(ctx, 24));
    assert.equal((await observations(page)).reads[`${query}:all:1`], 2);
    await checkFocus(page, client, 1);
  });
  await controlled(ctx, client, "standard order fallback followed by card failure", async (page) => {
    await configure(page, {reject: [1]});
    checkFailure(await submit(page, client, query), [], false, true);
    checkFailure(await activate(page, client, "Enter"), [], true, true);
    assert.match(await page.$eval(bypass, (button) => button.textContent), /standard order/i);
    checkFailure(await activate(page, client, "Space", bypass), []);
    await checkFocus(page, client, "more");
    await configure(page, {reject: []});
    const fallback = await activate(page, client, "Enter");
    assert.deepEqual(fallback.links, expected(ctx, 24));
    assert.match(fallback.status, /using standard order/i);
    await checkFocus(page, client, 1);
    await submit(page, client, "another");
    const revisited = await submit(page, client, query);
    assert.doesNotMatch(revisited.status, /standard order/i);
    assert.equal((await observations(page)).searches.filter((s) => s.query === query).length, 2);
  });

  let clean: Batch | undefined;
  await controlled(ctx, client, "unique title with filtered video and segment promotions", async (page) => {
    await configure(page, {filtered: true});
    const batch = await submit(page, client, exactTitle);
    assert.equal(batch.links.length, 24);
    assert.ok(batch.links.includes(`${ctx.siteBase}videos/HMS%20Victory-all-97/`));
    assert.ok(batch.links.includes(`${ctx.siteBase}segments/HMS%20Victory-all-98/`));
    assert.deepEqual((await observations(page)).searches.map((s) => s.type).sort(), ["general", "segment", "video"]);
    clean = batch;
  });
  await controlled(ctx, client, "standard order omits promotions without caching the fallback", async (page) => {
    if (!clean) throw new PendingCase("Missing healthy filtered case");
    await configure(page, {filtered: true, reject: [97]});
    checkFailure(await submit(page, client, exactTitle), [], false, true);
    checkFailure(await activate(page, client, "Space"), [], true, true);
    await configure(page, {reject: [], hold: [5]});
    const fallback = await update(page, client, async () => {
      await page.focus(bypass);
      await page.keyboard.press("Enter");
      assert.equal((await observations(page)).reads[`${exactTitle}:all:5`], 1);
      await page.keyboard.press("Space");
      await configure(page, {hold: []});
    });
    assert.match(fallback.status, /using standard order/i);
    assert.deepEqual(fallback.links, expected(ctx, 24, "all", exactTitle));
    await checkFocus(page, client, 1);
    await submit(page, client, query);
    assert.deepEqual(await submit(page, client, exactTitle), clean);
  });
  for (const [type, id] of [["video", 97], ["segment", 98]] as const) {
    for (const action of ["retry", "resubmit"] as const) {
      await controlled(ctx, client, `filtered ${type} failure and ${action}`, async (page) => {
        if (!clean) throw new PendingCase("Missing healthy filtered case");
        await configure(page, {filtered: true, reject: [id]});
        checkFailure(await submit(page, client, exactTitle), [], false, true);
        const fault = await observations(page);
        assert.deepEqual(fault.rejected, [`${exactTitle}:all:${id}`]);
        assert.deepEqual(fault.searches.map((s) => s.type).sort(), ["general", "segment", "video"]);
        await configure(page, {reject: []});
        if (action === "resubmit") await submit(page, client, query);
        const recovered = action === "retry"
          ? await activate(page, client, "Enter")
          : await submit(page, client, exactTitle);
        assert.deepEqual(recovered, clean);
        const counters = await observations(page);
        assert.equal(counters.reads[`${exactTitle}:all:${id}`], 2);
        const searches = counters.searches.filter((s) => s.query === exactTitle);
        assert.equal(searches.filter((s) => s.type === "general").length, action === "resubmit" ? 2 : 1);
        assert.equal(searches.filter((s) => s.type === type).length, 2);
      });
    }
  }
}

async function checkCards(ctx: InteractionContext, client: Client) {
  const clean = expected(ctx, 72);
  await controlled(ctx, client, "initial card failure at handle 5", async (page) => {
    await configure(page, {reject: [5]});
    checkFailure(await submit(page, client, query), []);
    const initial = await observations(page);
    assert.deepEqual(initial.rejected, [`${query}:all:5`]);
    assert.equal(Object.keys(initial.reads).length, 24);
    await configure(page, {reject: []});
    assert.deepEqual((await activate(page, client, "Enter")).links, clean.slice(0, 24));
    await checkFocus(page, client, 1);
    const {reads} = await observations(page);
    assert.equal(reads[`${query}:all:5`], 2);
    assert.equal(reads[`${query}:all:6`], 1);
  });

  for (const mode of client === "search" ? ["all"] : ["all", "explanations", "qa"]) {
    for (const reject of [[30], secondBatch]) {
      await controlled(ctx, client, `${mode}, retry ${reject.length} of 24 rejected handles`, async (page) => {
        if (mode !== "all") await page.click(`input[name="mode"][value="${mode}"] + span`);
        const links = expected(ctx, 72, mode);
        assert.deepEqual((await submit(page, client, query)).links, links.slice(0, 24));
        await configure(page, {reject});
        checkFailure(await activate(page, client, "Enter"), links.slice(0, 24));
        await checkFocus(page, client, "more");
        const fault = await observations(page);
        assert.equal(fault.searches[0]?.mode, mode);
        assert.deepEqual(fault.rejected.sort(), reject.map((n) => `${query}:${mode}:${n}`).sort());
        assert.equal(Object.keys(fault.reads).length, 48);
        await configure(page, {reject: []});
        assert.deepEqual((await activate(page, client, "Space")).links, links.slice(0, 48));
        await checkFocus(page, client, 25);
        const {reads} = await observations(page);
        for (const n of secondBatch) {
          assert.equal(reads[`${query}:${mode}:${n}`], reject.includes(n) ? 2 : 1);
        }
        assert.deepEqual((await activate(page, client, "Enter")).links, links);
      });
    }
  }

  await controlled(ctx, client, "repeat failure, explicit bypass and cumulative final omissions", async (page) => {
    await configure(page, {count: 50, reject: [30, 49, 50]});
    const first = await submit(page, client, query);
    checkFailure(await activate(page, client, "Enter"), first.links);
    checkFailure(await activate(page, client, "Space"), first.links, true);
    await checkFocus(page, client, "more");
    assert.match(await page.$eval(bypass, (button) => button.textContent), /continue without unavailable results/i);
    const continued = await activate(page, client, "Enter", bypass);
    assert.deepEqual(continued.links, clean.slice(0, 48).filter((_, index) => index !== 29));
    assert.match(continued.status, /\b1 unavailable/i);
    await checkFocus(page, client, 25);
    checkFailure(await activate(page, client, "Space"), continued.links);
    checkFailure(await activate(page, client, "Enter"), continued.links, true);
    const last = await activate(page, client, "Space", bypass);
    assert.deepEqual(last.links, continued.links);
    assert.match(last.status, /\b3 unavailable/i);
    assert.ok(!last.more && !last.retry && !last.bypass);
    await checkFocus(page, client, "end");
    assert.match(await page.$eval(end, (el) => el.textContent), /\b3 unavailable/i);
  });

  await controlled(ctx, client, "mixed duplicate and invalid metadata, short final batch", async (page) => {
    await configure(page, {count: 29, duplicate: [25], invalid: [26]});
    await submit(page, client, query);
    const last = await activate(page, client, "Space");
    assert.deepEqual(last.links, [...clean.slice(0, 24), ...clean.slice(26, 29)]);
    assert.match(last.status, /\b1 incomplete/i);
    assert.doesNotMatch(last.status, /unavailable/i);
    assert.ok(!last.more && !last.retry && !last.bypass);
    await checkFocus(page, client, 25);
  });

  await controlled(ctx, client, "failed duplicate refill and repeated Retry during loading", async (page) => {
    await configure(page, {duplicate: [25], reject: [49]});
    await submit(page, client, query);
    checkFailure(await activate(page, client, "Enter"), clean.slice(0, 24));
    await configure(page, {reject: [], hold: [49]});
    const resumed = await update(page, client, async () => {
      await page.keyboard.press("Space");
      await page.keyboard.press("Enter");
      assert.equal((await observations(page)).reads[`${query}:all:49`], 2);
      await configure(page, {hold: []});
    });
    assert.deepEqual(resumed.links, [...clean.slice(0, 24), ...clean.slice(25, 49)]);
    assert.equal((await observations(page)).reads[`${query}:all:48`], 1);
    await checkFocus(page, client, 25);
  });

  for (const issue of ["duplicate", "invalid"] as const) {
    await controlled(ctx, client, `terminal batch of ${issue} records`, async (page) => {
      await configure(page, {count: 26, [issue]: [25, 26]});
      await submit(page, client, query);
      const last = await activate(page, client, "Enter");
      assert.deepEqual(last.links, clean.slice(0, 24));
      assert.ok(!last.more && !last.retry && !last.bypass);
      await checkFocus(page, client, "end");
      if (issue === "invalid") assert.match(last.status, /\b2 incomplete/i);
      else assert.doesNotMatch(last.status, /unavailable|incomplete/i);
    });
  }

  await controlled(ctx, client, "bounded duplicate refill and progress through an empty batch", async (page) => {
    await configure(page, {count: 73, duplicate: Array.from({length: 48}, (_, index) => index + 25)});
    await submit(page, client, query);
    let batch = await activate(page, client, "Enter");
    assert.deepEqual(batch.links, clean.slice(0, 24));
    assert.ok(batch.more && !batch.retry);
    await checkFocus(page, client, "more");
    const {reads} = await observations(page);
    assert.ok(Object.keys(reads).length <= 72, "More than 48 handles read in one activation");
    for (let i = 0; i < 2 && batch.more; i++) batch = await activate(page, client, "Space");
    assert.deepEqual(batch.links, [...clean.slice(0, 24), ...expected(ctx, 73).slice(72)]);
    assert.ok(!batch.more);
    await checkFocus(page, client, 25);
  });
}

async function startDelayedExpansion(page: Page, client: Client) {
  await page.focus(controls[client].more);
  await page.keyboard.press("Enter");
  assert.equal((await observations(page)).reads[`${query}:all:25`], 1);
  await checkFocus(page, client, "more");
}

async function checkFocusAndHistory(ctx: InteractionContext, client: Client) {
  await controlled(ctx, client, "new query completes before a failed first batch settles", async (page) => {
    await configure(page, {hold: [5], reject: [5]});
    await startQuery(page, client, query);
    const blocked = await page.waitForFunction((id) => window.fixture.calls.reads[id] === 1,
      {timeout: 10_000}, `${query}:all:5`);
    await blocked.dispose();
    await configure(page, {count: 4, reject: []});
    const replacement = "second-probe";
    await startQuery(page, client, replacement);
    await waitForResults(page, client, 5_000);
    const next = await readBatch(page, client);
    assert.deepEqual(next.links, expected(ctx, 4, "all", replacement));
    assert.ok(!next.more && !next.bypass);
    assert.deepEqual((await observations(page)).rejected, []);
    await configure(page, {hold: []});
    assert.deepEqual((await observations(page)).rejected, [`${query}:all:5`]);
    assert.deepEqual(await readBatch(page, client), next);
    assert.equal(new URL(page.url()).searchParams.get("q"), replacement);
  });

  await controlled(ctx, client, "pointer expansion leaves focus on More", async (page) => {
    await submit(page, client, query);
    assert.deepEqual((await activate(page, client, "pointer")).links, expected(ctx, 48));
    // Inserted rows push More below the viewport. Requiring it to scroll back
    // into view here would skip the very results the reader just requested.
    assert.ok(await page.$eval(controls[client].more, (more) => more === document.activeElement));
  });
  await controlled(ctx, client, "busy reactivation ignored, Tab away and back cancels transfer", async (page) => {
    await configure(page, {hold: [25]});
    await submit(page, client, query);
    const batch = await update(page, client, async () => {
      await startDelayedExpansion(page, client);
      await page.keyboard.press("Enter");
      await page.keyboard.press("Space");
      await page.keyboard.down("Shift");
      await page.keyboard.press("Tab");
      await page.keyboard.up("Shift");
      assert.equal(await page.$eval(controls[client].more, (more) => more === document.activeElement), false);
      await page.keyboard.press("Tab");
      await checkFocus(page, client, "more");
      await configure(page, {hold: []});
    });
    assert.deepEqual(batch.links, expected(ctx, 48));
    assert.equal((await observations(page)).reads[`${query}:all:25`], 1);
    assert.ok(await page.$eval(controls[client].more, (more) => more === document.activeElement));
  });

  await controlled(ctx, client, "stale failure during typing, Back and clear", async (page) => {
    await configure(page, {hold: [25], reject: [25]});
    await submit(page, client, query);
    await startDelayedExpansion(page, client);
    await configure(page, {hold: [1, 25], reject: []});
    const replacement = `${query}x`;
    await page.focus(controls[client].input);
    await page.keyboard.press("End");
    await page.keyboard.type("x");
    await page.waitForFunction((id) => window.fixture.calls.reads[id] === 1, {timeout: 10_000}, `${replacement}:all:1`);
    await configure(page, {hold: [1]});
    assert.deepEqual((await observations(page)).rejected, [`${query}:all:25`]);
    assert.equal(await page.$eval(controls[client].results, (el) => el.getAttribute("aria-busy")), "true");
    const next = await update(page, client, () => configure(page, {hold: []}));
    assert.deepEqual(next.links, expected(ctx, 24, "all", replacement));
    assert.ok(!next.retry && !next.bypass);
    await checkFocus(page, client, "input");
    const back = await update(page, client, () => page.evaluate(() => history.back()));
    assert.equal(new URL(page.url()).searchParams.get("q"), query);
    assert.deepEqual(back.links, expected(ctx, 24));
    assert.ok(!back.retry && !back.bypass);
    await configure(page, {hold: [25]});
    await page.focus(controls[client].more);
    await page.keyboard.press("Enter");
    await page.focus(controls[client].input);
    await page.keyboard.press("Escape");
    await configure(page, {hold: []});
    const cleared = await readBatch(page, client);
    assert.ok(!cleared.more && !cleared.bypass && !cleared.links.length);
    assert.equal(new URL(page.url()).searchParams.get("q"), null);
    await checkFocus(page, client, "input");
  });

  if (client === "segments") {
    await controlled(ctx, client, "superseded expansion after switching to Q&A", async (page) => {
      await configure(page, {hold: [25]});
      await submit(page, client, query);
      await startDelayedExpansion(page, client);
      const qa = await update(page, client, () => page.click('input[name="mode"][value="qa"] + span'));
      assert.deepEqual(qa.links, expected(ctx, 24, "qa"));
      await configure(page, {hold: []});
      assert.deepEqual(await readBatch(page, client), qa);
      assert.equal(new URL(page.url()).searchParams.get("mode"), "qa");
      const back = await update(page, client, () => page.evaluate(() => history.back()));
      assert.deepEqual(back.links, expected(ctx, 24));
      assert.equal(new URL(page.url()).searchParams.get("mode"), null);
    });
  }
}

export async function checkSearchRecovery(ctx: InteractionContext): Promise<void> {
  for (const client of ["search", "segments"] as const) {
    await checkNetwork(ctx, client);
    let healthy = false;
    await controlled(ctx, client, "healthy 72-card reference", async (page) => {
      assert.deepEqual((await submit(page, client, query)).links, expected(ctx, 24));
      if (client === "segments") {
        assert.equal(await page.$eval("[data-time-notes-blank]", (grid) => grid.getClientRects().length), 0,
          "Blank finder suggestions must leave the layout once results are displayed");
      }
      assert.deepEqual((await activate(page, client, "Enter")).links, expected(ctx, 48));
      assert.deepEqual((await activate(page, client, "Space")).links, expected(ctx, 72));
      healthy = true;
    });
    if (!healthy) {
      await ctx.test(`${client} controlled failure and focus checks`, async () => {
        throw new PendingCase("Healthy 72-card reference unavailable");
      });
      continue;
    }
    if (client === "search") await checkRanking(ctx);
    await checkCards(ctx, client);
    await checkFocusAndHistory(ctx, client);
  }
}
