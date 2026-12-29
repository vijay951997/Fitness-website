import { test } from "node:test";
import assert from "node:assert/strict";
import { site, testimonials } from "./site.ts";

test("site url is the custom domain", () => {
  assert.equal(site.url, "https://fitwithvijay.in");
});
test("testimonial labels have no typo", () => {
  for (const t of testimonials) assert.doesNotMatch(t.detail, /\bmonts\b/);
});
