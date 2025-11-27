import { Card } from "@/components/ui/card";
import { Code2, Brain, Rocket, Users } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "No-code, low-code ve geleneksel programlama dillerinde uzmanlaşmış çözümler"
    },
    {
      icon: Brain,
      title: "AI & Automation",
      description: "Yapay zeka ve otomasyon sistemleri ile iş süreçlerini optimize etme"
    },
    {
      icon: Rocket,
      title: "Entrepreneurship",
      description: "Pinyto ve TFtrip gibi başarılı girişimlerin kurucu ortağı"
    },
    {
      icon: Users,
      title: "Community Impact",
      description: "140K+ YouTube izlenme, 500+ Udemy öğrencisi ile bilgi paylaşımı"
    }
  ];

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Hakkımda
          </h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-slide-up">
            <p className="text-lg text-muted-foreground leading-relaxed">
              2017 yılında Ege Üniversitesi Coğrafya bölümünden mezun olduktan sonra, 
              İçişleri Bakanlığı ve ASELSAN ortak CBS projesinde teknik uzman ve yönetici 
              olarak kariyerime başladım.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Özel sektörde yazılım geliştirme süreçlerine geçtikten sonra, mobil uygulama 
              geliştirme ve no-code platformları (Adalo, FlutterFlow, Bubble) üzerine 
              yoğunlaştım. Sadece arayüz tasarımı değil, veritabanı tasarımı, API 
              entegrasyonları ve iş akışı optimizasyonu konularında da derinleştim.
            </p>
            <p className="text-lg text-primary font-semibold leading-relaxed">
              Son yıllarda yapay zeka ve otomasyon çözümleri geliştirerek iş akışlarını 
              daha verimli, akıllı ve ölçeklenebilir hale getirmeye odaklanıyorum.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
            {highlights.map((item, index) => (
              <Card 
                key={index} 
                className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow group"
              >
                <item.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
