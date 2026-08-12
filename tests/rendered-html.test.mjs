import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the FlowSprint offer", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /FlowSprint/);
  assert.match(html, /Ship one/);
  assert.match(html, /revenue-moving/);
  assert.match(html, /Launch page sprint/);
  assert.match(html, /Automation sprint/);
  assert.match(html, /\$349/);
  assert.match(html, /\$499/);
  assert.match(html, /mailto:wilberamos@proton\.me/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
});

test("keeps the offer responsive and portfolio-ready", async () => {
  const [page, layout, css, packageJson, readme] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
  ]);

  assert.match(page, /price: "\$349"/);
  assert.match(page, /price: "\$499"/);
  assert.match(page, /mailto:wilberamos@proton\.me/);
  assert.match(page, /aria-label="Primary navigation"/);
  assert.match(layout, /FlowSprint/);
  assert.match(layout, /summary_large_image/);
  assert.match(css, /@media\s*\(/);
  assert.match(packageJson, /"name": "flowsprint"/);
  assert.match(packageJson, /"test": "npm run build && node --test/);
  assert.match(readme, /https:\/\/flowsprint-pilot\.empresasf0\.chatgpt\.site\//);
  assert.match(readme, /flowsprint-lead-qualifier/);
});
