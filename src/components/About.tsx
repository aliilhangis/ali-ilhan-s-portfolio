import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Workflow, Zap, Bot, Settings } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Workflow,
      title: "n8n Workflow Tasarımı",
      description: "Karmaşık iş süreçlerini görsel workflow'lara dönüştürme ve 400+ entegrasyon"
    },
    {
      icon: Zap,
      title: "Otomasyon Stratejisi",
      description: "İşletmenize özel otomasyon yol haritası ve süreç optimizasyonu"
    },
    {
      icon: Bot,
      title: "AI Entegrasyonu",
      description: "GPT, Claude ve diğer AI modellerini n8n workflow'larına entegre etme"
    },
    {
      icon: Settings,
      title: "Özel Çözümler",
      description: "Webhook, API ve custom node'larla tam özelleştirilmiş otomasyonlar"
    }
  ];

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            n8n ile Neler Yapabilirim?
          </h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-slide-up">
            <p className="text-lg text-muted-foreground leading-relaxed">
              <span className="text-primary font-semibold">n8n</span>, açık kaynaklı bir workflow otomasyon platformudur. 
              Yüzlerce uygulama ve servisi birbirine bağlayarak manuel işlerinizi otomatikleştirmenizi sağlar.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              E-posta otomasyonundan, CRM senkronizasyonuna, sosyal medya yönetiminden veri 
              işlemeye kadar her türlü iş akışını <span className="text-primary font-semibold">kod yazmadan</span> tasarlayabilirsiniz.
            </p>
            <p className="text-lg text-foreground font-semibold leading-relaxed">
              Ben de işletmenizin ihtiyaçlarına göre özel n8n workflow'ları tasarlıyor, 
              kurulum ve eğitim desteği veriyorum.
            </p>
            <Link to="/n8n-danismanligi" className="inline-block text-lg text-primary font-semibold hover:underline">
              n8n danışmanlığı hizmetinin kapsamı
            </Link>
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
