import assert from "node:assert/strict";
import test from "node:test";

import { resolveGuideTerms, resolveIntroductions } from "./beginner-guide.js";

const selection = {
  segmentSlug: "delivery",
  videoId: "film",
  topicSlug: "port",
  question: "Where can ships refuel?",
  preview: "A tanker delivers fuel.",
};
const supply = { slug: "supply", title: "Supply", summary: "Moving stores." };
const port = { slug: "port", title: "Port", summary: "A harbour." };
const topics = new Map([[supply.slug, supply], [port.slug, port]]);
const note = {
  slug: "delivery",
  videoId: "film",
  title: "Getting fuel to the fleet",
  start: "1:10",
  youtubeUrl: "https://www.youtube.com/watch?v=film&t=70s",
  topics: [{ slug: "port", title: "Port" }, { slug: "supply", title: "Supply" }],
};
const find = (slug: string) => slug === note.slug ? note : undefined;

test("introductions use the full archive without needing page slices or summaries", () => {
  const subjects = new Map(note.topics.map((topic) => [topic.slug, topic]));
  const choices = [selection, { ...selection, topicSlug: "supply", question: "Who delivers the fuel?" }];
  const selected = resolveIntroductions(choices, find, subjects);
  assert.equal(selected.get("port")?.note, note);
  assert.equal(selected.get("supply")?.question, "Who delivers the fuel?");
  assert.equal(selected.get("ship"), undefined);
});

test("missing or reassigned notes fail before the route can disappear", () => {
  assert.throws(() => resolveIntroductions([selection], () => undefined, topics), /delivery.*film/u);
  assert.throws(() => resolveIntroductions([{ ...selection, videoId: "other" }], find, topics), /delivery.*other/u);
});

test("an introduction must be unique and belong to an existing topic on the note", () => {
  assert.throws(() => resolveIntroductions([selection, selection], find, topics), /Duplicate.*port/u);
  assert.throws(() => resolveIntroductions([selection], find, new Map()), /port.*delivery/u);
  const detached = () => ({ ...note, topics: note.topics.slice(1) });
  assert.throws(() => resolveIntroductions([selection], detached, topics), /port.*delivery/u);
});

test("terms sort naturally by visible title without reordering the note's topics", () => {
  const reppu = { slug: "a7m-reppu", title: "Mitsubishi A7M Reppu", summary: "A Japanese fighter." };
  const defence = { slug: "air-defence", title: "Air Defence", summary: "Protection against air attack." };
  const ten = { slug: "type-10", title: "Type 10", summary: "Tenth design." };
  const two = { slug: "type-2", title: "Type 2", summary: "Second design." };
  const subjects = [reppu, defence, ten, two];
  const bySlug = new Map(subjects.map((topic) => [topic.slug, topic]));
  assert.deepEqual(resolveGuideTerms({ topics: subjects }, bySlug), [defence, reppu, two, ten]);
  assert.deepEqual(subjects, [reppu, defence, ten, two]);
});

test("terms include only the note's topics and reject missing references", () => {
  assert.deepEqual(resolveGuideTerms(note, topics), [port, supply]);
  assert.deepEqual(resolveGuideTerms({ topics: [supply] }, topics), [supply]);
  assert.deepEqual(resolveGuideTerms({ topics: [] }, topics), []);
  assert.throws(() => resolveGuideTerms(note, new Map()), /Unknown.*port/u);
});

test("unwritten and whitespace-only descriptions do not create entries or empty disclosures", () => {
  const empty = { slug: "port", title: "Port" };
  const blank = { ...supply, summary: "   " };
  assert.deepEqual(resolveGuideTerms(note, new Map([["port", empty], ["supply", blank]])), []);
  assert.deepEqual(resolveGuideTerms(note, new Map([["port", empty], ["supply", supply]])), [supply]);
});

test("long term lists preserve every reviewed definition", () => {
  const subjects = Array.from({ length: 25 }, (_, i) => ({ ...supply, slug: "type-" + i }));
  const bySlug = new Map(subjects.map((topic) => [topic.slug, topic]));
  assert.deepEqual(resolveGuideTerms({ topics: subjects }, bySlug), subjects);
});
