import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const blogPosts = [
  {
    slug: "n8n-self-hosted-kurulum-rehberi",
    title: "n8n Self-Hosted Kurulum Rehberi: Docker, PostgreSQL, SSL ve Ölçeklendirme",
    description: "n8n'i kendi sunucunuza canlı ortama hazır kurun: Docker Compose, PostgreSQL, Caddy ile otomatik SSL, yedekleme, güncelleme ve queue mode ile ölçeklendirme.",
    date: "2026-12-20",
    readTime: "10 dakika",
    tags: ["n8n", "Self-Hosted", "Docker", "Teknik Rehber"],
  },
  {
    slug: "n8n-otomasyon-danismani-ne-yapar",
    title: "n8n Otomasyon Danışmanı Ne Yapar? Görevleri, Süreci ve Seçim Kriterleri",
    description: "Süreç analizinden yapay zeka entegrasyonuna, testten optimizasyona: bir n8n otomasyon danışmanının görevleri, çalışma süreci ve sektör örnekleri.",
    date: "2026-12-15",
    readTime: "8 dakika",
    tags: ["n8n", "Otomasyon Danışmanlığı", "Rehber"],
  },
  {
    slug: "trendyol-n8n-otomasyon",
    title: "Trendyol n8n'i Nasıl Kullanıyor? 700+ Workflow ile Otomasyon Ölçeklendirme",
    description: "Trendyol'un n8n ile bir yılda 1000+ kullanıcıya ve 700+ aktif workflow'a nasıl ulaştığını, governance yaklaşımını ve KOBİ'ler için çıkarımları anlatan vaka analizi.",
    date: "2026-07-28",
    readTime: "6 dakika",
    tags: ["n8n", "Trendyol", "Vaka Analizi", "Governance"],
  },
  {
    slug: "n8n-vs-make-maliyet-karsilastirma",
    title: "n8n vs Make: Düşük Bütçeli Girişimler İçin Maliyet Karşılaştırma Tablosu",
    description: "n8n ve Make (Integromat) detaylı maliyet karşılaştırması. Startup'lar ve küçük işletmeler için hangisi daha uygun? 2025 güncel fiyatlar.",
    date: "2025-04-09",
    readTime: "12 dakika",
    tags: ["n8n", "Make", "Karşılaştırma", "Maliyet"],
  },
];

const Blog = () => {
  return (
    <>
      <Helmet>
        <title>Blog | Ali İlhan - n8n Otomasyon Uzmanı</title>
        <meta name="description" content="n8n otomasyon, workflow automation, lead generation ve API entegrasyonları hakkında blog yazıları." />
        <link rel="canonical" href="https://www.aliilhan.com.tr/blog" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
          <div className="container mx-auto max-w-4xl px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/">
                <Button variant="ghost" className="gap-2 hover:bg-primary/10 hover:text-primary">
                  <ArrowLeft className="w-4 h-4" />
                  Ana Sayfa
                </Button>
              </Link>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Blog
              </h1>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="py-16 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
          <div className="container mx-auto max-w-4xl relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Blog
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              n8n otomasyon, workflow automation ve API entegrasyonları hakkında yazılar.
            </p>
          </div>
        </section>

        {/* Posts */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl space-y-6">
            {blogPosts.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`}>
                <Card className="p-6 border-primary/20 hover:border-primary/40 transition-all duration-300 group cursor-pointer">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs border-primary/30 text-primary">{tag}</Badge>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{post.description}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                    </div>
                    <span className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all">
                      Devamını oku <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;
