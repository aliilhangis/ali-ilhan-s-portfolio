import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Github, Linkedin, Youtube, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

// vercel.json bu adresi n8n webhook'una iletir; n8n alan adı bazı ağlardan açılmıyor.
const CONTACT_WEBHOOK = "/api/iletisim";

const Contact = () => {
  const [formData, setFormData] = useState({ ad: "", soyad: "", email: "", sirket: "" });
  const [loading, setLoading] = useState(false);

  const formSchema = z.object({
    ad: z.string().trim().min(1, "Ad gerekli").max(50),
    soyad: z.string().trim().min(1, "Soyad gerekli").max(50),
    email: z.string().trim().email("Geçerli bir email girin").max(255),
    sirket: z.string().trim().min(1, "Şirket gerekli").max(100),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = formSchema.safeParse(formData);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    try {
      const payload = new URLSearchParams({
        ...parsed.data,
        source: "aliilhan.com.tr",
        timestamp: new Date().toISOString(),
      });
      const response = await fetch(CONTACT_WEBHOOK, {
        method: "POST",
        body: payload,
      });
      if (!response.ok) throw new Error(`Form gönderilemedi: ${response.status}`);
      toast.success("Talebiniz alındı! En kısa sürede dönüş yapacağım.");
      setFormData({ ad: "", soyad: "", email: "", sirket: "" });
    } catch (err) {
      toast.error("Talebiniz gönderilemedi. Lütfen tekrar deneyin ya da aliilhanege@gmail.com adresine yazın.");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "aliilhanege@gmail.com",
      link: "mailto:aliilhanege@gmail.com"
    },
    {
      icon: Phone,
      label: "Telefon",
      value: "+90 545 279 78 50",
      link: "tel:+905452797850"
    },
    {
      icon: MapPin,
      label: "Lokasyon",
      value: "İzmir, Türkiye",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      link: "https://github.com/aliilhangis",
      color: "hover:text-foreground"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      link: "https://linkedin.com/in/aliiilhan",
      color: "hover:text-[#0077B5]"
    },
    {
      icon: Youtube,
      name: "YouTube",
      link: "https://youtube.com/@the_aliilhan",
      color: "hover:text-[#FF0000]"
    }
  ];

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            İletişim
          </h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Bir projeniz mi var? İşbirliği yapmak ister misiniz? Benimle iletişime geçin!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <Card 
              key={index} 
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow group text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
                <info.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-sm text-muted-foreground mb-2">{info.label}</div>
              {info.link ? (
                <a 
                  href={info.link} 
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {info.value}
                </a>
              ) : (
                <div className="text-foreground font-medium">{info.value}</div>
              )}
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 mb-12 animate-fade-in">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2 text-foreground">Hemen İletişime Geçin</h3>
            <p className="text-muted-foreground">
              Formu doldurun, otomasyon projeniz için size özel teklif hazırlayalım.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ad">Ad</Label>
                <Input
                  id="ad"
                  value={formData.ad}
                  onChange={(e) => setFormData({ ...formData, ad: e.target.value })}
                  placeholder="Adınız"
                  maxLength={50}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="soyad">Soyad</Label>
                <Input
                  id="soyad"
                  value={formData.soyad}
                  onChange={(e) => setFormData({ ...formData, soyad: e.target.value })}
                  placeholder="Soyadınız"
                  maxLength={50}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="ornek@sirket.com"
                maxLength={255}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sirket">Şirket</Label>
              <Input
                id="sirket"
                value={formData.sirket}
                onChange={(e) => setFormData({ ...formData, sirket: e.target.value })}
                placeholder="Şirket adınız"
                maxLength={100}
                required
              />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Gönderiliyor...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Gönder
                </>
              )}
            </Button>
          </form>
        </Card>

        <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 text-center animate-fade-in">
          <h3 className="text-2xl font-bold mb-4 text-foreground">Sosyal Medya</h3>
          <p className="text-muted-foreground mb-6">
            Beni sosyal medya hesaplarımdan takip edebilirsiniz
          </p>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social, index) => (
              <Button
                key={index}
                variant="outline"
                size="lg"
                className={`gap-2 hover:border-primary hover:bg-primary/10 transition-all group ${social.color}`}
                asChild
              >
                <a href={social.link} target="_blank" rel="noopener noreferrer">
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  {social.name}
                </a>
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
