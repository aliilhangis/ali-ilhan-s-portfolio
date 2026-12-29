#!/usr/bin/env node
// Build-time prerender for the SPA routes that need crawler-visible HTML.
// The script serves dist/, opens each route with Puppeteer, waits for React +
// Helmet to render, then writes the hydrated HTML to dist/<route>/index.html.
// It uses @sparticuz/chromium + puppeteer-core so Vercel's build environment
// does not depend on Puppeteer's bundled Chromium/system libraries.

import { createServer } from "node:http";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { createReadStream, readFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "..", "dist");
const SITE = "https://www.aliilhan.com.tr";
const HOST = "127.0.0.1";
const PORT = Number(process.env.PRERENDER_PORT || 4177);

// ---- Route metadata registry ------------------------------------------------
// Keep in sync with each page's <Helmet> block. Add every new page here.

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

const DANISMAN_URL = `${SITE}/blog/n8n-otomasyon-danismani-ne-yapar`;
const DANISMAN_TITLE =
  "n8n Otomasyon Danışmanı Ne Yapar? Görevleri, Süreci ve Seçim Kriterleri";
const DANISMAN_DESC =
  "n8n otomasyon danışmanının görevleri: süreç analizi, workflow tasarımı, API ve yapay zeka entegrasyonu, test, izleme ve optimizasyon. Çalışma süreci, sektör örnekleri ve danışman seçerken dikkat edilecekler.";
// Same FAQ data the page renders, so the visible text and FAQPage schema match.
const DANISMAN_SSS = JSON.parse(
  readFileSync(resolve(__dirname, "..", "src", "data", "danisman-sss.json"), "utf8"),
);

const SELFHOSTED_URL = `${SITE}/blog/n8n-self-hosted-kurulum-rehberi`;
const SELFHOSTED_TITLE =
  "n8n Self-Hosted Kurulum Rehberi: Docker, PostgreSQL, SSL ve Ölçeklendirme";
const SELFHOSTED_DESC =
  "n8n'i kendi sunucunuza canlı ortama hazır kurun: Docker Compose, PostgreSQL, Caddy ile reverse proxy ve otomatik SSL, yedekleme, güncelleme ve queue mode ile ölçeklendirme. Kopyalanabilir dosyalarla adım adım.";
const SELFHOSTED_SSS = JSON.parse(
  readFileSync(resolve(__dirname, "..", "src", "data", "selfhosted-sss.json"), "utf8"),
);

const HIZMET_URL = `${SITE}/n8n-danismanligi`;
const HIZMET_DESC =
  "KOBİ'ler için n8n danışmanlığı: CRM entegrasyonu, webhook ve API, e-ticaret otomasyonu, AI agent, bakım ve KVKK'ya dikkat eden kurulum. Örnek senaryolar ve ücretsiz 15 dk görüşme.";
const HIZMET_ICERIK = JSON.parse(
  readFileSync(resolve(__dirname, "..", "src", "data", "danismanlik.json"), "utf8"),
);

const ROUTES = [
  {
    path: "/",
    title: "n8n Otomasyon Danışmanlığı ve Kurulum | Ali İlhan",
    description: "İşletmeniz için n8n danışmanlığı, kurulum ve entegrasyon. Lead bulma, API bağlantıları ve AI agent çözümleri. 50+ proje. Ücretsiz 15 dk görüşme.",
    canonical: SITE,
    ogType: "website",
  },
  {
    path: "/n8n-danismanligi",
    title: "n8n Danışmanlığı: CRM, E-ticaret ve AI Agent | Ali İlhan",
    description: HIZMET_DESC,
    canonical: HIZMET_URL,
    ogType: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "n8n Danışmanlığı",
        serviceType: "n8n otomasyon danışmanlığı",
        description: HIZMET_DESC,
        url: HIZMET_URL,
        areaServed: { "@type": "Country", name: "Türkiye" },
        audience: { "@type": "BusinessAudience", audienceType: "KOBİ" },
        provider: {
          "@type": "Person",
          name: "Ali İlhan",
          url: SITE,
          jobTitle: "n8n Otomasyon Danışmanı",
          sameAs: ["https://www.linkedin.com/in/aliiilhan/"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "n8n danışmanlığı hizmetleri",
          itemListElement: HIZMET_ICERIK.hizmetler.map(({ id, baslik, ozet }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: baslik, description: ozet, url: `${HIZMET_URL}#${id}` },
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HIZMET_ICERIK.sss.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE },
          { "@type": "ListItem", position: 2, name: "n8n Danışmanlığı", item: HIZMET_URL },
        ],
      },
    ],
  },
  {
    path: "/portfolio",
    title: "Portföy | Ali İlhan - n8n Otomasyon Uzmanı",
    description:
      "Ali İlhan'ın n8n otomasyon, B2B lead generation ve AI agent projelerinden örnekler.",
    canonical: `${SITE}/portfolio`,
    ogType: "website",
  },
  {
    path: "/blog",
    title: "Blog | Ali İlhan - n8n Otomasyon Uzmanı",
    description:
      "n8n otomasyon, workflow automation, lead generation ve API entegrasyonları hakkında blog yazıları.",
    canonical: `${SITE}/blog`,
    ogType: "website",
  },
  {
    path: "/blog/n8n-self-hosted-kurulum-rehberi",
    title: "n8n Self-Hosted Kurulum Rehberi (Docker + PostgreSQL) | Ali İlhan",
    description: SELFHOSTED_DESC,
    canonical: SELFHOSTED_URL,
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: SELFHOSTED_TITLE,
        description: SELFHOSTED_DESC,
        inLanguage: "tr-TR",
        author: {
          "@type": "Person",
          name: "Ali İlhan",
          url: SITE,
          jobTitle: "n8n Otomasyon Danışmanı",
          sameAs: ["https://www.linkedin.com/in/aliiilhan/"],
        },
        publisher: { "@type": "Person", name: "Ali İlhan", url: SITE },
        datePublished: "2026-12-20",
        dateModified: "2026-12-20",
        mainEntityOfPage: { "@type": "WebPage", "@id": SELFHOSTED_URL },
        about: ["n8n self-hosted", "Docker", "PostgreSQL", "reverse proxy", "SSL", "n8n queue mode"],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: SELFHOSTED_SSS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: "n8n Self-Hosted Kurulum Rehberi", item: SELFHOSTED_URL },
        ],
      },
    ],
  },
  {
    path: "/blog/n8n-otomasyon-danismani-ne-yapar",
    title: "n8n Otomasyon Danışmanı Ne Yapar? | Ali İlhan",
    description: DANISMAN_DESC,
    canonical: DANISMAN_URL,
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: DANISMAN_TITLE,
        description: DANISMAN_DESC,
        inLanguage: "tr-TR",
        author: {
          "@type": "Person",
          name: "Ali İlhan",
          url: SITE,
          jobTitle: "n8n Otomasyon Danışmanı",
          sameAs: ["https://www.linkedin.com/in/aliiilhan/"],
        },
        publisher: { "@type": "Person", name: "Ali İlhan", url: SITE },
        datePublished: "2026-12-15",
        dateModified: "2026-12-15",
        mainEntityOfPage: { "@type": "WebPage", "@id": DANISMAN_URL },
        about: ["otomasyon danışmanlığı", "n8n", "iş süreçleri otomasyonu", "yapay zeka otomasyonu"],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: DANISMAN_SSS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: "n8n Otomasyon Danışmanı Ne Yapar?", item: DANISMAN_URL },
        ],
      },
    ],
  },
  {
    path: "/blog/trendyol-n8n-otomasyon",
    title: "Trendyol n8n Vaka Analizi: 700+ Workflow | Ali İlhan",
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
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Trendyol n8n'i neden seçti?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Uzun yazılım geliştirme döngülerini atlamak, fikirleri hızlı deneyip prototiplemek ve iş ekiplerinin de otomasyon üretmesini sağlamak için n8n'i tercih etti.",
            },
          },
          {
            "@type": "Question",
            name: "Trendyol n8n ile ne kadar büyüdü?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Trendyol, n8n'i devreye aldıktan bir yıldan kısa süre içinde 1000'den fazla iç kullanıcıya ve 700'den fazla aktif workflow'a ulaştı.",
            },
          },
          {
            "@type": "Question",
            name: "Trendyol yüzlerce otomasyonu nasıl güvende tutuyor?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "n8n'i yine n8n ile denetleyen bir governance/DLP sistemi kurdular. Tüm workflow'ları düzenli tarayıp hassas veri, açık kimlik bilgisi ve riskli entegrasyonları otomatik tespit ediyorlar.",
            },
          },
          {
            "@type": "Question",
            name: "n8n nedir?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "n8n, düğüm tabanlı görsel bir workflow otomasyon platformudur. API'ler, veritabanları ve yapay zeka modellerini birbirine bağlayarak iş süreçlerini kod yazmadan veya kısıtlı kod ile otomatikleştirmeyi sağlar; hem bulut hem self-hosted çalışabilir.",
            },
          },
          {
            "@type": "Question",
            name: "KOBİ'ler Trendyol'un yaklaşımından ne öğrenebilir?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ölçek değil, yaklaşım mesele. Küçük ekipler de aynı governance mantığını kurabilir: workflow envanteri tutmak, hassas verileri taramak ve otomasyonları otomasyonla denetlemek KOBİ'ler için de uygulanabilir.",
            },
          },
        ],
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
    title: "n8n vs Make Maliyet Karşılaştırması | Ali İlhan",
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

// ---- Static server ---------------------------------------------------------

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function safeDistPath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0] || "/");
  const normalized = decoded === "/" ? "/index.html" : decoded;
  const requested = resolve(DIST, `.${normalized}`);
  return requested.startsWith(DIST) ? requested : join(DIST, "index.html");
}

async function existingFile(pathname) {
  try {
    const info = await stat(pathname);
    if (info.isFile()) return pathname;
    if (info.isDirectory()) {
      const nestedIndex = join(pathname, "index.html");
      const nestedInfo = await stat(nestedIndex);
      return nestedInfo.isFile() ? nestedIndex : null;
    }
    return null;
  } catch {
    return null;
  }
}

function createDistServer(shellHtml) {
  const server = createServer(async (req, res) => {
    const requested = safeDistPath(req.url || "/");
    const asset = await existingFile(requested);
    if (!asset || asset.endsWith("index.html")) {
      res.writeHead(200, { "content-type": MIME_TYPES[".html"] });
      res.end(shellHtml);
      return;
    }
    const contentType = MIME_TYPES[extname(asset)] || "application/octet-stream";
    res.writeHead(200, { "content-type": contentType });
    createReadStream(asset).pipe(res);
  });

  return new Promise((resolveServer, rejectServer) => {
    server.once("error", rejectServer);
    server.listen(PORT, HOST, () => {
      console.log(`[prerender] serving dist at http://${HOST}:${PORT}`);
      resolveServer(server);
    });
  });
}

// ---- Browser prerender -----------------------------------------------------

async function launchBrowser() {
  const executablePath = await chromium.executablePath();
  console.log(`[prerender] launching Chromium: ${executablePath}`);

  return puppeteer.launch({
    args: [
      ...chromium.args,
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--no-sandbox",
      "--disable-setuid-sandbox",
    ],
    defaultViewport: { width: 1280, height: 1800 },
    executablePath,
    headless: chromium.headless,
  });
}

// Wait until React has put real content into #root. We do not depend on
// Helmet tags here: pages without a <Helmet> block (e.g. the home page) made
// the old canonical-based wait time out and dropped every route to fallback.
async function waitForRenderedContent(page) {
  await page.waitForFunction(
    () => {
      const root = document.getElementById("root");
      return Boolean(root && root.innerText && root.innerText.trim().length > 200);
    },
    { timeout: 30000 },
  );
}

async function renderRoute(browser, route) {
  const page = await browser.newPage();

  // Only load the site's own files. Analytics, fonts and the Page Agent widget
  // are skipped so they are not baked into the HTML (they load normally for
  // real visitors from index.html) and cannot keep the network busy.
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const url = req.url();
    if (url.startsWith(`http://${HOST}:${PORT}`) || url.startsWith("data:") || url.startsWith("blob:")) {
      req.continue();
    } else {
      req.abort();
    }
  });
  page.on("console", (message) => {
    const type = message.type();
    if (type === "error") {
      if (!message.text().includes("net::ERR_FAILED")) console.log(`[prerender:${route.path}] ${type}: ${message.text()}`);
    }
  });

  const url = `http://${HOST}:${PORT}${route.path}`;
  console.log(`[prerender] rendering ${route.path}`);
  try {
    // "load" instead of "networkidle0": some 3D demo pages keep the network
    // busy forever. Readiness is decided by waitForRenderedContent below.
    await page.goto(url, { waitUntil: "load", timeout: 60000 });
    await waitForRenderedContent(page);
    // Let lazy sections / effects settle briefly.
    await new Promise((r) => setTimeout(r, 1500));
    return await page.$eval("#root", (el) => el.innerHTML);
  } finally {
    await page.close();
  }
}

function injectRoot(baseHtml, rootHtml) {
  return baseHtml.replace(
    /<div id="root"><\/div>/,
    () => `<div id="root">${rootHtml}</div>`,
  );
}

// ---- Fallback head rewriting ----------------------------------------------

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHead(route, { includeJsonLd = true } = {}) {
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
  if (includeJsonLd) {
    for (const obj of jsonLd) {
      // JSON.stringify escapes </script correctly enough — but be safe.
      const json = JSON.stringify(obj).replace(/</g, "\\u003c");
      tags.push(`<script type="application/ld+json">${json}</script>`);
    }
  }
  return tags.join("\n    ");
}

function rewriteHtml(baseHtml, route, options = {}) {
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

  const injected = `\n    ${buildHead(route, options)}\n  </head>`;
  html = html.replace(/<\/head>/i, injected);
  return html;
}

function outputPathFor(path) {
  const clean = path.replace(/^\/+/, "").replace(/\/+$/, "");
  return join(DIST, clean, "index.html");
}

async function main() {
  // Read the untouched SPA shell once, before anything in dist/ is overwritten.
  const base = await readFile(join(DIST, "index.html"), "utf8");
  if (!base.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html has no empty <div id="root"></div>');
  }

  const server = await createDistServer(base);
  const results = [];
  let browser;
  let rendered = 0;

  try {
    try {
      browser = await launchBrowser();
    } catch (err) {
      console.error("[prerender] could not launch Chromium:", err);
    }

    for (const route of ROUTES) {
      let html;
      if (browser) {
        try {
          const rootHtml = await renderRoute(browser, route);
          html = rewriteHtml(injectRoot(base, rootHtml), route);
          rendered += 1;
          console.log(`[prerender] ${route.path}: ${rootHtml.length} chars of body HTML`);
        } catch (err) {
          console.error(`[prerender] ${route.path} failed, using head-only fallback:`, err.message);
        }
      }
      if (!html) html = rewriteHtml(base, route);
      results.push({ route, html });
    }
  } finally {
    if (browser) await browser.close();
    await new Promise((resolveClose) => server.close(resolveClose));
  }

  // Write only after every route is rendered, so the dev server kept serving
  // the clean shell the whole time.
  for (const { route, html } of results) {
    const out = outputPathFor(route.path);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html, "utf8");
    console.log(`[prerender] wrote ${out}`);
  }

  console.log(`[prerender] done — ${rendered}/${ROUTES.length} route(s) rendered with body content`);
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  process.exit(1);
});
