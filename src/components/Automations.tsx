import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Lock } from "lucide-react";
import { Link } from "react-router-dom";

const automations = [
  {
    slug: "ai-chatbot",
    title: "AI Chatbot — PDF & Belge Destekli",
    description:
      "Claude Sonnet 4.6 ile konuşan, belge bağlamını hatırlayan akıllı asistan otomasyonu.",
    tags: ["n8n", "Claude API", "Webhook"],
    active: true,
  },
  {
    slug: "social-media-scraper",
    title: "Hesap Bazlı Sosyal Medya Çekim Aracı",
    description:
      "Instagram, TikTok, Twitter ve Google'dan hedef hesabın içeriklerini çekip Google Sheets'e yazan paralel otomasyon.",
    tags: ["n8n", "RapidAPI", "Google Sheets", "Paralel"],
    active: true,
  },
  { slug: "soon-2", title: "Yakında", description: "", tags: [], active: false },
  {
    slug: "website-checker",
    title: "Website Uptime Checker",
    description:
      "Her 12 saatte otomatik çalışır, siteler çökerse anında bildirim gönderir.",
    tags: ["n8n", "Schedule", "HTTP", "IF Logic"],
    active: true,
  },
  {
    slug: "lead-enrichment",
    title: "Lead Enrichment — Firecrawl + Claude",
    description:
      "Şirket domain'ini gir, Claude 19 farklı iş sinyalini otomatik çıkarsın.",
    tags: ["n8n", "Firecrawl", "Claude API", "B2B"],
    active: true,
  },
  { slug: "soon-5", title: "Yakında", description: "", tags: [], active: false },
];

const Automations = () => {
  return (
    <section
      id="automations"
      className="relative py-24 px-4 overflow-hidden border-y border-primary/10"
      style={{ background: "radial-gradient(ellipse at top, hsl(24 95% 53% / 0.08), hsl(30 10% 5%) 60%)" }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--primary)/0.04)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Interactive Showcase
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Canlı Otomasyon Demoları
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Her workflow'a tıkla, nasıl çalıştığını 3D olarak gör.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {automations.map((a) =>
            a.active ? (
              <Link key={a.slug} to={`/automations/${a.slug}`} className="group">
                <Card className="h-full p-6 bg-card/60 backdrop-blur border-primary/20 hover:border-primary/60 hover:shadow-[0_0_40px_hsl(var(--primary)/0.25)] transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                      <Bot className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse" />
                      Canlı
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{a.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {a.tags.map((t) => (
                      <Badge key={t} variant="outline" className="text-xs border-primary/30 text-primary/90">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-primary hover:text-primary hover:bg-primary/10 group-hover:bg-primary/10"
                  >
                    Demoyu Gör
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Card>
              </Link>
            ) : (
              <Card
                key={a.slug}
                className="h-full p-6 bg-card/30 border-border/40 opacity-60 cursor-not-allowed relative overflow-hidden"
              >
                <div className="absolute inset-0 backdrop-blur-[2px] bg-background/20" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-muted/40 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <Badge variant="outline" className="border-muted-foreground/40 text-muted-foreground">
                      Yakında
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-muted-foreground mb-2">Yakında</h3>
                  <p className="text-sm text-muted-foreground/60">
                    Yeni bir otomasyon demosu üzerinde çalışıyorum.
                  </p>
                </div>
              </Card>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Automations;