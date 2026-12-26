/// <reference lib="dom" />
/// <reference lib="dom.iterable" />

import assert from "node:assert/strict";
import type { Browser, HTTPRequest, Page } from "puppeteer-core";

export interface InteractionContext {
  origin: string;
  siteBase: string;
  siteDist: string;
  browser: Browser;
  test(name: string, run: () => Promise<void>): Promise<void>;
}

export class PendingCase extends Error {}

export async function runInteractions(
    environment: Omit<InteractionContext, "test">,
    suites: Array<(ctx: InteractionContext) => Promise<void>>,
): Promise<void> {
  const counts = { pass: 0, fail: 0, pending: 0 };
  const ctx: InteractionContext = {
    ...environment,
    async test(name, run) {
      try {
        await run();
        counts.pass++;
        console.log(`PASS ${name}`);
      } catch (error) {
        const outcome = error instanceof PendingCase ? "pending" : "fail";
        counts[outcome]++;
        console.error(`${outcome.toUpperCase()} ${name}`, error);
      }
    },
  };
  for (const suite of suites) {
    await suite(ctx);
  }
  const summary = `Interaction checks: ${counts.pass} passed, ${counts.fail} failed, ${counts.pending} pending.`;
  if (counts.fail || counts.pending || !counts.pass) {
    throw new Error(summary);
  }
  console.log(summary);
}

interface PageOptions {
  controlled?: boolean;
  intercept?: (request: HTTPRequest) => boolean | Promise<boolean>;
}

export async function withPage<T>(
    ctx: InteractionContext,
    run: (page: Page) => Promise<T>,
    options: PageOptions = {},
): Promise<T> {
  const context = await ctx.browser.createBrowserContext();
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(180_000);
    await page.setCacheEnabled(false);
    await page.evaluateOnNewDocument("globalThis.__name = (target, value) => target;");
    if (options.controlled) {
      await page.evaluateOnNewDocument(installPagefindFixture, ctx.siteBase);
    }
    await page.setRequestInterception(true);
    page.on("request", async (request) => {
      const url = new URL(request.url());
      if (url.origin !== ctx.origin && url.protocol !== "data:") {
        await request.abort();
      } else if (options.controlled && url.href === `${ctx.origin}${ctx.siteBase}pagefind/pagefind.js`) {
        await request.respond({
          status: 200,
          contentType: "text/javascript",
          body: "export const createInstance = window.fixture.createInstance; export const search = createInstance().search;",
        });
      } else if (!await options.intercept?.(request)) {
        await request.continue();
      }
    });
    return await run(page);
  } finally {
    await context.close();
  }
}

export type Client = "search" | "segments";

export interface Batch {
  status: string;
  links: string[];
  more: boolean;
  retry: boolean;
  bypass: boolean;
}

const controlPrefix = { search: "site-search", segments: "time-notes" };

export async function navigate(ctx: InteractionContext, page: Page, client: Client): Promise<void> {
  const url = `${ctx.origin}${ctx.siteBase}${client}/`;
  const response = await page.goto(url, { waitUntil: "domcontentloaded" });
  assert.ok(response?.ok(), `Failed to load ${url}`);
  assert.equal(page.url(), url);
  const moduleUrl = await page.$eval("[data-pagefind-url]", (node) => node.getAttribute("data-pagefind-url"));
  assert.equal(moduleUrl, `${ctx.siteBase}pagefind/pagefind.js`);
}

export async function startQuery(page: Page, client: Client, query: string): Promise<void> {
  await page.evaluate((prefix, query) => {
    const form = document.querySelector<HTMLFormElement>(`[data-${prefix}-form]`);
    const input = form?.querySelector<HTMLInputElement>("[data-site-search-input], [data-time-notes-query]");
    if (!form || !input) {
      throw new Error("The rendered search controls are incomplete.");
    }
    input.value = query;
    form.requestSubmit();
    if (document.querySelector(`[data-${prefix}-results]`)?.getAttribute("aria-busy") !== "true") {
      throw new Error(`Submitting ${JSON.stringify(query)} did not start a search.`);
    }
  }, controlPrefix[client], query);
}

export async function waitForResults(page: Page, client: Client, timeout: number): Promise<void> {
  const settled = await page.waitForFunction((prefix) =>
    document.querySelector(`[data-${prefix}-results]`)?.getAttribute("aria-busy") === "false",
    { polling: "mutation", timeout }, controlPrefix[client],
  );
  await settled.dispose();
}

export async function submit(page: Page, client: Client, query: string): Promise<Batch> {
  await startQuery(page, client, query);
  await waitForResults(page, client, page.getDefaultTimeout());
  return readBatch(page, client);
}

export async function readBatch(page: Page, client: Client): Promise<Batch> {
  return page.evaluate((prefix) => {
    const form = document.querySelector<HTMLFormElement>(`[data-${prefix}-form]`);
    const status = document.querySelector(`[data-${prefix}-status]`);
    const results = document.querySelector(`[data-${prefix}-results]`);
    const more = document.querySelector<HTMLButtonElement>(`[data-${prefix}-more]`);
    const bypass = document.querySelector<HTMLButtonElement>("[data-results-continue]");
    if (!form?.dataset.siteBase || !status || !results || !more || !bypass) {
      throw new Error("Incomplete search controls or base path.");
    }
    const base = new URL(form.dataset.siteBase, location.href);
    const links = [...results.querySelectorAll<HTMLAnchorElement>("article h2 a")].map((link) => {
      if (link.origin !== location.origin || !link.pathname.startsWith(base.pathname)) {
        throw new Error(`Unexpected result URL ${link.href}.`);
      }
      return link.pathname;
    });
    return {
      status: status.textContent?.trim() ?? "",
      links,
      more: !more.hidden,
      retry: !more.hidden && /retry/i.test(more.textContent ?? ""),
      bypass: !bypass.hidden,
    };
  }, controlPrefix[client]);
}

interface FixtureOptions {
  count: number;
  reject: number[];
  hold: number[];
  duplicate: number[];
  invalid: number[];
  filtered: boolean;
}

interface Observations {
  searches: Array<{ query: string; type: string; mode: string; instance: number }>;
  reads: Record<string, number>;
  rejected: string[];
}

declare global {
  interface Window {
    fixture: {
      options: FixtureOptions;
      calls: Observations;
      createInstance: () => unknown;
    };
  }
}

export async function configure(page: Page, update: Partial<FixtureOptions>): Promise<void> {
  await page.evaluate((update) => {
    Object.assign(window.fixture.options, update);
    window.dispatchEvent(new Event("fixture-change"));
  }, update);
}

export async function observations(page: Page): Promise<Observations> {
  return page.evaluate(() => window.fixture.calls);
}

// Runs in a fresh browser context. Only the Pagefind module is replaced. Both
// rendered clients, the production ranking code and the topic lookup stay live.
function installPagefindFixture(base: string): void {
  const options: FixtureOptions = { count: 96, reject: [], hold: [], duplicate: [], invalid: [], filtered: false };
  const calls: Observations = { searches: [], reads: {}, rejected: [] };
  let instanceCount = 0;
  interface Filters {
    type?: string;
    kindKey?: string | { any: string[] };
  }

  function createInstance() {
    const instance = ++instanceCount;
    return {
      async search(query: string, { filters = {} }: { filters?: Filters } = {}) {
        const type = filters.type ?? "general";
        const kinds = filters.kindKey;
        const mode = kinds === "qa" ? "qa" : typeof kinds === "object" &&
            kinds.any.includes("chapter") && kinds.any.includes("notable_point") ? "explanations" : "all";
        calls.searches.push({ query, type, mode, instance });
        const extra = options.filtered && type !== "general";
        const positions = extra ? [type === "video" ? 97 : 98] :
            Array.from({ length: options.count }, (_, index) => index + 1);
        const results = positions.map((n) => {
          const id = `${query}:${mode}:${n}`;
          return {
            id,
            async data() {
              calls.reads[id] = (calls.reads[id] ?? 0) + 1;
              const reject = options.reject.includes(n);
              while (options.hold.includes(n)) {
                await new Promise((resolve) => window.addEventListener("fixture-change", resolve, { once: true }));
              }
              if (reject) {
                calls.rejected.push(id);
                throw new Error(`Unavailable fragment ${id}`);
              }
              const position = options.duplicate.includes(n) ? 1 : n;
              const slug = `${encodeURIComponent(query)}-${mode}-${position}`;
              const video = type === "video";
              return {
                url: `${base}${video ? "videos" : "segments"}/${slug}/`,
                filters: { topic: extra ? [query] : [] },
                meta: {
                  type: video ? "video" : "segment",
                  title: `${extra ? query : "Trial"} ${n}`,
                  summary: `Trial result ${n}`,
                  kind: mode === "qa" ? "Q&A" : "Chapter",
                  timestamp: "0:10",
                  video: "Trial guide",
                  videoDateAt: options.invalid.includes(n) ? "" : "2025-01-01T00:00:00Z",
                  videoDateLabel: "1 January 2025",
                  videoGuideUrl: `${base}videos/${slug}/`,
                  watchUrl: "https://www.youtube.com/watch?v=01234567890&t=10s",
                },
              };
            },
          };
        });
        return { results };
      },
    };
  }
  window.fixture = { options, calls, createInstance };
}
