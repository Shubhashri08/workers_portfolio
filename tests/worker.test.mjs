import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import worker from "../worker/index.js";

test("Workers serves only the built portfolio and all its local assets exist", () => {
  const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8"));
  assert.equal(config.main, "./worker/index.js");
  assert.equal(config.assets.binding, "ASSETS");
  assert.equal(config.assets.directory, "./dist");
  const html = readFileSync("dist/index.html", "utf8");
  const files = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)].map(
    (m) => m[1]
  );
  assert.ok(files.some((f) => f.endsWith(".js")));
  assert.ok(files.some((f) => f.endsWith(".css")));
  for (const file of files) {
    const contents = readFileSync("dist/" + file, "utf8");
    for (const [, asset] of contents.matchAll(/([\w-]+\.webp)/g)) {
      assert.ok(existsSync("dist/assets/" + asset), asset);
    }
  }
});

test("Worker forwards the original request and preserves successful responses", async () => {
  const req = new Request("https://example.org/?visit=1");
  const res = new Response("ok", { headers: { ETag: '"abc"' } });
  const env = {
    ASSETS: {
      fetch(r) {
        assert.equal(r, req);
        return res;
      },
    },
  };
  assert.equal(await worker.fetch(req, env), res);
});

test("Missing paths return a 404 with no body for HEAD", async () => {
  const env = { ASSETS: { fetch: () => new Response(null, { status: 404 }) } };
  for (const method of ["GET", "HEAD"]) {
    const req = new Request("https://example.org/missing", { method });
    const res = await worker.fetch(req, env);
    assert.equal(res.status, 404);
    assert.equal(await res.text(), method === "HEAD" ? "" : "Page not found");
  }
});
