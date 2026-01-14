import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Workflow, ShoppingBag } from "lucide-react";

const Projects = () => {
  const templates = [
    {
      title: "Maps & LinkedIn Data Scraper",
      description: "Google Maps ve LinkedIn'den otomatik veri çekme, email bulma ve lead listesi oluşturma otomasyonu.",
      tags: ["LinkedIn", "Google Maps", "Lead Gen", "Email"],
      category: "Scraping",
      link: "https://app.aliilhan.com.tr/"
    },
    {
      title: "Rakip Analiz Otomasyonu",
      description: "Rakiplerinizin Instagram, TikTok, X ve Google içeriklerini otomatik çekin. Beğeni, yorum, izlenme verilerini düzenli tablolara aktarın.",
      tags: ["Sosyal Medya", "Rakip Analizi", "Otomasyon"],
      category: "Analiz",
      link: "https://aliilhann.gumroad.com/l/HesapBazliSosyalMedyacekimAraci"
    },
    {
      title: "Sosyal Medya Arama Aracı",
      description: "Tek kelimeyle Twitter, Reddit, YouTube, Google, TikTok ve Facebook'ta arama yapın. Tüm sonuçlar otomatik Google Sheets'e kaydedilsin.",
      tags: ["Arama", "Google Sheets", "Multi-Platform"],
      category: "Araştırma",
      link: "https://aliilhann.gumroad.com/l/sosyalmedyavericek"
    },
    {
      title: "LinkedIn Smart DM Eklentisi",
      description: "Profil bilgilerini otomatik çekin, AI ile kişiselleştirilmiş mesajlar oluşturun. Manuel gönderim = sıfır ban riski.",
      tags: ["LinkedIn", "AI", "Outreach", "Sales"],
      category: "Satış",
      link: "https://aliilhann.gumroad.com/l/linkedinsmartdmeklentisi"
    },
    {
      title: "TikTok Ads Library Scraper",
      description: "TikTok Ads Library'den kategori, marka veya anahtar kelimeye göre reklam verilerini tek tıkla indirin. n8n & Python entegrasyonuna hazır.",
      tags: ["TikTok", "Ads", "Scraping", "E-ticaret"],
      category: "Reklam",
      link: "https://aliilhann.gumroad.com/l/tiktoktoplureklamindirme"
    },
    {
      title: "TikTok Creative Analyzer",
      description: "Anahtar kelimeye göre TikTok reklamlarını otomatik tarayın, görselleri indirin, AI ile analiz edin. Hedefleme, hook skoru ve iyileştirme önerileri.",
      tags: ["TikTok", "AI Analiz", "Creative", "Excel"],
      category: "Analiz",
      link: "https://aliilhann.gumroad.com/l/TikTokAdCreativeAnalyzer"
    }];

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
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {templates.map((template, index) => (
            template.link ? (
              <a 
                key={index}
                href={template.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card 
                  className="p-6 h-full bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow group animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Workflow className="w-6 h-6 text-primary" />
                    </div>
                    <Badge className="bg-primary/20 text-primary border-primary/30">
                      {template.category}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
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
                        className="text-xs border-primary/30 hover:bg-primary/10"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </a>
            ) : (
              <Card 
                key={index} 
                className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Workflow className="w-6 h-6 text-primary" />
                  </div>
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    {template.category}
                  </Badge>
                </div>

                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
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
                      className="text-xs border-primary/30 hover:bg-primary/10"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            )
          ))}
        </div>

        {/* Gumroad CTA */}
        <div className="text-center animate-fade-in">
          <Button 
            size="lg" 
            className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all text-lg px-8"
            asChild
          >
            <a href="https://aliilhann.gumroad.com/" target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="w-5 h-5" />
              Tüm Şablonları Gör
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
