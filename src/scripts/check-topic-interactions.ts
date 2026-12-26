/// <reference lib="dom" />
/// <reference lib="dom.iterable" />

import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

import type { Page } from "puppeteer-core";

import { checkBeginnerGuide } from "./check-beginner-guide.js";
import { checkRenderedTopics } from "./check-rendered-topics.js";
import { type InteractionContext, withPage } from "./site-interaction-harness.js";

const royalNavy = "topics/royal-navy/";
const widths = [320, 390, 760, 761, 768, 1366];
const anchors = [
  { path: "topics/browse/all/", id: "topics-m", first: "#topics-m + ul a" },
  { path: "videos/bruships-270-naval-history-questions-answered-live/", id: "segments", first: "#segments ol a" },
  { path: royalNavy, id: "topic-time-notes", first: "[data-topic-time-notes] a", from: "segments" },
  { path: royalNavy, id: "topic-video-guides", first: "[data-topic-video-guides] a", from: "videos" },
  { path: "topics/naval-logistics/", id: "topic-time-notes", first: "[data-topic-time-notes] a" },
  { path: "topics/naval-logistics/", id: "topic-video-guides", first: "[data-topic-video-guides] a" },
];
type Anchor = typeof anchors[number];

async function follow(page: Page, selector: string, expected: string): Promise<void> {
  const href = await page.$eval(selector, (link) => (link as HTMLAnchorElement).href);
  assert.equal(href, expected, `Link ${selector} on ${page.url()}`);
  await Promise.all([page.waitForNavigation({ timeout: 15_000 }), page.click(selector)]);
  assert.equal(page.url(), expected);
}

async function checkTarget(page: Page, target: Anchor, url: string, stage: string): Promise<void> {
  const readBounds = () => page.evaluate(({ id, first }) => {
    const target = document.getElementById(id);
    const title = target?.matches("h2") ? target : target?.querySelector("h2");
    const link = document.querySelector<HTMLAnchorElement>(first);
    if (!title || !link || !link.href) throw new Error(`Missing heading or first link for #${id}`);
    const sticky = [...document.querySelectorAll(".site-header, .topic-letter-nav")]
        .filter((node) => ["sticky", "fixed"].includes(getComputedStyle(node).position))
        .map((node) => node.getBoundingClientRect().bottom);
    return {
      hash: location.hash,
      top: Math.max(0, ...sticky),
      heading: title.getBoundingClientRect().top,
      first: link.getBoundingClientRect().top,
      height: innerHeight,
    };
  }, target);
  // Scroll restoration may follow navigation. Poll from Node since disabled scripts stop animation callbacks.
  const deadline = Date.now() + 3000;
  while (true) {
    const bounds = await readBounds();
    if (page.url() === url && bounds.hash === "#" + target.id
        && [bounds.heading, bounds.first].every((y) => y >= bounds.top - 1 && y < bounds.height)) return;
    assert.ok(Date.now() < deadline, `${stage} ${url}: ${page.url()} ${JSON.stringify(bounds)}`);
    await delay(50);
  }
}

async function checkAnchor(page: Page, root: string, target: Anchor, enlarged: boolean): Promise<void> {
  const path = root + target.path;
  const url = path + "#" + target.id;
  await page.goto(url);
  if (enlarged) {
    assert.ok(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize) >= 20),
        "Expected enlarged browser text");
  }
  await checkTarget(page, target, url, "direct");
  await page.goto(path + "#content");
  await page.goBack();
  await checkTarget(page, target, url, "Back");
  if (target.from) {
    await page.goto(path + target.from + "/2/");
    await follow(page, ".archive-pagination a[rel=prev]", url);
  } else {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click(`a[href="#${target.id}"]`);
  }
  await checkTarget(page, target, url, "repeat jump");
}

async function checkWidth(page: Page): Promise<void> {
  const { documentWidth, viewport, clipped } = await page.evaluate(() => {
    const panels = [...document.querySelectorAll(".archive-page-picker[open] .archive-page-picker-panel")];
    return {
      documentWidth: document.documentElement.scrollWidth,
      viewport: innerWidth,
      clipped: panels.some((panel) => {
        const { left, right } = panel.getBoundingClientRect();
        return left < -1 || right > innerWidth + 1;
      }),
    };
  });
  assert.ok(documentWidth <= viewport && !clipped, `Overflow on ${page.url()} (${documentWidth} at ${viewport}px)`);
}

async function checkPickerWidths(page: Page, url: string): Promise<void> {
  await page.goto(url);
  const pickers = await page.$$(".archive-page-picker");
  assert.equal(pickers.length, 2, url);
  for (const width of [...widths, 1024]) {
    await page.setViewport({ width, height: 900 });
    await checkWidth(page);
    for (const picker of pickers) {
      const summary = await picker.$("summary");
      assert.ok(summary);
      await summary.click();
      assert.ok(await picker.evaluate((node) => node.hasAttribute("open")), `Closed picker at ${width}px`);
      await checkWidth(page);
      await summary.click();
      assert.ok(await picker.evaluate((node) => !node.hasAttribute("open")));
    }
  }
}

async function jump(page: Page, number: number, destination: string): Promise<void> {
  await page.click(".archive-page-picker summary");
  await page.type("[data-archive-page-jump] input[name=page]", String(number));
  await Promise.all([page.waitForNavigation({ timeout: 15_000 }), page.keyboard.press("Enter")]);
  assert.equal(page.url(), destination);
}

export async function checkTopicInteractions(ctx: InteractionContext): Promise<void> {
  const root = ctx.origin + ctx.siteBase;
  await checkRenderedTopics(ctx);
  await checkBeginnerGuide(ctx);
  await ctx.test("Royal Navy: landing size and layout", () => withPage(ctx, async (page) => {
    const bytes = (await stat(join(ctx.siteDist, royalNavy, "index.html"))).size;
    await page.setViewport({ width: 390, height: 900 });
    await page.goto(root + royalNavy);
    const elements = await page.evaluate(() => document.querySelectorAll("*").length);
    console.log(`Royal Navy: ${bytes} bytes, ${elements} elements at 390px.`);
    assert.ok(bytes <= 150_000, `${bytes} bytes exceeds 150,000`);
    assert.ok(elements <= 2_500, `${elements} elements exceeds 2,500`);
    for (const width of [...widths, 1024]) {
      await page.setViewport({ width, height: 900 });
      await checkWidth(page);
    }
  }));

  for (const target of anchors) {
    for (const scriptFree of [false, true]) {
      const mode = scriptFree ? "20px text, scripts disabled" : "normal";
      await withPage(ctx, async (page) => {
        if (scriptFree) {
          const session = await page.createCDPSession();
          await session.send("Page.setFontSizes", { fontSizes: { standard: 20 } });
          await page.setJavaScriptEnabled(false);
        }
        for (const width of widths) {
          await ctx.test(`${target.path}#${target.id}: direct, Back and repeat jump at ${width}px (${mode})`, async () => {
            await page.setViewport({ width, height: 900 });
            await checkAnchor(page, root, target, scriptFree);
          });
        }
      });
    }
  }

  const pickers = [
    { path: royalNavy + "segments/", first: royalNavy + "#topic-time-notes" },
    { path: royalNavy + "videos/", first: royalNavy + "#topic-video-guides" },
    { path: "topics/browse/", first: "topics/browse/" },
    { path: "videos/browse/", first: "videos/browse/" },
  ];
  for (const { path, first } of pickers) {
    const prefix = root + path;
    const second = prefix + "2/";
    await ctx.test(`${path} open and closed pickers`, () => withPage(ctx, (page) => checkPickerWidths(page, second)));
    await ctx.test(`${path} typed jumps to page 3 and page 1`, () => withPage(ctx, async (page) => {
      await page.goto(second);
      await jump(page, 3, prefix + "3/");
      await jump(page, 1, root + first);
    }));
    await ctx.test(`${path} ordinary links with scripts disabled`, () => withPage(ctx, async (page) => {
      await page.setJavaScriptEnabled(false);
      await page.goto(root + first);
      const next = path === first ? ".archive-pagination a[rel=next]" : `a[href="${ctx.siteBase}${path}2/"]`;
      await follow(page, next, second);
      await follow(page, ".archive-pagination a[rel=next]", prefix + "3/");
      await follow(page, ".archive-pagination a[rel=prev]", second);
      await page.click(".archive-page-picker summary");
      await follow(page, ".archive-page-links a", root + first);
    }));
  }
}
