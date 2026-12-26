import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join, sep } from "node:path";

import { DomUtils, parseDocument } from "htmlparser2";

import { britishEnglishLocale } from "../locale.js";
import {
  defaultSiteArchiveOutputDir,
  type SiteArchiveManifest,
  type SiteSegment,
  type SiteTopic,
  type SiteVideo,
} from "../site/archive-data.js";
import { topicIntroductions } from "../site/beginner-guide.js";
import { isPublicTopic } from "../site/public-topic.js";
import { readPagefindFragments } from "../site/rendered-video-date-validation.js";
import { parseSitemapXmlFile } from "../site/seo-validation.js";
import type { InteractionContext } from "./site-interaction-harness.js";

const siteOrigin = "https://r-jack-ray.github.io";
const pageSize = 96;
const selectedSubjects = new Set(topicIntroductions.map((item) => item.topicSlug));
const lists = { segments: "topic-time-notes", videos: "topic-video-guides" } as const;

interface Row {
  slug: string;
  videoId: string;
  date: string;
  seconds: number;
}

interface Topic {
  segments: Row[];
  videos: Row[];
}

export async function readArchive<T>(path: string): Promise<T> {
  return JSON.parse(await readFile(join(defaultSiteArchiveOutputDir, path), "utf8")) as T;
}

// Build associations from the manifest files. Do not use the site's sorting, routing or slicing code.
async function expectedTopics(): Promise<Map<string, Topic>> {
  const { files } = await readArchive<SiteArchiveManifest>("index.json");
  const subjects = (await readArchive<SiteTopic[]>(files.topics.path)).filter(isPublicTopic);
  const topics = new Map<string, Topic>(subjects.map(({ slug }) => [slug, { segments: [], videos: [] }]));
  const videos = new Map((await readArchive<SiteVideo[]>(files.videos.path)).map((video) => [
    video.videoId, { video, timestamp: Date.parse(video.videoDateAt), slugs: new Set(video.topics.map(({ slug }) => slug)) },
  ]));

  for (const file of files.segmentBuckets) {
    for (const segment of await readArchive<SiteSegment[]>(file.path)) {
      const parent = videos.get(segment.videoId);
      assert.ok(parent, `No parent video for ${segment.slug}`);
      const row = {
        slug: segment.slug, videoId: segment.videoId, date: parent.video.videoDateAt, seconds: segment.startSeconds,
      };
      for (const { slug } of segment.topics) {
        const subject = topics.get(slug);
        assert.ok(subject, `No public topic for ${slug}`);
        subject.segments.push(row);
        parent.slugs.add(slug);
      }
    }
  }
  for (const { video, slugs } of videos.values()) {
    const row = { slug: video.slug, videoId: video.videoId, date: video.videoDateAt, seconds: 0 };
    for (const slug of slugs) {
      const subject = topics.get(slug);
      assert.ok(subject, `No public topic for ${slug}`);
      subject.videos.push(row);
    }
  }
  const { compare } = new Intl.Collator(britishEnglishLocale);
  const order = (a: Row, b: Row) => videos.get(b.videoId)!.timestamp - videos.get(a.videoId)!.timestamp
      || compare(a.videoId, b.videoId)
      || a.seconds - b.seconds || compare(a.slug, b.slug);
  for (const { slug, segmentCount, videoCount } of subjects) {
    const topic = topics.get(slug)!;
    assert.equal(topic.segments.length, segmentCount, `Time notes counted for ${slug}`);
    assert.equal(topic.videos.length, videoCount, `Video guides counted for ${slug}`);
    topic.segments.sort(order);
    topic.videos.sort(order);
  }
  return topics;
}

function expectedRoutes(topics: Map<string, Topic>): Set<string> {
  const routes = new Set<string>();
  for (const [slug, topic] of topics) {
    const landing = `topics/${slug}/`;
    routes.add(landing);
    for (const list of ["segments", "videos"] as const) {
      for (let page = 2; page <= Math.ceil(topic[list].length / pageSize); page++) {
        routes.add(`${landing}${list}/${page}/`);
      }
    }
  }
  return routes;
}

function checkCoverage(label: string, expected: Set<string>, actual: Iterable<string>): void {
  const missing = new Set(expected);
  for (const route of actual) {
    assert.ok(missing.delete(route), `${label} has an unexpected or duplicate route ${route}`);
  }
  assert.equal(missing.size, 0, `${label} is missing ${missing.size} routes starting with ${missing.values().next().value}`);
}

function checkPage(html: string, route: string, topic: Topic, base: string): void {
  const [, slug, section, number] = route.split("/");
  const landing = `${base}topics/${slug}/`;
  const page = section ? Number(number) : 1;
  const elements = DomUtils.findAll(() => true, parseDocument(html));
  const links = elements.filter((e) => e.name === "a");
  const canonical = elements.filter((e) => e.attribs.rel === "canonical").map((e) => e.attribs.href);
  assert.deepEqual(canonical, [siteOrigin + base + route], `Canonical URL for ${route}`);
  const ids = elements.flatMap((e) => e.attribs.id ? [e.attribs.id] : []);
  assert.equal(new Set(ids).size, ids.length, `Duplicate ID in ${route}`);
  assert.equal(elements.some((e) => "data-pagefind-body" in e.attribs), !section, `Pagefind body for ${route}`);
  assert.equal(elements.filter((e) => "data-start-here" in e.attribs).length,
      slug && selectedSubjects.has(slug) && !section ? 1 : 0, `Introductory note for ${route}`);

  for (const list of ["segments", "videos"] as const) {
    const heading = lists[list];
    const marked = elements.filter((e) => `data-${heading}` in e.attribs);
    const expected = topic[list].slice((page - 1) * pageSize, page * pageSize);
    const label = `${route} ${list}`;
    if (section && section !== list) {
      assert.equal(marked.length, 0, `Unrelated list on ${route}`);
      continue;
    }
    if (!section) {
      const title = elements.find((e) => e.name === "h2" && e.attribs.id === heading);
      assert.ok(title, `Missing #${heading} on ${route}`);
      const total = topic[list].length.toLocaleString(britishEnglishLocale);
      assert.ok(DomUtils.textContent(title).includes(`(${total})`), `Expected total ${total} for ${label}`);
      const next = links.filter((e) => e.attribs.href === `${landing}${list}/2/`);
      const overflow = topic[list].length > pageSize;
      assert.equal(next.length, overflow ? 2 : 0, `Top and bottom continuation links for ${label}`);
      if (overflow) {
        const position = elements.indexOf(marked[0]!);
        assert.ok(elements.indexOf(next[0]!) < position && elements.indexOf(next[1]!) > position, label);
        if (list === "segments") {
          assert.ok(elements.slice(0, position).some((e) => e.attribs.href === "#topic-video-guides"),
              `Missing guide jump before ${label}`);
        }
      }
      if (!expected.length) {
        assert.equal(marked.length, 0, label);
        assert.ok(html.includes("No time notes for this topic yet."), `Missing empty state for ${label}`);
        continue;
      }
    } else {
      assert.ok(expected.length, `Unexpected empty continuation ${label}`);
      const first = landing + "#" + heading;
      const previous = page === 2 ? first : `${landing}${list}/${page - 1}/`;
      const last = Math.ceil(topic[list].length / pageSize);
      const next = `${landing}${list}/${page + 1}/`;
      assert.deepEqual(links.filter((e) => e.attribs.rel === "prev").map((e) => e.attribs.href),
          [previous, previous], `Previous for ${label}`);
      assert.deepEqual(links.filter((e) => e.attribs.rel === "next").map((e) => e.attribs.href),
          page < last ? [next, next] : [], `Next for ${label}`);
      const forms = elements.filter((e) => "data-archive-page-jump" in e.attribs);
      assert.deepEqual(forms.map((e) => e.attribs.action), [first, first], `Form action for ${label}`);
      const returns = links.filter((e) => DomUtils.textContent(e).trim() === "1");
      assert.deepEqual(returns.map((e) => e.attribs.href), [first, first], `Page 1 links for ${label}`);
    }

    assert.equal(marked.length, 1, `Expected one marked list for ${label}`);
    const rows = DomUtils.getElementsByTagName("li", marked[0]!.children);
    assert.equal(rows.length, expected.length, `Row count for ${label}`);
    for (const [index, row] of rows.entries()) {
      const item = expected[index]!;
      const urls = DomUtils.getElementsByTagName("a", row.children);
      const dates = DomUtils.getElementsByTagName("time", row.children);
      const at = `${label} row ${index + 1}`;
      assert.equal(urls.length, 1, at);
      assert.equal(urls[0]?.attribs.href, `${base}${list}/${item.slug}/`, at);
      assert.equal(dates.length, 1, at);
      assert.equal(dates[0]?.attribs.datetime, item.date, at);
    }
  }
}

export async function checkRenderedTopics(ctx: InteractionContext): Promise<void> {
  const { siteDist, siteBase } = ctx;
  const topics = await expectedTopics();
  const routes = expectedRoutes(topics);
  const subjectRoute = /^topics\/(?!browse\/).+\/$/u;
  await ctx.test("Topics: complete detail route set", async () => {
    const paths = await readdir(join(siteDist, "topics"), { recursive: true });
    const pages = paths.map((file) => file.split(sep).join("/"))
        .filter((path) => path.endsWith(".html") && path !== "index.html" && !path.startsWith("browse/"));
    checkCoverage("Rendered topics", routes, pages.map((file) => "topics/" + file.replace(/index\.html$/u, "")));
    const paged = [...topics.values()].filter((topic) => Math.max(topic.segments.length, topic.videos.length) > pageSize);
    console.log(`${topics.size} topic landings, ${routes.size - topics.size} additional routes across ${paged.length} topics.`);
  });
  await ctx.test("Topics: ordered links and parent dates per slice, totals, controls and canonicals", async () => {
    const pending = routes.values();
    await Promise.all(Array.from({ length: 8 }, async () => {
      for (const route of pending) {
        const html = await readFile(join(siteDist, route, "index.html"), "utf8");
        checkPage(html, route, topics.get(route.split("/")[1]!)!, siteBase);
      }
    }));
  });
  await ctx.test("Topics: sitemap coverage", async () => {
    const index = await parseSitemapXmlFile(join(siteDist, "sitemap-index.xml"));
    const actual: string[] = [];
    for (const location of index.locations) {
      const file = new URL(location).pathname.slice(siteBase.length);
      if (!/^sitemap-\d+\.xml$/u.test(file)) continue;
      const map = await parseSitemapXmlFile(join(siteDist, file));
      for (const url of map.locations) {
        const route = url.slice((siteOrigin + siteBase).length);
        if (url.startsWith(siteOrigin + siteBase) && subjectRoute.test(route)) actual.push(route);
      }
    }
    checkCoverage("Topic sitemap", routes, actual);
  });
  await ctx.test("Topics: one Pagefind fragment per subject and none for continuation pages", async () => {
    const fragments = await readPagefindFragments(join(siteDist, "pagefind"));
    const urls = fragments.map(({ url }) => url.slice(1)).filter((route) => subjectRoute.test(route));
    checkCoverage("Topic index", new Set([...topics.keys()].map((slug) => `topics/${slug}/`)), urls);
    for (const { topicSlug, question, preview } of topicIntroductions) {
      const fragment = fragments.find(({ url }) => url === `/topics/${topicSlug}/`);
      assert.ok(fragment && !fragment.content.includes(question) && !fragment.content.includes(preview), topicSlug);
    }
    // Some descriptions also occur verbatim in the original notes. Check the heading
    // across the archive and test the distinct copy from the Burke pilot separately.
    const leak = fragments.find(({ url, content }) => url.startsWith("/segments/") && content.includes("Terms used here"));
    assert.equal(leak?.url, undefined, "Indexed terms disclosure");
    const burke = fragments.find(({ url }) => url === "/segments/burke-mission-pool-and-distinct-ship-roles/");
    assert.ok(burke);
    const { files } = await readArchive<SiteArchiveManifest>("index.json");
    const subjects = await readArchive<SiteTopic[]>(files.topics.path);
    for (const slug of ["fleet-composition", "large-surface-combatants", "naval-force-structure"]) {
      const topic = subjects.find((item) => item.slug === slug);
      assert.ok(topic?.summary && burke.content.includes(topic.title), slug);
      assert.ok(!burke.content.includes(topic.summary), slug);
    }
  });
}
