import { Card } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "izyGrow",
      role: "Software Developer",
      period: "Haziran 2025 - Devam Ediyor",
      location: "İstanbul, Türkiye",
      description: "Yazılım geliştirme ve AI çözümlerinde aktif rol"
    },
    {
      company: "Pinyto",
      role: "Kurucu Ortak",
      period: "Ekim 2024 - Devam Ediyor",
      location: "İstanbul, Türkiye",
      description: "İnovatif teknoloji çözümleri geliştirme ve liderlik"
    },
    {
      company: "TFTrip",
      role: "Kurucu Ortak",
      period: "Aralık 2021 - Kasım 2024",
      location: "İstanbul, Türkiye",
      description: "No-code platformlar ile 10,000+ kullanıcılı mobil uygulamalar geliştirme, AI tabanlı müşteri segmentasyonu ve davranış analizi"
    },
    {
      company: "Innosa Bilişim Teknolojileri",
      role: "Yazılım Destek",
      period: "Şubat 2021 - Aralık 2021",
      location: "İzmir, Türkiye",
      description: "Yazılım projelerinde test ve destek"
    },
    {
      company: "Aliağa Belediyesi",
      role: "CBS Teknisyeni",
      period: "Eylül 2019 - Şubat 2021",
      location: "İzmir, Türkiye",
      description: "Coğrafi Bilgi Sistemleri projeleri yönetimi"
    },
    {
      company: "Başaran İleri Teknolojileri",
      role: "Proje Yöneticisi",
      period: "Mayıs 2018 - Eylül 2019",
      location: "Adıyaman, Türkiye",
      description: "CBS projeleri yönetimi, Agile metodolojileri ile ekip liderliği"
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Deneyim
          </h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className="relative pl-20 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-primary shadow-glow ring-4 ring-background" />
                
                <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow group">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                        <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>
                      <p className="text-primary font-semibold mb-1">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mb-3">{exp.location}</p>
                      <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
