import assert from "node:assert/strict";
import test from "node:test";
import type { TopicNormalizationRule } from "../site/topic-normalization.js";

import type { CuratedArchiveSeed } from "./curated-archive-model.js";
import { buildVideoTopicNameAnalysisPartition, collectVideoTopicNameDefinitions, renderVideoTopicUsageReport, videoTopicUsageReportHeaders, } from "./video-topic-usage-report.js";

test("topic usage TSV uses spaced headers and counts unique videos across both topic levels", () => {
  const seed: CuratedArchiveSeed = {
    topics: [
      {
        slug: "destroyers",
        title: "Destroyers",
        summary: "Fast surface combatants.",
        aliases: ["tin cans"],
      },
      {slug: "surface-combatants", title: "Surface Combatants"},
      {slug: "unused-topic", title: "Unused Topic"},
    ],
    videos: [
      {videoId: "video1", topics: ["destroyers"]},
      {videoId: "video2", topics: ["surface-combatants"]},
    ],
    segments: [
      segment("one", "video1", "qa", ["destroyers", "surface-combatants"]),
      segment("two", "video2", "chapter", ["destroyers"]),
    ],
  };
  const rules: TopicNormalizationRule[] = [{
    ruleId: "normalize-destroyer",
    status: "active",
    scopes: ["creation"],
    matchKind: "exact",
    match: "destroyer",
    replacement: "destroyers",
    canonicalTitle: "Destroyers",
    aliases: [],
    notes: "test fixture",
    lineNumber: 2,
  }];

  const report = renderVideoTopicUsageReport(seed, rules);
  assert.deepEqual(videoTopicUsageReportHeaders, [
    "topic slug",
    "display name",
    "usage count",
    "general subject",
    "entity type",
    "summary",
    "topic aliases",
    "normalization inputs",
    "similar topics",
    "frequent co topics",
    "potential duplicate review",
  ]);
  assert.ok(videoTopicUsageReportHeaders.every((header) => !header.includes("_")));
  assert.equal(report.rows.length, 3);
  assert.equal(report.rows[0]?.topic_slug, "destroyers");
  assert.equal(report.rows[0]?.usage_count, 2);
  assert.equal(report.rows[0]?.summary, "Fast surface combatants.");
  assert.equal(report.rows[0]?.topic_aliases, "tin cans");
  assert.equal(report.rows[0]?.normalization_inputs, "exact:destroyer");
  assert.match(String(report.rows[0]?.frequent_co_topics), /surface-combatants\|Surface Combatants \[1\]/u);
  assert.equal(report.rows[2]?.topic_slug, "unused-topic");
  assert.equal(report.rows[2]?.usage_count, 0);
  assert.equal(report.rows[2]?.summary, "");
  assert.match(report.tsv, /^topic slug\tdisplay name\tusage count\t/u);
  assert.deepEqual(new Set(report.tsv.trimEnd().split("\n").map((line) => line.split("\t").length)), new Set([11]));
});

test("missile boat class names take precedence over aircraft designator matches", () => {
  const report = renderVideoTopicUsageReport({
    topics: [
      {slug: "saar-4-5-class-missile-boats", title: "Sa'ar 4.5 Class Missile Boats"},
      {slug: "f-4-phantom-ii", title: "F-4 Phantom II"},
    ],
    videos: [],
    segments: [],
  }, []);

  const missileBoats = report.rows.find((row) => row.topic_slug === "saar-4-5-class-missile-boats");
  assert.equal(missileBoats?.entity_type, "ship_class");
  assert.equal(missileBoats?.general_subject, "naval_maritime");
  const aircraft = report.rows.find((row) => row.topic_slug === "f-4-phantom-ii");
  assert.equal(aircraft?.entity_type, "aircraft_or_aviation_topic");
});

test("partitioned topic name analysis reproduces the single-threaded report", () => {
  const seed: CuratedArchiveSeed = {
    topics: [
      {slug: "destroyers", title: "Destroyers", aliases: ["tin cans"]},
      {slug: "destroyer-design", title: "Destroyer Design"},
      {slug: "cruiser-design", title: "Cruiser Design"},
      {slug: "unused-topic", title: "Unused Topic"},
    ],
    videos: [
      {videoId: "video1", topics: ["destroyers", "unregistered-topic"]},
    ],
    segments: [
      segment("one", "video1", "chapter", ["destroyer-design", "cruiser-design"]),
    ],
  };
  const topics = collectVideoTopicNameDefinitions(seed);
  const partitionedAnalysis = new Map([
    ...buildVideoTopicNameAnalysisPartition(topics, 0, 2),
    ...buildVideoTopicNameAnalysisPartition(topics, 1, 2),
  ]);

  const expected = renderVideoTopicUsageReport(seed, []);
  const actual = renderVideoTopicUsageReport(seed, [], {
    nameAnalysis: partitionedAnalysis,
  });

  assert.equal(partitionedAnalysis.size, topics.length);
  assert.equal(actual.tsv, expected.tsv);
  assert.deepEqual(actual.stats, expected.stats);
});

function segment(
    id: string,
    videoId: string,
    kind: "chapter" | "qa",
    topics: string[],
): CuratedArchiveSeed["segments"][number] {
  const base = {
    id,
    videoId,
    slug: id,
    title: id,
    start: "0:00",
    topics,
    summary: "Summary.",
    body: "Body.",
    sourcePath: `src/transcripts/txt/${videoId}.txt`,
    evidence: [{start: "0:00", note: "Fixture evidence."}],
  };
  return kind === "qa"
      ? {...base, kind, question: "Fixture question?", answerShort: "Fixture answer."}
      : {...base, kind};
}
