#!/usr/bin/env node
// Post-build static prerender: for each route below, we clone dist/index.html
// and rewrite <head> to inject route-specific <title>, meta description,
// canonical, og:*, twitter:*, and JSON-LD. No headless browser required — this
// avoids the missing-libnspr4 issue on Vercel's build image while still giving
// Google / ChatGPT / Perplexity / LinkedIn crawlers real per-route metadata
// in the raw HTML they fetch.
//
// The React app still hydrates normally on top and Helmet keeps <head>
// correct during client navigation.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "..", "dist");
const SITE = "https://www.aliilhan.com.tr";

// ---- Route metadata registry ------------------------------------------------
// Keep in sync with each page's <Helmet> block.

const BLOG_TRENDYOL_URL = `${SITE}/blog/trendyol-n8n-otomasyon`;
const BLOG_TRENDYOL_TITLE =
  "Trendyol n8n'i Nasıl Kullanıyor? 700+ Workflow ile Otomasyon Ölçeklendirme";
const BLOG_TRENDYOL_DESC =
  "Trendyol'un n8n ile bir yılda 1000+ kullanıcıya ve 700+ aktif workflow'a nasıl ulaştığını, governance yaklaşımını ve KOBİ'ler için çıkarımları anlatan detaylı vaka analizi.";

const BLOG_MAKE_URL = `${SITE}/blog/n8n-vs-make-maliyet-karsilastirma`;
const BLOG_MAKE_TITLE =
  "n8n vs Make: Düşük Bütçeli Girişimler İçin Maliyet Karşılaştırma Tablosu";
const BLOG_MAKE_DESC =
  "n8n ve Make (Integromat) detaylı maliyet karşılaştırması. Startup'lar ve küçük işletmeler için hangisi daha uygun? 2025 güncel fiyatlar.";

const ROUTES = [
  {
    path: "/blog",
    title: "Blog | Ali İlhan - n8n Otomasyon Uzmanı",
    description:
      "n8n otomasyon, workflow automation, lead generation ve API entegrasyonları hakkında blog yazıları.",
    canonical: `${SITE}/blog`,
    ogType: "website",
  },
  {
    path: "/blog/trendyol-n8n-otomasyon",
    title: `${BLOG_TRENDYOL_TITLE} | Ali İlhan`,
    description: BLOG_TRENDYOL_DESC,
    canonical: BLOG_TRENDYOL_URL,
    ogType: "article",
    keywords:
      "trendyol n8n, n8n vaka analizi, n8n otomasyon, workflow governance, kurumsal otomasyon, n8n türkiye, ai automation türkiye",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: BLOG_TRENDYOL_TITLE,
        description: BLOG_TRENDYOL_DESC,
        author: { "@type": "Person", name: "Ali İlhan", url: SITE },
        publisher: { "@type": "Person", name: "Ali İlhan" },
        datePublished: "2026-07-28",
        dateModified: "2026-07-28",
        mainEntityOfPage: { "@type": "WebPage", "@id": BLOG_TRENDYOL_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: "Trendyol n8n Vaka Analizi",
            item: BLOG_TRENDYOL_URL,
          },
        ],
      },
    ],
  },
  {
    path: "/blog/n8n-vs-make-maliyet-karsilastirma",
    title: `${BLOG_MAKE_TITLE} | Ali İlhan`,
    description: BLOG_MAKE_DESC,
    canonical: BLOG_MAKE_URL,
    ogType: "article",
    ogImage: `${SITE}/blog/n8n-vs-make-og.jpg`,
    keywords:
      "n8n vs make, n8n make karşılaştırma, n8n fiyat, make fiyat, n8n maliyet, integromat fiyat, workflow automation türkiye, startup otomasyon platformu, n8n self hosted maliyet, make vs n8n 2025",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: BLOG_MAKE_TITLE,
        description: BLOG_MAKE_DESC,
        image: `${SITE}/blog/n8n-vs-make-og.jpg`,
        author: { "@type": "Person", name: "Ali İlhan", url: SITE },
        publisher: { "@type": "Person", name: "Ali İlhan" },
        datePublished: "2025-04-09",
        dateModified: "2025-04-09",
        mainEntityOfPage: { "@type": "WebPage", "@id": BLOG_MAKE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: "n8n vs Make",
            item: BLOG_MAKE_URL,
          },
        ],
      },
    ],
  },
  {
    path: "/automations/ai-chatbot",
    title: "AI Chatbot Otomasyonu | n8n + Claude | Ali İlhan",
    description:
      "n8n üzerinde Claude Sonnet ile çalışan AI chatbot workflow'unun 3D görselleştirmesi ve canlı demosu.",
    canonical: `${SITE}/automations/ai-chatbot`,
    ogType: "website",
  },
  {
    path: "/automations/social-media-scraper",
    title: "Sosyal Medya Scraper Otomasyonu | n8n | Ali İlhan",
    description:
      "Instagram, TikTok, X ve Google verilerini paralel olarak toplayıp Google Sheets'e yazan n8n scraper workflow'unun 3D görselleştirmesi.",
    canonical: `${SITE}/automations/social-media-scraper`,
    ogType: "website",
  },
  {
    path: "/automations/website-checker",
    title: "Website Checker Otomasyonu | n8n Monitoring | Ali İlhan",
    description:
      "Website erişilebilirliğini izleyen, hata durumunda Slack/Email uyarısı gönderen n8n IF-tabanlı monitoring workflow'unun 3D görselleştirmesi.",
    canonical: `${SITE}/automations/website-checker`,
    ogType: "website",
  },
  {
    path: "/automations/lead-enrichment",
    title: "Lead Enrichment Otomasyonu | Firecrawl + Claude | Ali İlhan",
    description:
      "Firecrawl ile scrape edip Claude ile zenginleştiren fork+merge pattern'li n8n lead enrichment workflow'unun 3D görselleştirmesi.",
    canonical: `${SITE}/automations/lead-enrichment`,
    ogType: "website",
  },
];

// ---- Head rewriting --------------------------------------------------------

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHead(route) {
  const {
    title,
    description,
    canonical,
    ogType = "website",
    ogImage,
    keywords,
    jsonLd = [],
  } = route;
  const tags = [];
  tags.push(`<title>${esc(title)}</title>`);
  tags.push(`<meta name="description" content="${esc(description)}" />`);
  if (keywords) tags.push(`<meta name="keywords" content="${esc(keywords)}" />`);
  tags.push(`<link rel="canonical" href="${esc(canonical)}" />`);
  tags.push(`<meta property="og:type" content="${esc(ogType)}" />`);
  tags.push(`<meta property="og:url" content="${esc(canonical)}" />`);
  tags.push(`<meta property="og:title" content="${esc(title)}" />`);
  tags.push(`<meta property="og:description" content="${esc(description)}" />`);
  if (ogImage) tags.push(`<meta property="og:image" content="${esc(ogImage)}" />`);
  tags.push(`<meta name="twitter:card" content="summary_large_image" />`);
  tags.push(`<meta name="twitter:url" content="${esc(canonical)}" />`);
  tags.push(`<meta name="twitter:title" content="${esc(title)}" />`);
  tags.push(`<meta name="twitter:description" content="${esc(description)}" />`);
  if (ogImage) tags.push(`<meta name="twitter:image" content="${esc(ogImage)}" />`);
  for (const obj of jsonLd) {
    // JSON.stringify escapes </script correctly enough — but be safe.
    const json = JSON.stringify(obj).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join("\n    ");
}

function rewriteHtml(baseHtml, route) {
  let html = baseHtml;

  // Remove existing <title>, description, keywords, canonical, og:*, twitter:*
  // so per-route values win in the raw HTML.
  html = html.replace(/\s*<title>[\s\S]*?<\/title>/i, "");
  html = html.replace(
    /\s*<meta\s+name=["'](?:description|keywords|twitter:[^"']+)["'][^>]*>/gi,
    "",
  );
  html = html.replace(
    /\s*<meta\s+property=["'](?:og:[^"']+|twitter:[^"']+)["'][^>]*>/gi,
    "",
  );
  html = html.replace(/\s*<link\s+rel=["']canonical["'][^>]*>/gi, "");

  const injected = `\n    ${buildHead(route)}\n  </head>`;
  html = html.replace(/<\/head>/i, injected);
  return html;
}

function outputPathFor(path) {
  const clean = path.replace(/^\/+/, "").replace(/\/+$/, "");
  return join(DIST, clean, "index.html");
}

async function main() {
  const base = await readFile(join(DIST, "index.html"), "utf8");
  for (const route of ROUTES) {
    const html = rewriteHtml(base, route);
    const out = outputPathFor(route.path);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html, "utf8");
    console.log(`[prerender] wrote ${out}`);
  }
  console.log(`[prerender] done — ${ROUTES.length} route(s) prerendered`);
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  process.exit(1);
});