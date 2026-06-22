## Mega Menu Navigation — Plan

Softomate Solutions tarzı çok sütunlu mega menu yapısını siteye uyarlayacağız. Mevcut n8n turuncu/amber paleti korunacak, sadece navigasyon mimarisi değişecek.

---

### 1. Yeni Navigasyon Yapısı (Üst Bar)

```text
[Logo]   Anasayfa   Otomasyonlar ▾   Portföy ▾   Blog   Hakkımda    [İletişime Geç]
```

`Otomasyonlar` ve `Portföy` hover/click ile mega panel açar. Diğerleri normal link.

---

### 2. "Otomasyonlar" Mega Panel — Detaylı Yapı

**Üst bölge:**
- Sol: Kategori filtre tab'ları → `Tümü | AI & Chatbot | Veri & Scraping | Monitoring | Lead Gen | Entegrasyon`
- Sağ: "Aradığım çözüm:" chip'leri → `Otomatikleştir | Entegre Et | İzle | Zenginleştir | Bildir`
- En sağ: küçük arama input'u (`Otomasyon ara...`)

**Orta — 5 sütunlu grid (kategorize):**

```text
┌─────────────────┬─────────────────┬─────────────────┬─────────────────┬─────────────────┐
│ AI & CHATBOT    │ VERİ & SCRAPING │ MONITORING      │ LEAD GEN & B2B  │ ENTEGRASYON     │
│ Konuşan ajanlar │ Web'den veri    │ 7/24 kontrol    │ Müşteri bulma   │ Sistemleri bağla│
├─────────────────┼─────────────────┼─────────────────┼─────────────────┼─────────────────┤
│ AI Chatbot      │ Social Media    │ Website         │ Lead Enrichment │ (Yakında)       │
│ [POPULAR]       │ Scraper [NEW]   │ Uptime Checker  │ Firecrawl+Claude│ Zapier Bridge   │
│                 │                 │                 │ [POPULAR]       │                 │
│ WhatsApp Bot    │ Google News     │ API Health      │ Email Finder    │ Notion Sync     │
│ (Yakında)       │ Tracker         │ Monitor         │ (Yakında)       │ (Yakında)       │
│                 │ (Yakında)       │ (Yakında)       │                 │                 │
│ Voice AI Agent  │ Competitor      │ SEO Rank        │ CRM Auto-Fill   │ Sheets ↔ DB     │
│ (Yakında)       │ Price Tracker   │ Tracker         │ (Yakında)       │ (Yakında)       │
│                 │ (Yakında)       │ (Yakında)       │                 │                 │
└─────────────────┴─────────────────┴─────────────────┴─────────────────┴─────────────────┘
```

Aktif olanlar tıklanır, "Yakında" olanlar disabled görünür (gri + lock ikonu).

**Alt bölge (footer strip):**
- Sol: "Tüm canlı demoları gör →" (anasayfa #automations'a scroll)
- Sağ: "Özel otomasyon mu lazım? Konuşalım →" (Calendly)

---

### 3. "Portföy" Mega Panel — Basit 3 Sütun

```text
┌──────────────────┬──────────────────┬──────────────────┐
│ KATEGORİLER      │ ÖNE ÇIKAN İŞLER  │ MÜŞTERİLER       │
├──────────────────┼──────────────────┼──────────────────┤
│ AI Çözümleri     │ [Proje thumb 1]  │ Referanslar      │
│ Otomasyon        │ [Proje thumb 2]  │ Vaka Çalışmaları │
│ Entegrasyon      │ [Proje thumb 3]  │                  │
│ Tümünü Gör →     │                  │                  │
└──────────────────┴──────────────────┴──────────────────┘
```

---

### 4. Görsel/Etkileşim Davranışı

- **Desktop**: hover ile açılan tam genişlik (`max-w-7xl`) panel, üst bar altına yapışık. Backdrop blur + hafif border.
- **Animasyon**: fade + 4px slide-down (200ms). Kategori tab değişiminde sütun içerikleri crossfade.
- **Aktif kategori**: sol border + bg tint (`amber-500/10`), header text `text-amber-400`.
- **Kart hover**: yumuşak elevate + amber border glow (mevcut otomasyon kartlarındaki gibi).
- **Rozetler**: `POPULAR` (amber), `NEW` (yeşil), `Yakında` (zinc gri).
- **Mobil**: mega menu → fullscreen drawer + accordion (kategori başlıkları açılıp kapanır).

---

### 5. Teknik Detaylar

**Yeni dosyalar:**
- `src/components/MegaMenu.tsx` — ana mega menu container
- `src/components/mega-menu/AutomationsPanel.tsx` — Otomasyonlar paneli
- `src/components/mega-menu/PortfolioPanel.tsx` — Portföy paneli
- `src/data/automations-catalog.ts` — kategori + otomasyon listesi (single source of truth)

**Güncellenecek:**
- `src/components/Hero.tsx` veya `Index.tsx` içindeki top nav → `MegaMenu` ile değiştirilecek
- Mevcut shadcn `navigation-menu` primitive'i temel alınacak (zaten var)
- Hover state: Radix `NavigationMenu` built-in; mobilde `Sheet` kullanılacak

**Veri kaynağı (`automations-catalog.ts`):**
```ts
{
  categories: [
    { id: "ai-chatbot", label: "AI & Chatbot", icon: Bot, items: [...] },
    { id: "scraping",   label: "Veri & Scraping", icon: Database, items: [...] },
    ...
  ],
  intents: [
    { id: "automate", label: "Otomatikleştir", matchCategories: [...] },
    ...
  ]
}
```

Anasayfadaki `Automations.tsx` grid'i de aynı katalogdan beslenecek → tek yerden yönetim.

**Renk:** Mevcut `--amber-*` / `--orange-*` token'ları aynen; yeni token tanımlanmayacak.

---

### 6. Kapsam Dışı (Bu Sürümde Yok)

- Yeni otomasyon sayfası oluşturmak (sadece mevcut 4'üne link)
- Portföy paneli içeriklerini yeniden tasarlamak (sadece menu girişleri)
- Tema/renk değişikliği
- Search input'un fonksiyonel hale getirilmesi (görsel placeholder olarak kalır — sonraki sürümde aktif)

---

Onaylarsan implementasyona başlıyorum.