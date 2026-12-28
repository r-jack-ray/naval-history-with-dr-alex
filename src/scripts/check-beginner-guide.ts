/// <reference lib="dom" />
/// <reference lib="dom.iterable" />

import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { DomUtils, parseDocument } from "htmlparser2";
import type { Page } from "puppeteer-core";

import { britishEnglishLocale } from "../locale.js";
import { siteArchiveSegmentBucketId, type SiteArchiveManifest, type SiteSegment, type SiteTopic } from "../site/archive-data.js";
import { topicIntroductions } from "../site/beginner-guide.js";
import { readArchive } from "./check-rendered-topics.js";
import { type InteractionContext, navigate, submit, withPage } from "./site-interaction-harness.js";

const intro = "[data-start-here]";
const terms = "[data-terms-here]";
const summary = `${terms} summary`;
const termTitleOrder = new Intl.Collator(britishEnglishLocale, { numeric: true, sensitivity: "base" });

async function checkFocus(page: Page, selector: string): Promise<void> {
  const visible = await page.$eval(selector, (node) => {
    const rect = node.getBoundingClientRect();
    const header = document.querySelector(".site-header")!;
    const top = getComputedStyle(header).position === "sticky" ? header.getBoundingClientRect().bottom : 0;
    return node.matches(":focus-visible") && rect.top >= top - 1 && rect.bottom <= innerHeight + 1;
  });
  assert.ok(visible, `Expected visible keyboard focus on ${selector} at ${page.url()}`);
}

async function checkDisclosure(page: Page, hrefs: string[]): Promise<void> {
  await page.focus(".action-row a:last-child");
  await page.keyboard.press("Tab");
  await checkFocus(page, summary);
  assert.equal(await page.$(`${terms}[open]`), null);
  const y = await page.evaluate(() => scrollY);
  await page.keyboard.press("Enter");
  assert.ok(await page.$(`${terms}[open]`));
  assert.equal(await page.evaluate(() => scrollY), y);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  for (const href of hrefs) {
    await page.keyboard.press("Tab");
    await checkFocus(page, `${terms} dt a[href="${href}"]`);
  }
  await page.keyboard.down("Shift");
  for (const _ of hrefs) await page.keyboard.press("Tab");
  await page.keyboard.up("Shift");
  await checkFocus(page, summary);
  const before = await page.evaluate(() => scrollY);
  await page.keyboard.press("Space");
  await checkFocus(page, summary);
  assert.equal(await page.$(`${terms}[open]`), null);
  assert.equal(await page.evaluate(() => scrollY), before);
}

async function checkAllTerms(ctx: InteractionContext, files: SiteArchiveManifest["files"], topics: SiteTopic[]) {
  const bySlug = new Map(topics.map((topic) => [topic.slug, topic]));
  let total = 0;
  let eligible = 0;
  let entries = 0;
  let longest = { slug: "", hrefs: [] as string[] };
  for (const bucket of files.segmentBuckets) {
    const notes = await readArchive<SiteSegment[]>(bucket.path);
    const pending = notes.values();
    await Promise.all(Array.from({ length: 8 }, async () => {
      for (const note of pending) {
        const expected = note.topics.map(({ slug }) => {
          const topic = bySlug.get(slug);
          assert.ok(topic, slug);
          return topic;
        }).filter((topic) => topic.summary?.trim())
          .sort((left, right) => termTitleOrder.compare(left.title, right.title));
        const hrefs = expected.map((topic) => `${ctx.siteBase}topics/${topic.slug}/`);
        const html = await readFile(join(ctx.siteDist, "segments", note.slug, "index.html"), "utf8");
        const blocks = DomUtils.findAll((node) => "data-terms-here" in node.attribs, parseDocument(html));
        total++;
        assert.equal(blocks.length, expected.length ? 1 : 0, note.slug);
        const block = blocks[0];
        if (!block) continue;
        eligible++;
        entries += expected.length;
        if (hrefs.length > longest.hrefs.length) longest = { slug: note.slug, hrefs };
        assert.equal(block.name, "details", note.slug);
        assert.ok("data-pagefind-ignore" in block.attribs && !("open" in block.attribs), note.slug);
        const links = DomUtils.getElementsByTagName("a", block.children);
        const descriptions = DomUtils.getElementsByTagName("dd", block.children);
        assert.deepEqual(links.map((link) => link.attribs.href), hrefs, note.slug);
        assert.deepEqual(links.map((link) => DomUtils.textContent(link)), expected.map((topic) => topic.title), note.slug);
        assert.deepEqual(descriptions.map((dd) => DomUtils.textContent(dd)), expected.map((topic) => topic.summary), note.slug);
      }
    }));
  }
  console.log(`Definitions: ${entries} entries on ${eligible}/${total} notes, longest ${longest.hrefs.length} on ${longest.slug}.`);
  return longest;
}

export async function checkBeginnerGuide(ctx: InteractionContext): Promise<void> {
  const { siteBase, origin, siteDist } = ctx;
  const root = origin + siteBase;
  const { files } = await readArchive<SiteArchiveManifest>("index.json");
  const topics = await readArchive<SiteTopic[]>(files.topics.path);
  async function selectedNote(selection: { segmentSlug: string; videoId: string }) {
    const bucket = files.segmentBuckets.find((file) => file.id === siteArchiveSegmentBucketId(selection.videoId));
    assert.ok(bucket);
    const notes = await readArchive<SiteSegment[]>(bucket.path);
    const note = notes.find((entry) => entry.slug === selection.segmentSlug);
    assert.ok(note && note.videoId === selection.videoId, selection.segmentSlug);
    return note;
  }
  const host = await selectedNote({ segmentSlug: "burke-mission-pool-and-distinct-ship-roles", videoId: "_2MRFYD-4yc" });
  const definitions = host.topics.map(({ slug }) => {
    const topic = topics.find((entry) => entry.slug === slug);
    assert.ok(topic?.summary, slug);
    return { href: `${siteBase}topics/${slug}/`, title: topic.title, description: topic.summary };
  }).sort((left, right) => termTitleOrder.compare(left.title, right.title));
  for (const required of ["fleet-composition", "large-surface-combatants", "naval-force-structure"]) {
    assert.ok(host.topics.some(({ slug }) => slug === required), required);
  }
  const subjectUrl = root + "topics/naval-logistics/";
  const noteUrl = root + `segments/${host.slug}/`;

  await ctx.test("Beginner guide: every introduction links to the chosen note and timestamp", () => withPage(ctx, async (page) => {
    assert.ok(topicIntroductions.some((item) => item.topicSlug === "naval-logistics"));
    for (const item of topicIntroductions) {
      const example = await selectedNote(item);
      assert.ok(example.topics.some(({ slug }) => slug === item.topicSlug), item.topicSlug);
      assert.ok((await page.goto(root + `topics/${item.topicSlug}/`))?.ok());
      assert.equal((await page.$$(intro)).length, 1);
      assert.equal(await page.$(terms), null);
      assert.equal(await page.$eval(`${intro} .label`, (el) => el.textContent), "Start here");
      assert.ok(await page.$(`main > ${intro}[data-pagefind-ignore] + .content-grid`));
      assert.equal(await page.$eval(`${intro} h2`, (el) => el.textContent), item.question);
      assert.equal(await page.$eval(`${intro} p`, (el) => el.textContent), item.preview);
      assert.deepEqual(await page.$$eval(`${intro} a`, (links) => links.map((a) => [a.textContent, a.getAttribute("href")])), [
        [example.title, `${siteBase}segments/${example.slug}/`], [`Watch at ${example.start}`, example.youtubeUrl],
      ]);
    }
    for (const url of [subjectUrl + "segments/2/", subjectUrl + "videos/2/"]) {
      assert.ok((await page.goto(url))?.ok(), url);
      assert.equal(await page.$(`${intro}, ${terms}`), null, url);
    }
  }));

  await ctx.test("Beginner guide: original note, watch link and linked definitions", () => withPage(ctx, async (page) => {
    await page.goto(noteUrl);
    assert.equal((await page.$$(terms)).length, 1);
    assert.equal(await page.$(intro), null);
    assert.equal(await page.$eval(summary, (el) => el.textContent), "Terms used here");
    assert.equal(await page.$eval(".action-row .primary-link", (el) => el.getAttribute("href")), host.youtubeUrl);
    assert.equal(await page.$eval("article p:last-of-type", (el) => el.textContent), host.body);
    assert.deepEqual(await page.$$eval(".topic-row a", (links) => links.map((a) => a.getAttribute("href"))),
        host.topics.map((topic) => `${siteBase}topics/${topic.slug}/`));
    assert.deepEqual(await page.$$eval(`${terms}[data-pagefind-ignore] dl > div`, (rows) => rows.map((row) => ({
      href: row.querySelector("a")?.getAttribute("href"),
      title: row.querySelector("dt")?.textContent,
      description: row.querySelector("dd")?.textContent,
    }))), definitions);
  }));

  await ctx.test("Beginner guide: definitions on topic pages, directory and Search cards", () => withPage(ctx, async (page) => {
    const directory = join(siteDist, "topics/browse");
    const pages = (await readdir(directory)).filter((path) => /^\d+$/u.test(path));
    const remaining = new Set(definitions);
    for (const path of ["", ...pages]) {
      const html = await readFile(join(directory, path, "index.html"), "utf8");
      for (const term of remaining) {
        if (!html.includes(`href="${term.href}"`)) continue;
        await page.goto(root + "topics/browse/" + (path ? path + "/" : ""));
        assert.equal(await page.$eval(`.topic-card:has(h2 a[href="${term.href}"]) p`, (el) => el.textContent), term.description);
        remaining.delete(term);
      }
      if (!remaining.size) break;
    }
    assert.equal(remaining.size, 0, "Missing topic in paginated directory");
    for (const term of definitions) {
      await page.goto(origin + term.href);
      assert.equal(await page.$eval(".section-heading .lede", (el) => el.textContent), term.description);
    }
    await navigate(ctx, page, "search");
    for (const term of definitions) {
      await submit(page, "search", term.title);
      const card = `.search-result-card:has(h2 a[href="${term.href}"]) p`;
      assert.equal(await page.$eval(card, (el) => el.textContent), term.description);
    }
  }));

  await ctx.test("Beginner guide: every rendered definition and the longest list at phone width", async () => {
    const longest = await checkAllTerms(ctx, files, topics);
    assert.ok(longest.slug);
    await withPage(ctx, async (page) => {
      await page.setViewport({ width: 320, height: 900 });
      await page.setJavaScriptEnabled(false);
      await page.goto(root + `segments/${longest.slug}/`);
      await checkDisclosure(page, longest.hrefs);
    });
  });

  for (const width of [320, 390, 1366]) {
    for (const scriptFree of [false, true]) {
      const mode = scriptFree ? "20px text, scripts disabled" : "normal";
      await ctx.test(`Beginner guide: keyboard and layout at ${width}px (${mode})`, () => withPage(ctx, async (page) => {
        await page.setViewport({ width, height: 900 });
        if (scriptFree) {
          const session = await page.createCDPSession();
          await session.send("Page.setFontSizes", { fontSizes: { standard: 20 } });
          await page.setJavaScriptEnabled(false);
        }
        await page.goto(subjectUrl);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await page.focus('a[href="#topic-video-guides"]');
        for (const selector of [`${intro} div a`, `${intro} .primary-link`]) {
          await page.keyboard.press("Tab");
          await checkFocus(page, selector);
        }
        await page.goto(noteUrl);
        await checkDisclosure(page, definitions.map((term) => term.href));
      }));
    }
  }
}
