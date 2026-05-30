import { test } from "node:test";
import assert from "node:assert/strict";
import { PROFILE } from "../src/data.js";

test("profile has required fields", () => {
  assert.equal(PROFILE.handle, "Ayush7614");
  assert.ok(PROFILE.links.length >= 5);
  assert.ok(PROFILE.now.length >= 1);
});
