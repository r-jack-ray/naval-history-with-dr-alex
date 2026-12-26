import assert from "node:assert/strict";
import type { Page } from "puppeteer-core";

import {
  configure, navigate, observations, PendingCase, submit, withPage, type InteractionContext,
} from "./site-interaction-harness.js";

const title = "HMS Victory";
const forms = [title, `"${title}"`, `＂${title}＂`];

async function firstBatch(page: Page, query: string) {
  const batch = await submit(page, "search", query);
  assert.equal(batch.links.length, 24, `${query}: ${batch.status}`);
  const total = /^Showing 24 of ([\d,]+) matches/u.exec(batch.status)?.[1];
  assert.ok(total, batch.status);
  return { total: Number(total.replaceAll(",", "")), links: batch.links };
}

async function checkQuotedRankings(ctx: InteractionContext): Promise<void> {
  const clean = new Map<string, Awaited<ReturnType<typeof firstBatch>>>();
  for (const query of forms) {
    await ctx.test(`Search installed clean ${query}`, async () => {
      await withPage(ctx, async (page) => {
        await navigate(ctx, page, "search");
        const batch = await firstBatch(page, query);
        console.log(`  ${query}: ${batch.total} matches`);
        clean.set(query, batch);
      });
    });
  }
  for (const a of forms) {
    for (const b of forms) {
      if (a === b) continue;
      await ctx.test(`Search installed ${a} / ${b} / ${a}`, async () => {
        if (!clean.has(a) || !clean.has(b)) throw new PendingCase("Missing clean result.");
        await withPage(ctx, async (page) => {
          await navigate(ctx, page, "search");
          for (const query of [a, b, a]) {
            assert.deepEqual(await firstBatch(page, query), clean.get(query));
          }
        });
      });
    }
  }
}

async function expectCalls(page: Page, query: string, general: number, filteredPairs: number): Promise<void> {
  const { searches } = await observations(page);
  const calls = searches.filter((item) => item.query === query);
  const byType = (type: string) => calls.filter((item) => item.type === type);
  assert.equal(byType("general").length, general, `General searches for ${query}`);
  for (const type of ["video", "segment"]) {
    assert.equal(byType(type).length, filteredPairs, `${type} searches for ${query}`);
    if (filteredPairs) {
      assert.notEqual(byType(type)[0]?.instance, byType("general")[0]?.instance);
    }
  }
}

async function fillers(page: Page, start: number, end: number): Promise<void> {
  for (let i = start; i <= end; i++) {
    await firstBatch(page, `zzfixture${i}`);
  }
}

async function checkCacheLimits(ctx: InteractionContext): Promise<void> {
  const controlled = (name: string, run: (page: Page) => Promise<void>) =>
    ctx.test(`Search controlled ${name}`, () => withPage(ctx, async (page) => {
      await navigate(ctx, page, "search");
      await configure(page, { filtered: true });
      await run(page);
    }, { controlled: true }));

  await controlled("five complete searches, recency and promotion reuse", async (page) => {
    const clean = await firstBatch(page, title);
    await expectCalls(page, title, 1, 1);
    await fillers(page, 1, 4);
    assert.deepEqual(await firstBatch(page, `  ${title}  `), clean);
    await fillers(page, 5, 5);
    assert.deepEqual(await firstBatch(page, title), clean);
    await expectCalls(page, title, 1, 1);
    await firstBatch(page, "zzfixture1");
    await expectCalls(page, "zzfixture1", 2, 0);
    await fillers(page, 6, 10);
    assert.deepEqual(await firstBatch(page, title), clean);
    await expectCalls(page, title, 2, 1);
  });

  await controlled("5,000 handle admission boundary", async (page) => {
    for (const count of [5000, 5001]) {
      await configure(page, { count });
      const query = `zzboundary${count}`;
      const clean = await firstBatch(page, query);
      assert.equal(clean.total, count);
      assert.deepEqual(await firstBatch(page, query), clean);
      await expectCalls(page, query, count === 5000 ? 1 : 2, 0);
    }
  });

  await controlled("32 literal promotion keys, recency and eviction", async (page) => {
    const quoted = `"${title}"`;
    const clean = await firstBatch(page, title);
    const cleanQuoted = await firstBatch(page, quoted);
    await expectCalls(page, quoted, 1, 1);
    await fillers(page, 1, 30);
    // A full cache miss refreshes the oldest promotion. The next insertion
    // must evict the quoted form only, despite identical topic lookup keys.
    assert.deepEqual(await firstBatch(page, title), clean);
    await expectCalls(page, title, 2, 1);
    await fillers(page, 31, 31);
    assert.deepEqual(await firstBatch(page, quoted), cleanQuoted);
    await expectCalls(page, quoted, 2, 2);
    await fillers(page, 32, 35);
    assert.deepEqual(await firstBatch(page, title), clean);
    await expectCalls(page, title, 3, 1);
  });
}

async function observeTimings(ctx: InteractionContext): Promise<void> {
  const fresh: number[] = [];
  const warm: number[] = [];
  for (let trial = 0; trial < 3; trial++) {
    for (const filtered of trial % 2 ? [true, false] : [false, true]) {
      await withPage(ctx, async (page) => {
        await navigate(ctx, page, "search");
        if (filtered) {
          // Search only filters by type. A successful filter chunk response
          // before Royal Navy proves the installed filtered branch ran.
          let loaded = false;
          page.on("response", (response) => {
            if (response.ok() && response.url().endsWith(".pf_filter")) loaded = true;
          });
          for (const query of [title, "HMS Victorious", "Anti-Submarine Warfare"]) {
            await firstBatch(page, query);
            if (loaded) {
              console.log(`  Verified type filter for ${query}`);
              break;
            }
          }
          if (!loaded) throw new PendingCase("No installed type filter was exercised.");
        }
        const start = performance.now();
        await firstBatch(page, "Royal Navy");
        (filtered ? warm : fresh).push(Math.round(performance.now() - start));
      });
    }
  }
  for (const [label, times] of [["fresh", fresh], ["after filtering", warm]] as const) {
    times.sort((a, b) => a - b);
    console.log(`  Royal Navy ${label}: median ${times[1]} ms, range ${times[0]} to ${times[2]} ms`);
  }
}

export async function checkSearchCache(ctx: InteractionContext): Promise<void> {
  await checkQuotedRankings(ctx);
  await checkCacheLimits(ctx);
  await ctx.test("Search installed type-filtered lookup before Royal Navy (timings informational)", async () => {
    await observeTimings(ctx);
  });
}
