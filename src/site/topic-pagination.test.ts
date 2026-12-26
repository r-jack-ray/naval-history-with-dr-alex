import assert from "node:assert/strict";
import test from "node:test";

import { paginateTopicRows } from "./topic-pagination.js";

for (const [count, lengths] of [
  [0, []],
  [1, [1]],
  [96, [96]],
  [97, [96, 1]],
  [192, [96, 96]],
  [193, [96, 96, 1]],
] as const) {
  test(`topic pagination preserves order and page boundaries for ${count} rows`, () => {
    const rows = Object.freeze(Array.from({ length: count }, (_, index) => index));
    const pages = paginateTopicRows(rows);
    assert.deepEqual(pages.map((page) => page.length), lengths);
    assert.deepEqual(pages.flat(), rows);
  });
}

test("a guide-only topic has a second guide page and no note pages", () => {
  const guides = Array.from({ length: 97 }, (_, index) => `video-${index + 1}`);
  const notes = paginateTopicRows([]);
  const pages = paginateTopicRows(guides);
  assert.deepEqual(notes, []);
  assert.deepEqual(pages, [guides.slice(0, 96), ["video-97"]]);
});
