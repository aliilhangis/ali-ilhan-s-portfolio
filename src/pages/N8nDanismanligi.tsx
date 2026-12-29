import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ChevronRight, Phone, Users, Webhook, ShoppingCart, Bot, Wrench, ShieldCheck, Check, type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ICERIK from "@/data/danismanlik.json";

// Head tags and JSON-LD for this page are also defined in scripts/prerender.mjs
// (the crawler-visible HTML). Keep the two in sync.
const URL = "https://www.aliilhan.com.tr/n8n-danismanligi";
const PAGE_TITLE = "n8n Danışmanlığı ve Entegrasyon Hizmeti | Ali İlhan";
const DESCRIPTION =
  "n8n entegrasyon hizmeti ve danışmanlık: CRM, ERP, e-ticaret, WhatsApp ve API bağlantıları, AI agent, bakım. Ücretsiz 15 dk görüşme.";
const CALENDLY = "https://calendly.com/aliilhann/new-meeting";

const IKONLAR: Record<string, LucideIcon> = {
  "crm-entegrasyonu": Users,
  "webhook-api": Webhook,
  "e-ticaret-otomasyonu": ShoppingCart,
  "ai-agent": Bot,
  "bakim-destek": Wrench,
  "kvkk-veri-guvenligi": ShieldCheck,
};

const baglantilar = [
  { sistem: "HubSpot, Zoho CRM, Salesforce, Pipedrive", yontem: "n8n'in hazır bağlantısıyla" },
  { sistem: "Shopify, WooCommerce", yontem: "n8n'in hazır bağlantısıyla" },
  { sistem: "Trendyol gibi pazaryerleri", yontem: "Satıcı API'siyle" },
  { sistem: "ERP ve muhasebe programları", yontem: "API, veritabanı veya Excel/CSV aktarımıyla" },
  { sistem: "WhatsApp, e-posta, Slack", yontem: "Hazır bağlantı veya API ile" },
  { sistem: "Google Sheets, PostgreSQL, Supabase", yontem: "n8n'in hazır bağlantısıyla" },
];

const teslim = [
  { baslik: "Çalışan iş akışları", metin: "Kendi n8n hesabınızda veya sunucunuzda, sizin adınıza kurulu." },
  { baslik: "Hata bildirimi", metin: "Bir adım durduğunda kime, nereden haber gideceği ayarlanmış." },
  { baslik: "Dokümantasyon", metin: "Her akışın ne yaptığı, nereye bağlandığı ve nasıl değiştirileceği yazılı." },
  { baslik: "Ekip eğitimi", metin: "Basit değişiklikleri kendiniz yapabilmeniz için uygulamalı anlatım." },
];

const linkClass = "text-primary hover:underline";
const h2Class = "text-2xl md:text-3xl font-bold text-foreground mb-4";

const GorusmeButonu = () => (
  <Button size="lg" asChild className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow">
    <a href={CALENDLY} target="_blank" rel="noopener noreferrer">
      <Phone className="w-4 h-4" />
      Ücretsiz 15 dk Görüşme
    </a>
  </Button>
);

const N8nDanismanligi = () => {
  // Client-side navigation keeps the old scroll position; start at the top.
  useEffect(() => {
    const { hash } = window.location;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
  <>
    <Helmet>
      <title>{PAGE_TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <link rel="canonical" href={URL} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={URL} />
      <meta property="og:title" content={PAGE_TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
    </Helmet>

    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-4xl px-4 pt-24 pb-20 space-y-16">
        <header>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Ana Sayfa</Link></li>
              <li><ChevronRight className="w-3 h-3" /></li>
              <li className="text-foreground">n8n Danışmanlığı</li>
            </ol>
          </nav>
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Hizmet</Badge>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-foreground">
            KOBİ'ler için n8n danışmanlığı ve entegrasyon hizmeti
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Ekibinizin her gün elle yaptığı işleri n8n üzerinde çalışan iş akışlarına dönüştürüyorum: CRM entegrasyonu,
            webhook ve API bağlantıları, e-ticaret otomasyonu, AI agent, bakım ve KVKK'ya dikkat eden kurulum.
            İzmir merkezliyim, Türkiye'deki işletmelerle çalışıyorum.
          </p>
          <GorusmeButonu />
        </header>

        <section>
          <h2 className={h2Class}>Hangi hizmet hangi sorunu çözer?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border/50">
              <thead>
                <tr className="bg-primary/10 text-left">
                  <th className="p-3 text-foreground font-semibold">Hizmet</th>
                  <th className="p-3 text-foreground font-semibold">Ne işe yarar?</th>
                </tr>
              </thead>
              <tbody>
                {ICERIK.hizmetler.map((h) => (
                  <tr key={h.id} className="border-t border-border/50">
                    <td className="p-3 font-medium align-top">
                      <a href={`#${h.id}`} className={linkClass}>{h.baslik}</a>
                    </td>
                    <td className="p-3 text-muted-foreground">{h.ozet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Aşağıdaki işletme örnekleri, hizmetin nasıl uygulandığını anlatan temsili senaryolardır.
          </p>
        </section>

        <section id="n8n-entegrasyon-hizmeti" className="scroll-mt-24">
          <h2 className={h2Class}>n8n entegrasyon hizmeti: hangi sistemler bağlanır?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            n8n entegrasyon hizmeti, kullandığınız programların birbirine elle veri taşımadan bağlanmasıdır. Yöntemi
            programın neye izin verdiği belirler.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border/50">
              <thead>
                <tr className="bg-primary/10 text-left">
                  <th className="p-3 text-foreground font-semibold">Sistem</th>
                  <th className="p-3 text-foreground font-semibold">Nasıl bağlanır?</th>
                </tr>
              </thead>
              <tbody>
                {baglantilar.map((b) => (
                  <tr key={b.sistem} className="border-t border-border/50">
                    <td className="p-3 font-medium align-top text-foreground">{b.sistem}</td>
                    <td className="p-3 text-muted-foreground">{b.yontem}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground leading-relaxed mt-6">
            Programınız listede yoksa ilk görüşmede adını söyleyin. API'si veya dışa aktarımı olup olmadığına bakar,
            bağlanamıyorsa bunu baştan söylerim.
          </p>
        </section>

        {ICERIK.hizmetler.map((h) => {
          const Icon = IKONLAR[h.id];
          return (
            <section key={h.id} id={h.id} className="scroll-mt-24">
              <h2 className={`${h2Class} flex items-center gap-3`}>
                <Icon className="w-7 h-7 text-primary flex-shrink-0" />
                {h.baslik}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{h.metin}</p>
              <h3 className="font-bold text-foreground mb-3">Kapsamdaki işler</h3>
              <ul className="space-y-2 text-muted-foreground mb-6">
                {h.isler.map((is) => (
                  <li key={is} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <span>{is}</span>
                  </li>
                ))}
              </ul>
              <Card className="p-5 border-primary/20 bg-primary/5">
                <h3 className="font-bold text-foreground mb-2">Örnek senaryo</h3>
                <p className="text-muted-foreground leading-relaxed">{h.ornek}</p>
              </Card>
              {h.id === "crm-entegrasyonu" && (
                <p className="text-muted-foreground mt-4">
                  Çalışan örnek: <Link to="/automations/lead-enrichment" className={linkClass}>Lead Enrichment iş akışı</Link>
                </p>
              )}
              {h.id === "ai-agent" && (
                <p className="text-muted-foreground mt-4">
                  Çalışan örnek: <Link to="/automations/ai-chatbot" className={linkClass}>belge destekli AI Chatbot</Link>
                </p>
              )}
              {h.id === "kvkk-veri-guvenligi" && (
                <p className="text-muted-foreground mt-4">
                  Kendi sunucunuzda kurulum için:{" "}
                  <Link to="/blog/n8n-self-hosted-kurulum-rehberi" className={linkClass}>n8n self-hosted kurulum rehberi</Link>
                </p>
              )}
            </section>
          );
        })}

        <section>
          <h2 className={h2Class}>Proje sonunda elinizde ne olur?</h2>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {teslim.map((t) => (
              <div key={t.baslik}>
                <dt className="font-bold text-foreground mb-1">{t.baslik}</dt>
                <dd className="text-muted-foreground leading-relaxed">{t.metin}</dd>
              </div>
            ))}
          </dl>
          <p className="text-muted-foreground leading-relaxed mt-6">
            Keşif görüşmesinden canlıya almaya kadar izlediğim adımları{" "}
            <Link to="/blog/n8n-otomasyon-danismani-ne-yapar" className={linkClass}>n8n otomasyon danışmanı ne yapar</Link>{" "}
            yazısında anlattım.
          </p>
        </section>

        <section>
          <h2 className={h2Class}>n8n ne zaman doğru seçim değildir?</h2>
          <p className="text-muted-foreground leading-relaxed">
            Ayda birkaç kez yapılan ve on dakika süren bir işi otomatikleştirmek çoğu zaman masrafını çıkarmaz. Kullandığınız
            program aynı işi kendi ayarlarından yapabiliyorsa araya n8n koymak gereksizdir. Süreç her hafta değişiyorsa önce
            sürecin oturması gerekir. İlk görüşmede böyle bir durum görürsem bunu söylerim.
          </p>
        </section>

        <section>
          <h2 className={h2Class}>Sık sorulan sorular</h2>
          <div className="divide-y divide-border/50">
            {ICERIK.sss.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <Card className="p-6 md:p-8 border-primary/30 bg-primary/5">
          <h2 className="text-xl font-bold text-foreground mb-2">En çok zaman alan işinizi konuşalım</h2>
          <p className="text-muted-foreground mb-5">
            15 dakikalık ücretsiz görüşmede süreci anlatın, otomatikleştirmeye değip değmediğine birlikte bakalım.
          </p>
          <GorusmeButonu />
          <p className="text-sm text-muted-foreground leading-relaxed mt-6 pt-5 border-t border-border/50">
            <Link to="/" className={linkClass}>Ali İlhan</Link>, İzmir merkezli n8n ve yapay zeka otomasyon danışmanıdır.
            GoIT Türkiye AI Automator programında mentorluk yapıyor. Diğer işleri için{" "}
            <Link to="/portfolio" className={linkClass}>portföye</Link> bakabilirsiniz.
          </p>
        </Card>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  </>
  );
};

export default N8nDanismanligi;
