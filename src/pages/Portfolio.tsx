import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Zap, TrendingUp, Eye, BarChart3, Settings, MessageSquare, Video, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const portfolioSections = [
  {
    id: 1,
    title: "Creative Intelligence & Ads Analysis Systems",
    icon: Zap,
    purpose: "Reklam kreatiflerini tahmine değil, veriye dayalı analiz etmek.",
    projects: [
      {
        name: "TikTok Creative Intelligence System",
        features: [
          "TikTok Ads Library otomatik tarama",
          "Anahtar kelime bazlı reklam yakalama",
          "Kreatif cover indirme",
          "AI ile hook, ürün netliği ve iyileştirme önerisi analizi",
          "Excel / CSV çıktısı (yaş, cinsiyet, yayın süresi vb.)"
        ]
      },
      {
        name: "TikTok Ads Library Downloader",
        features: [
          "Kategori / marka / kelime bazlı veri çekimi",
          "Ham JSON ve ayrıştırılmış veri",
          "n8n & Python entegrasyonuna hazır yapı"
        ]
      }
    ],
    users: "Ajanslar, media buyer'lar, e-ticaret markaları"
  },
  {
    id: 2,
    title: "E-Ticaret & Rakip Analizi Otomasyonları",
    icon: TrendingUp,
    purpose: "Rakipleri manuel gezmek yerine tek çalıştırmada tam görünürlük.",
    projects: [
      {
        name: "Shopify Rakip Mağaza Tarama Sistemi",
        features: [
          "Ürünler, fiyatlar, açıklamalar, kategoriler",
          "İndirim ve fiyat stratejisi analizi",
          "Tüm veriler CSV olarak dışa aktarım",
          "AI destekli stratejik özet"
        ]
      }
    ],
    insight: "\"Ucuz mu, pahalı mı?\" → tahmin değil, net veri"
  },
  {
    id: 3,
    title: "Social Media Intelligence & Monitoring",
    icon: Eye,
    purpose: "Rakiplerin ve trendlerin anlık takibi.",
    projects: [
      {
        name: "Rakip Sosyal Medya Takip Otomasyonu",
        features: [
          "Instagram, TikTok, X, Google içerikleri",
          "Günlük otomatik veri çekimi",
          "Beğeni, yorum, izlenme, açıklama, tarih kolonları",
          "Yeni paylaşım anında görünürlük"
        ]
      },
      {
        name: "Hesap Bazlı Sosyal Medya Çekim Aracı",
        features: [
          "RapidAPI entegrasyonu",
          "Google Sheets'e düzenli veri aktarımı",
          "Son 7 gün filtreleme"
        ]
      },
      {
        name: "Çoklu Platform Arama Motoru",
        features: [
          "Twitter, Reddit, YouTube, Google, TikTok, Facebook",
          "Tek kelimeyle tüm platform taraması",
          "Otomatik Sheets kaydı",
          "Düşük maliyetli, ölçeklenebilir yapı"
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Growth & Marketing Reporting Systems",
    icon: BarChart3,
    purpose: "Manuel raporlamayı tamamen ortadan kaldırmak.",
    projects: [
      {
        name: "Meta Ads Performans Karşılaştırma Sistemi",
        features: [
          "Son 7 gün vs geçen yıl aynı dönem",
          "CTR, ROAS, conversions, spend vb.",
          "Otomatik e-posta raporu"
        ]
      },
      {
        name: "Google Analytics Rapor Otomasyonu",
        features: []
      },
      {
        name: "Microsoft Clarity Rapor Otomasyonu",
        features: []
      }
    ],
    insight: "Haftalık kontrol → tam otomatik, zaman kazandıran sistem"
  },
  {
    id: 5,
    title: "Internal Ops & Utility Automation",
    icon: Settings,
    purpose: "Küçük ama kritik operasyonel riskleri sıfıra indirmek.",
    projects: [
      {
        name: "API Check + Sheets + Gmail Workflow",
        features: [
          "Veri varsa Sheet'e yaz",
          "Veri yoksa mail gönder",
          "Tam otomatik scheduler"
        ]
      },
      {
        name: "Domain Takip Otomasyonu",
        features: [
          "Günlük kontrol",
          "30 gün kala uyarı",
          "Manuel tarih veya Whois API opsiyonu"
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Sales & Outbound Automation",
    icon: MessageSquare,
    purpose: "Kişiselleştirilmiş outreach'i hızlandırmak (ban riski olmadan).",
    projects: [
      {
        name: "LinkedIn DM Personalization Chrome Extension",
        features: [
          "Profil verilerini otomatik çekme",
          "AI ile kişiye özel mesaj üretimi",
          "Manuel gönderim → sıfır risk",
          "Outbound süreçlerinde ciddi zaman tasarrufu"
        ]
      }
    ]
  },
  {
    id: 7,
    title: "AI Content & UGC Systems",
    icon: Video,
    purpose: "AI destekli içerik üretimi.",
    projects: [
      {
        name: "UGC Video Generator",
        features: [
          "Prompt + şablon bazlı AI video üretimi",
          "Reklam & sosyal medya odaklı kullanım"
        ]
      }
    ]
  },
  {
    id: 8,
    title: "Lead Scraper",
    icon: MapPin,
    purpose: "Potansiyel müşteri verilerini otomatik toplama.",
    projects: [
      {
        name: "Google Maps & LinkedIn Data Scraper",
        features: [
          "Google Maps üzerinden işletme verisi çekimi",
          "LinkedIn üzerinden profil ve şirket verisi",
          "Email bulma ve lead listesi oluşturma"
        ]
      }
    ]
  }
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="container mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" className="gap-2 hover:bg-primary/10 hover:text-primary">
                <ArrowLeft className="w-4 h-4" />
                Ana Sayfa
              </Button>
            </Link>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Portföyüm
            </h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.1),transparent_50%)]" />
        
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 text-sm px-4 py-2">
            n8n Otomasyon Projeleri
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Workflow Portföyüm
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Manuel işleri otomasyona dönüştüren, veri odaklı çözümler. 
            Her proje gerçek ihtiyaçlardan doğdu, gerçek sonuçlar üretti.
          </p>
        </div>
      </section>

      {/* Portfolio Sections */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl space-y-12">
          {portfolioSections.map((section, sectionIndex) => {
            const IconComponent = section.icon;
            return (
              <Card 
                key={section.id}
                className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 animate-fade-in overflow-hidden relative group"
                style={{ animationDelay: `${sectionIndex * 0.1}s` }}
              >
                {/* Background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Section Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 group-hover:from-primary/30 group-hover:to-accent/20 transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="text-xs border-primary/40 text-primary">
                          #{section.id}
                        </Badge>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {section.title}
                      </h3>
                      <p className="text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <strong>Amaç:</strong> {section.purpose}
                      </p>
                    </div>
                  </div>

                  {/* Projects */}
                  <div className="space-y-6 ml-0 md:ml-14">
                    {section.projects.map((project, projectIndex) => (
                      <div 
                        key={projectIndex}
                        className="relative pl-6 border-l-2 border-primary/30 hover:border-primary transition-colors"
                      >
                        <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-primary" />
                        <h4 className="text-lg font-semibold text-foreground mb-3">
                          {project.name}
                        </h4>
                        {project.features.length > 0 && (
                          <ul className="space-y-2">
                            {project.features.map((feature, featureIndex) => (
                              <li 
                                key={featureIndex}
                                className="flex items-start gap-3 text-muted-foreground"
                              >
                                <span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Users or Insight */}
                  {(section.users || section.insight) && (
                    <div className="mt-6 ml-0 md:ml-14 pt-4 border-t border-border/50">
                      {section.users && (
                        <div className="flex items-center gap-2 text-sm">
                          <Badge className="bg-accent/20 text-accent border-accent/30">
                            Kullananlar
                          </Badge>
                          <span className="text-muted-foreground">{section.users}</span>
                        </div>
                      )}
                      {section.insight && (
                        <div className="flex items-center gap-2">
                          <Badge className="bg-primary/20 text-primary border-primary/30">
                            Kazanım
                          </Badge>
                          <span className="text-foreground font-medium italic">
                            {section.insight}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <Card className="p-8 bg-gradient-to-br from-primary/10 via-card to-accent/10 border-primary/30">
            <h3 className="text-2xl font-bold mb-4">Projeniz için otomasyon çözümü mü arıyorsunuz?</h3>
            <p className="text-muted-foreground mb-6">
              İhtiyaçlarınıza özel n8n workflow'ları geliştirelim.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/#contact">
                <Button size="lg" className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow">
                  <MessageSquare className="w-5 h-5" />
                  İletişime Geç
                </Button>
              </Link>
              <Link to="/">
                <Button variant="outline" size="lg" className="gap-2 hover:border-primary hover:bg-primary/10">
                  <ArrowLeft className="w-4 h-4" />
                  Ana Sayfaya Dön
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
