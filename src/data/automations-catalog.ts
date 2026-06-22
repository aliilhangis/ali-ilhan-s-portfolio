import { Bot, Database, Activity, Users, Plug, type LucideIcon } from "lucide-react";

export type AutomationItem = {
  title: string;
  description: string;
  href?: string; // if undefined => coming soon
  badge?: "POPULAR" | "NEW";
  intents: IntentId[];
};

export type IntentId = "automate" | "integrate" | "monitor" | "enrich" | "notify";

export type AutomationCategory = {
  id: string;
  label: string;
  tagline: string;
  icon: LucideIcon;
  items: AutomationItem[];
};

export const INTENTS: { id: IntentId; label: string }[] = [
  { id: "automate", label: "Otomatikleştir" },
  { id: "integrate", label: "Entegre Et" },
  { id: "monitor", label: "İzle" },
  { id: "enrich", label: "Zenginleştir" },
  { id: "notify", label: "Bildir" },
];

export const AUTOMATION_CATEGORIES: AutomationCategory[] = [
  {
    id: "ai-chatbot",
    label: "AI & Chatbot",
    tagline: "Konuşan ajanlar",
    icon: Bot,
    items: [
      {
        title: "AI Chatbot — PDF & Belge",
        description: "Claude Sonnet ile belge bağlamlı asistan",
        href: "/automations/ai-chatbot",
        badge: "POPULAR",
        intents: ["automate", "enrich"],
      },
      { title: "WhatsApp AI Bot", description: "WhatsApp üzerinden AI asistan", intents: ["automate", "integrate"] },
      { title: "Voice AI Agent", description: "Sesli arama yapan AI ajan", intents: ["automate"] },
    ],
  },
  {
    id: "scraping",
    label: "Veri & Scraping",
    tagline: "Web'den veri çek",
    icon: Database,
    items: [
      {
        title: "Social Media Scraper",
        description: "IG, TikTok, X & Google paralel çekim",
        href: "/automations/social-media-scraper",
        badge: "NEW",
        intents: ["enrich", "integrate"],
      },
      { title: "Google News Tracker", description: "Anahtar kelime bazlı haber takibi", intents: ["monitor", "notify"] },
      { title: "Competitor Price Tracker", description: "Rakip fiyatlarını otomatik takip", intents: ["monitor", "enrich"] },
    ],
  },
  {
    id: "monitoring",
    label: "Monitoring",
    tagline: "7/24 kontrol",
    icon: Activity,
    items: [
      {
        title: "Website Uptime Checker",
        description: "12 saatte bir, çökünce anında bildirim",
        href: "/automations/website-checker",
        intents: ["monitor", "notify"],
      },
      { title: "API Health Monitor", description: "Endpoint cevap süresi & status takip", intents: ["monitor", "notify"] },
      { title: "SEO Rank Tracker", description: "Anahtar kelime sıralaması izleme", intents: ["monitor", "enrich"] },
    ],
  },
  {
    id: "lead-gen",
    label: "Lead Gen & B2B",
    tagline: "Müşteri bul, zenginleştir",
    icon: Users,
    items: [
      {
        title: "Lead Enrichment — Firecrawl + Claude",
        description: "Domain'den 19 iş sinyali çıkar",
        href: "/automations/lead-enrichment",
        badge: "POPULAR",
        intents: ["enrich", "automate"],
      },
      { title: "Email Finder", description: "İsim + domain → doğrulanmış email", intents: ["enrich"] },
      { title: "CRM Auto-Fill", description: "Form → CRM'e zengin lead aktarımı", intents: ["automate", "integrate"] },
    ],
  },
  {
    id: "integration",
    label: "Entegrasyon",
    tagline: "Sistemleri bağla",
    icon: Plug,
    items: [
      { title: "Zapier ↔ n8n Bridge", description: "İki platform arasında köprü kur", intents: ["integrate"] },
      { title: "Notion Sync", description: "Notion ↔ DB / Sheets çift yönlü", intents: ["integrate", "automate"] },
      { title: "Sheets ↔ Database", description: "Google Sheets'i DB gibi kullan", intents: ["integrate"] },
    ],
  },
];