import test from "node:test";
import assert from "node:assert/strict";
import worker, { RESPONSES, chooseIndexFromUint32 } from "../src/index.js";

const request = (path = "/", method = "GET") =>
  new Request(`https://cat.onirika.cc${path}`, { method });

test("the response catalogue is substantial and unique", () => {
  assert.ok(RESPONSES.length >= 30);
  assert.equal(new Set(RESPONSES).size, RESPONSES.length);
  for (const reply of RESPONSES) {
    assert.ok(reply.length > 4);
    assert.ok(!reply.includes("\n"));
  }
});

test("unsigned values map inside the catalogue", () => {
  assert.equal(chooseIndexFromUint32(0, 36), 0);
  assert.equal(chooseIndexFromUint32(35, 36), 35);
  assert.equal(chooseIndexFromUint32(36, 36), 0);
  assert.throws(() => chooseIndexFromUint32(-1, 36), RangeError);
  assert.throws(() => chooseIndexFromUint32(0, 0), RangeError);
});

test("GET returns one uncached plain-text cat response", async () => {
  const response = await worker.fetch(request());
  const body = await response.text();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^text\/plain/);
  assert.match(response.headers.get("cache-control"), /no-store/);
  assert.equal(response.headers.get("x-terminal-cat"), "awake");
  assert.ok(body.endsWith("\n"));
  assert.ok(RESPONSES.includes(body.trimEnd()));
});

test("/cat is an alias and HEAD has no body", async () => {
  const alias = await worker.fetch(request("/cat"));
  assert.equal(alias.status, 200);
  assert.ok(RESPONSES.includes((await alias.text()).trimEnd()));

  const head = await worker.fetch(request("/", "HEAD"));
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
});

test("health, method, and missing-path behavior is explicit", async () => {
  const health = await worker.fetch(request("/healthz"));
  assert.equal(health.status, 200);
  assert.equal(await health.text(), "ok\n");

  const post = await worker.fetch(request("/", "POST"));
  assert.equal(post.status, 405);
  assert.equal(post.headers.get("allow"), "GET, HEAD");

  const missing = await worker.fetch(request("/lost"));
  assert.equal(missing.status, 404);
});
