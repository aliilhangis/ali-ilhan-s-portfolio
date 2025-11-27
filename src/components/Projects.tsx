import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Code2 } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Pinyto",
      description: "İnovatif teknoloji çözümleri sunan girişim. AI ve otomasyon odaklı iş süreçleri optimizasyonu.",
      tags: ["AI", "Automation", "No-Code", "Business Solutions"],
      link: null,
      status: "Aktif"
    },
    {
      title: "TFtrip",
      description: "10,000+ kullanıcıya ulaşan turizm uygulaması. No-code platformlar ile geliştirilen mobil uygulama ve AI tabanlı müşteri segmentasyonu.",
      tags: ["Mobile App", "Adalo", "FlutterFlow", "AI Analytics"],
      link: null,
      status: "Tamamlandı"
    },
    {
      title: "CBS Web Mapping",
      description: "OpenLayers ve GeoServer kullanılarak geliştirilen interaktif web tabanlı CBS uygulaması. Coğrafi veri görselleştirme ve analiz.",
      tags: ["GIS", "OpenLayers", "GeoServer", "Web Mapping"],
      link: null,
      status: "Tamamlandı"
    },
    {
      title: "AI Müşteri Segmentasyonu",
      description: "Python ve machine learning ile kullanıcı segmentasyonu ve davranış analizi. Özelleştirilmiş pazarlama stratejileri geliştirilmesi.",
      tags: ["Python", "ML", "Clustering", "Data Analytics"],
      link: null,
      status: "Tamamlandı"
    },
    {
      title: "Chatbot Development",
      description: "NLP tabanlı chatbot'lar ve otomatik yanıt sistemleri. Müşteri hizmetleri ve iş süreçleri otomasyonu.",
      tags: ["NLP", "Chatbot", "N8N", "Automation"],
      link: null,
      status: "Devam Ediyor"
    },
    {
      title: "Dinamik Fiyatlandırma Modeli",
      description: "E-ticaret için veri analitiği ile dinamik fiyatlandırma stratejileri. Satış tahmini ve lead scoring.",
      tags: ["Data Analytics", "Pricing", "Forecasting", "E-commerce"],
      link: null,
      status: "Tamamlandı"
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Öne Çıkan Projeler
          </h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Code2 className="w-6 h-6 text-primary" />
                </div>
                <Badge 
                  variant={project.status === "Aktif" || project.status === "Devam Ediyor" ? "default" : "secondary"}
                  className={project.status === "Aktif" || project.status === "Devam Ediyor" ? "bg-primary/20 text-primary border-primary/30" : ""}
                >
                  {project.status}
                </Badge>
              </div>

              <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <Badge 
                    key={tagIndex}
                    variant="outline"
                    className="text-xs border-primary/30 hover:bg-primary/10"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              {project.link && (
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors text-sm font-semibold"
                >
                  Projeyi Gör
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
