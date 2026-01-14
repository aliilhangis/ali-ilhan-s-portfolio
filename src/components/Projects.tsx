import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, ShoppingBag, MapPin, Eye, Search, MessageSquare, Video, Sparkles, ArrowUpRight, type LucideIcon } from "lucide-react";

const Projects = () => {
  const templates: {
    title: string;
    description: string;
    tags: string[];
    category: string;
    link: string;
    icon: LucideIcon;
  }[] = [
    {
      title: "Maps & LinkedIn Data Scraper",
      description: "Google Maps ve LinkedIn'den otomatik veri çekme, email bulma ve lead listesi oluşturma otomasyonu.",
      tags: ["LinkedIn", "Google Maps", "Lead Gen", "Email"],
      category: "Scraping",
      link: "https://app.aliilhan.com.tr/",
      icon: MapPin
    },
    {
      title: "Rakip Analiz Otomasyonu",
      description: "Rakiplerinizin Instagram, TikTok, X ve Google içeriklerini otomatik çekin. Beğeni, yorum, izlenme verilerini düzenli tablolara aktarın.",
      tags: ["Sosyal Medya", "Rakip Analizi", "Otomasyon"],
      category: "Analiz",
      link: "https://aliilhann.gumroad.com/l/HesapBazliSosyalMedyacekimAraci",
      icon: Eye
    },
    {
      title: "Sosyal Medya Arama Aracı",
      description: "Tek kelimeyle Twitter, Reddit, YouTube, Google, TikTok ve Facebook'ta arama yapın. Tüm sonuçlar otomatik Google Sheets'e kaydedilsin.",
      tags: ["Arama", "Google Sheets", "Multi-Platform"],
      category: "Araştırma",
      link: "https://aliilhann.gumroad.com/l/sosyalmedyavericek",
      icon: Search
    },
    {
      title: "LinkedIn Smart DM Eklentisi",
      description: "Profil bilgilerini otomatik çekin, AI ile kişiselleştirilmiş mesajlar oluşturun. Manuel gönderim = sıfır ban riski.",
      tags: ["LinkedIn", "AI", "Outreach", "Sales"],
      category: "Satış",
      link: "https://aliilhann.gumroad.com/l/linkedinsmartdmeklentisi",
      icon: MessageSquare
    },
    {
      title: "TikTok Ads Library Scraper",
      description: "TikTok Ads Library'den kategori, marka veya anahtar kelimeye göre reklam verilerini tek tıkla indirin. n8n & Python entegrasyonuna hazır.",
      tags: ["TikTok", "Ads", "Scraping", "E-ticaret"],
      category: "Reklam",
      link: "https://aliilhann.gumroad.com/l/tiktoktoplureklamindirme",
      icon: Video
    },
    {
      title: "TikTok Creative Analyzer",
      description: "Anahtar kelimeye göre TikTok reklamlarını otomatik tarayın, görselleri indirin, AI ile analiz edin. Hedefleme, hook skoru ve iyileştirme önerileri.",
      tags: ["TikTok", "AI Analiz", "Creative", "Excel"],
      category: "Analiz",
      link: "https://aliilhann.gumroad.com/l/TikTokAdCreativeAnalyzer",
      icon: Sparkles
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            n8n Şablonları
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-4">
            Hazır workflow şablonları ile hemen başlayın
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-primary/80">
            <ArrowUpRight className="w-4 h-4" />
            <span>Kartlara tıklayarak detaylara ulaşın</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {templates.map((template, index) => {
            const IconComponent = template.icon;
            return (
              <a 
                key={index}
                href={template.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <Card 
                  className="p-6 h-full bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary transition-all duration-300 hover:shadow-glow hover:-translate-y-1 cursor-pointer relative overflow-hidden animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Clickable indicator */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-2 rounded-full bg-primary/20 text-primary">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 group-hover:from-primary/30 group-hover:to-accent/20 transition-all duration-300 group-hover:scale-110">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <Badge className="bg-primary/20 text-primary border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      {template.category}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300 pr-8">
                    {template.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                    {template.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex}
                        variant="outline"
                        className="text-xs border-primary/30 group-hover:border-primary/50 transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Bottom glow effect on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Card>
              </a>
            );
          })}
        </div>

        {/* Gumroad CTA */}
        <div className="text-center animate-fade-in">
          <Button 
            size="lg" 
            className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all text-lg px-8 group"
            asChild
          >
            <a href="https://aliilhann.gumroad.com/" target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="w-5 h-5" />
              Tüm Şablonları Gör
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
