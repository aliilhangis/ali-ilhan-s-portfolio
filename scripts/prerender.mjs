#!/usr/bin/env node
// Post-build prerender: renders selected SPA routes with Puppeteer so that
// per-route <title>, meta description, canonical, og:*, twitter:*, and
// Article/FAQ/Breadcrumb JSON-LD (written by react-helmet-async at runtime)
// end up in the raw HTML that crawlers and AI bots receive.
//
// Strategy:
//   1. Spawn `vite preview` against ./dist (SPA fallback -> index.html).
//   2. For each route, Puppeteer navigates with waitUntil: "networkidle0"
//      so Helmet has flushed head mutations before we snapshot.
//   3. Collect all rendered HTML in memory FIRST, then write to disk, so
//      writing dist/blog/index.html mid-run cannot shadow the SPA fallback
//      that a later route depends on.

import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "..", "dist");
const PORT = 4319;
const ORIGIN = `http://localhost:${PORT}`;

const ROUTES = [
  "/blog",
  "/blog/n8n-vs-make-maliyet-karsilastirma",
  "/blog/trendyol-n8n-otomasyon",
  "/automations/ai-chatbot",
  "/automations/social-media-scraper",
  "/automations/website-checker",
  "/automations/lead-enrichment",
];

function startPreview() {
  const proc = spawn(
    "npx",
    ["vite", "preview", "--port", String(PORT), "--strictPort", "--outDir", "dist"],
    { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, NODE_ENV: "production" } },
  );
  proc.stdout.on("data", (d) => process.stdout.write(`[preview] ${d}`));
  proc.stderr.on("data", (d) => process.stderr.write(`[preview] ${d}`));
  return proc;
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Preview server did not become ready at ${url}`);
}

async function renderRoute(browser, route) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  // networkidle0 = no network connections for 500ms -> Helmet has finished
  // mutating <head> and all deferred chunks / fonts have settled.
  await page.goto(`${ORIGIN}${route}`, { waitUntil: "networkidle0", timeout: 45000 });
  // Extra micro-tick: ensure any queued Helmet flush after idle is applied.
  await page.evaluate(() => new Promise((r) => setTimeout(r, 50)));
  const html = await page.content();
  await page.close();
  return html;
}

function outputPathFor(route) {
  // "/blog" -> dist/blog/index.html
  // "/blog/foo" -> dist/blog/foo/index.html
  const clean = route.replace(/^\/+/, "").replace(/\/+$/, "");
  return join(DIST, clean, "index.html");
}

async function main() {
  const preview = startPreview();
  const cleanup = () => {
    if (!preview.killed) preview.kill("SIGTERM");
  };
  process.on("exit", cleanup);
  process.on("SIGINT", () => { cleanup(); process.exit(130); });

  try {
    await waitForServer(ORIGIN);

    const executablePath = await chromium.executablePath();
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        ...chromium.args,
        "--no-sandbox",
        "--disable-setuid-sandbox",
      ],
      defaultViewport: chromium.defaultViewport,
      executablePath,
    });

    // Render all routes first, THEN write, so newly written files can't
    // shadow SPA fallback for routes rendered later in the same run.
    const results = [];
    for (const route of ROUTES) {
      process.stdout.write(`[prerender] ${route} ... `);
      try {
        const html = await renderRoute(browser, route);
        results.push({ route, html });
        process.stdout.write(`ok (${html.length} bytes)\n`);
      } catch (err) {
        process.stdout.write(`FAIL\n`);
        console.error(err);
        throw err;
      }
    }

    await browser.close();

    for (const { route, html } of results) {
      const out = outputPathFor(route);
      await mkdir(dirname(out), { recursive: true });
      await writeFile(out, html, "utf8");
      console.log(`[prerender] wrote ${out}`);
    }

    console.log(`[prerender] done — ${results.length} route(s) prerendered`);
  } finally {
    cleanup();
  }
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  process.exit(1);
});