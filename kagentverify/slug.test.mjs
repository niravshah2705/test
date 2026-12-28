import { test } from "node:test";
import assert from "node:assert/strict";
import { slug } from "./slug.mjs";

test("slug joins words with dashes", () => {
  assert.equal(slug("  A   B "), "a-b");
});
