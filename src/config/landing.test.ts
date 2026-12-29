import { test } from "node:test";
import assert from "node:assert/strict";
import { landingPages, getLandingPage } from "./landing.ts";
import { services } from "./site.ts";

test("three pages with unique slugs", () => {
  assert.equal(landingPages.length, 3);
  assert.equal(new Set(landingPages.map((p) => p.slug)).size, 3);
});
test("every page maps to a real service", () => {
  const ids = services.map((s) => s.id) as string[];
  for (const p of landingPages) assert.ok(ids.includes(p.serviceId));
});
test("search text fits", () => {
  for (const p of landingPages) {
    assert.ok(p.title.length <= 45, p.slug);
    assert.ok(p.description.length <= 160, p.slug);
  }
});
test("unknown slug", () => {
  assert.equal(getLandingPage("nope"), undefined);
});
