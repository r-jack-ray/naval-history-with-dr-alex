import assert from "node:assert/strict";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { defaultSortVideoSegmentTopicsWorkerCount, parseSortVideoSegmentTopicsArgs, runSortVideoSegmentTopics, } from "./sort-video-segment-topics.js";

test("parses a bounded worker count and optional shard directory", () => {
  assert.deepEqual(parseSortVideoSegmentTopicsArgs(["fixtures", "--workers", "1"]), {
    help: false,
    inputDirectory: "fixtures",
    workers: 1,
  });
  assert.equal(defaultSortVideoSegmentTopicsWorkerCount() >= 1, true);
  assert.equal(defaultSortVideoSegmentTopicsWorkerCount() <= 8, true);
  assert.throws(
      () => parseSortVideoSegmentTopicsArgs(["--workers", "0"]),
      /--workers must be an integer/u,
  );
  assert.throws(
      () => parseSortVideoSegmentTopicsArgs(["--workers", "1", "--workers", "1"]),
      /only once/u,
  );
});

test("sorts shard fields and topic arrays without rewriting the shared topic store", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "sort-video-segment-topics-"));
  try {
    const shardsPath = path.join(root, "shards");
    const unsortedPath = path.join(shardsPath, "unsorted.json");
    const unorderedFieldsPath = path.join(shardsPath, "unordered-fields.json");
    const sortedPath = path.join(shardsPath, "sorted.json");
    const topicsPath = path.join(shardsPath, "topics.json");
    await mkdir(shardsPath);

    const unsortedText = shardText("unsorted-video", ["series-54", "series-9"], [
      segment("first", "0:00", ["series-100", "series-54", "series-9"]),
      segment("second", "1:00", ["destroyers"]),
    ]);
    const sortedText = shardText("sorted-video", ["cruisers", "royal-navy"], [
      segment("third", "0:00", ["cruisers", "royal-navy"]),
    ]);
    const unorderedFieldsText = `${JSON.stringify({
      segments: [{
        summary: "Summary for fourth.",
        kind: "chapter",
        evidence: [{note: "Evidence for fourth.", start: "0:00"}],
        sourcePath: "src/transcripts/txt/fixture.txt",
        body: "Body for fourth.",
        topics: ["cruisers", "royal-navy"],
        start: "0:00",
        title: "Title for fourth",
        slug: "fourth",
      }, {
        answerShort: "Answer for fifth.",
        question: "Question for fifth?",
        summary: "Summary for fifth.",
        kind: "qa",
        evidence: [{note: "Evidence for fifth.", end: "2:00", start: "1:00"}],
        sourcePath: "src/transcripts/txt/fixture.txt",
        body: "Body for fifth.",
        topics: ["cruisers", "royal-navy"],
        end: "2:00",
        start: "1:00",
        title: "Title for fifth",
        slug: "fifth",
      }],
      topics: ["cruisers", "royal-navy"],
      videoId: "unordered-fields-video",
    }, null, 2)}\n`;
    const topicsText = JSON.stringify({topics: [
      {slug: "royal-navy", title: "Royal Navy"},
      {slug: "cruisers", title: "Cruisers"},
    ]});
    await Promise.all([
      writeFile(unsortedPath, unsortedText, "utf8"),
      writeFile(unorderedFieldsPath, unorderedFieldsText, "utf8"),
      writeFile(sortedPath, sortedText, "utf8"),
      writeFile(topicsPath, topicsText, "utf8"),
    ]);

    const stdout: string[] = [];
    const stderr: string[] = [];
    const workers = Math.min(2, defaultSortVideoSegmentTopicsWorkerCount());
    const result = await runSortVideoSegmentTopics(shardsPath, {
      stdout: (text) => {
        stdout.push(text);
      },
      stderr: (text) => {
        stderr.push(text);
      },
      workers,
    });

    assert.deepEqual(result, {
      changedFileCount: 2,
      checkedFileCount: 3,
      exitCode: 0,
      failedFileCount: 0,
      sortedTopicArrayCount: 2,
      workerCount: workers,
    });
    const sorted = JSON.parse(await readFile(unsortedPath, "utf8")) as {
      topics: string[];
      segments: Array<{ slug: string; topics: string[] }>;
    };
    assert.deepEqual(sorted.topics, ["series-9", "series-54"]);
    assert.deepEqual(sorted.segments.map((entry) => entry.slug), ["first", "second"]);
    assert.deepEqual(sorted.segments[0]?.topics, ["series-9", "series-54", "series-100"]);
    assert.deepEqual(sorted.segments[1]?.topics, ["destroyers"]);
    const reorderedFields = JSON.parse(await readFile(unorderedFieldsPath, "utf8")) as {
      segments: Array<{ evidence: Array<Record<string, unknown>> }>;
    };
    assert.deepEqual(Object.keys(reorderedFields), ["videoId", "topics", "segments"]);
    assert.deepEqual(Object.keys(reorderedFields.segments[0] ?? {}), [
      "slug",
      "title",
      "start",
      "topics",
      "body",
      "sourcePath",
      "evidence",
      "kind",
      "summary",
    ]);
    assert.deepEqual(Object.keys(reorderedFields.segments[0]?.evidence[0] ?? {}), [
      "start",
      "note",
    ]);
    assert.deepEqual(Object.keys(reorderedFields.segments[1] ?? {}), [
      "slug",
      "title",
      "start",
      "end",
      "topics",
      "body",
      "sourcePath",
      "evidence",
      "kind",
      "summary",
      "question",
      "answerShort",
    ]);
    assert.deepEqual(Object.keys(reorderedFields.segments[1]?.evidence[0] ?? {}), [
      "start",
      "end",
      "note",
    ]);
    assert.equal(await readFile(sortedPath, "utf8"), sortedText);
    assert.equal(await readFile(topicsPath, "utf8"), topicsText);
    assert.equal(stderr.length, 0);
    assert.match(stdout.join("\n"), /Finished\. 3 JSON file\(s\) checked, 2 changed/u);
    assert.match(stdout.join("\n"), /Normalized shard \(0 topic array\(s\) sorted\): .*unordered-fields\.json/u);

    const secondResult = await runSortVideoSegmentTopics(shardsPath, {
      stdout: () => {
      },
      stderr: (text) => {
        stderr.push(text);
      },
      workers,
    });
    assert.deepEqual(secondResult, {
      changedFileCount: 0,
      checkedFileCount: 3,
      exitCode: 0,
      failedFileCount: 0,
      sortedTopicArrayCount: 0,
      workerCount: workers,
    });
    assert.deepEqual(await readdir(root), ["shards"]);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test("sorts video and note topics by natural display title, falling back to unknown slugs", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "sort-video-segment-titles-"));
  try {
    const file = path.join(root, "video.json");
    const registry = path.join(root, "topics.json");
    const slugs = ["a7m-reppu", "air-defence", "early", "later", "radar"];
    const ordered = ["air-defence", "a7m-reppu", "radar", "later", "early"];
    await writeFile(registry, JSON.stringify({topics: [
      {slug: "a7m-reppu", title: "Mitsubishi A7M Reppu", summary: "A fighter."},
      {slug: "air-defence", title: "Air Defence", summary: "Protection against air attack."},
      {slug: "early", title: "Type 10"},
      {slug: "later", title: "Type 2"},
    ]}));
    await writeFile(file, shardText("video", slugs, [segment("first", "0:00", slugs)]));
    const runtime = {stdout: () => {}};
    const result = await runSortVideoSegmentTopics(root, runtime);
    assert.equal(result.sortedTopicArrayCount, 2);
    assert.equal(await readFile(file, "utf8"), shardText("video", ordered, [segment("first", "0:00", ordered)]));
    assert.equal((await runSortVideoSegmentTopics(root, runtime)).changedFileCount, 0);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test("rejects an invalid topic registry before rewriting any shards", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "sort-video-segment-registry-"));
  try {
    const file = path.join(root, "video.json");
    const original = shardText("video", ["ships", "aircraft"], []);
    await writeFile(file, original);
    await writeFile(path.join(root, "topics.json"), JSON.stringify({topics: [{slug: "ships"}]}));
    await assert.rejects(runSortVideoSegmentTopics(root), /topics\.json/u);
    assert.equal(await readFile(file, "utf8"), original);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test("reports an invalid shard without rewriting it", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "sort-video-segment-topics-failure-"));
  try {
    const invalidPath = path.join(root, "invalid.json");
    const invalidText = "{ invalid JSON\n";
    await writeFile(invalidPath, invalidText, "utf8");

    const stderr: string[] = [];
    const result = await runSortVideoSegmentTopics(root, {
      stdout: () => {
      },
      stderr: (text) => {
        stderr.push(text);
      },
      workers: 1,
    });

    assert.deepEqual(result, {
      changedFileCount: 0,
      checkedFileCount: 1,
      exitCode: 1,
      failedFileCount: 1,
      sortedTopicArrayCount: 0,
      workerCount: 1,
    });
    assert.equal(await readFile(invalidPath, "utf8"), invalidText);
    assert.match(stderr.join("\n"), /Could not parse video-segment shard/u);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

function segment(slug: string, start: string, topics: string[]): Record<string, unknown> {
  return {
    slug,
    title: `Title for ${slug}`,
    start,
    topics,
    body: `Body for ${slug}.`,
    sourcePath: "src/transcripts/txt/fixture.txt",
    evidence: [{start, note: `Evidence for ${slug}.`}],
    kind: "chapter",
    summary: `Summary for ${slug}.`,
  };
}

function shardText(
    videoId: string,
    topics: string[],
    segments: Array<Record<string, unknown>>,
): string {
  return `${JSON.stringify({videoId, topics, segments}, null, 2)}\n`;
}
