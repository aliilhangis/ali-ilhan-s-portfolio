import { Card } from "@/components/ui/card";
import { Trophy, Users, Youtube, GraduationCap, Smartphone } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: Smartphone,
      number: "10,000+",
      label: "Mobil Uygulama Kullanıcısı",
      description: "No-code platformlarda geliştirilen uygulamalar"
    },
    {
      icon: Youtube,
      number: "140,000+",
      label: "YouTube Görüntüleme",
      description: "Eğitim içerikleri ile bilgi paylaşımı"
    },
    {
      icon: GraduationCap,
      number: "500+",
      label: "Udemy Öğrencisi",
      description: "Online kurslar ile eğitim verme"
    },
    {
      icon: Trophy,
      number: "3",
      label: "Başarılı Girişim",
      description: "Kurucu ortak olarak yer aldığı projeler"
    },
    {
      icon: Users,
      number: "10+",
      label: "Yıl Deneyim",
      description: "GIS, yazılım ve AI alanlarında"
    }
  ];

  return (
    <section id="achievements" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Başarılar
          </h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <Card 
              key={index} 
              className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow group text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
                <achievement.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {achievement.number}
              </div>
              <div className="text-lg font-semibold text-foreground mb-2">
                {achievement.label}
              </div>
              <p className="text-sm text-muted-foreground">
                {achievement.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
