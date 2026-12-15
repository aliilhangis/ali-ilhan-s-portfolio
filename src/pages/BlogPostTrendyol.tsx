import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import GooglePreferredSourcesButton, { PREFERRED_SOURCES_ENABLED } from "@/components/GooglePreferredSourcesButton";
import { ArrowLeft, Clock, Calendar, User, ChevronRight, Users, Workflow, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const URL = "https://www.aliilhan.com.tr/blog/trendyol-n8n-otomasyon";
const TITLE = "Trendyol n8n'i Nasıl Kullanıyor? 700+ Workflow ile Otomasyon Ölçeklendirme";
const DESCRIPTION = "Trendyol'un n8n ile bir yılda 1000+ kullanıcıya ve 700+ aktif workflow'a nasıl ulaştığını, governance yaklaşımını ve KOBİ'ler için çıkarımları anlatan detaylı vaka analizi.";
const PUBLISHED = "2026-07-28";

const BlogPostTrendyol = () => {
  return (
    <>
      <Helmet>
        <title>Trendyol n8n Vaka Analizi: 700+ Workflow | Ali İlhan</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="keywords" content="trendyol n8n, n8n vaka analizi, n8n otomasyon, workflow governance, kurumsal otomasyon, n8n türkiye, ai automation türkiye" />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": TITLE,
          "description": DESCRIPTION,
          "author": { "@type": "Person", "name": "Ali İlhan", "url": "https://www.aliilhan.com.tr" },
          "publisher": { "@type": "Person", "name": "Ali İlhan" },
          "datePublished": PUBLISHED,
          "dateModified": PUBLISHED,
          "mainEntityOfPage": { "@type": "WebPage", "@id": URL }
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Trendyol n8n'i neden seçti?", "acceptedAnswer": { "@type": "Answer", "text": "Uzun yazılım geliştirme döngülerini atlamak, fikirleri hızlı deneyip prototiplemek ve iş ekiplerinin de otomasyon üretmesini sağlamak için n8n'i tercih etti." } },
            { "@type": "Question", "name": "Trendyol n8n ile ne kadar büyüdü?", "acceptedAnswer": { "@type": "Answer", "text": "Trendyol, n8n'i devreye aldıktan bir yıldan kısa süre içinde 1000'den fazla iç kullanıcıya ve 700'den fazla aktif workflow'a ulaştı." } },
            { "@type": "Question", "name": "Trendyol yüzlerce otomasyonu nasıl güvende tutuyor?", "acceptedAnswer": { "@type": "Answer", "text": "n8n'i yine n8n ile denetleyen bir governance/DLP sistemi kurdular. Tüm workflow'ları düzenli tarayıp hassas veri, açık kimlik bilgisi ve riskli entegrasyonları otomatik tespit ediyorlar." } },
            { "@type": "Question", "name": "n8n nedir?", "acceptedAnswer": { "@type": "Answer", "text": "n8n, düğüm (node) tabanlı görsel bir workflow otomasyon platformudur. API'ler, veritabanları ve yapay zeka modellerini birbirine bağlayarak iş süreçlerini kod yazmadan veya kısıtlı kod ile otomatikleştirmeyi sağlar; hem bulut hem self-hosted çalışabilir." } },
            { "@type": "Question", "name": "KOBİ'ler Trendyol'un yaklaşımından ne öğrenebilir?", "acceptedAnswer": { "@type": "Answer", "text": "Ölçek değil, yaklaşım mesele. Küçük ekipler de aynı governance mantığını kurabilir: workflow envanteri tutmak, hassas verileri taramak ve otomasyonları otomasyonla denetlemek KOBİ'ler için de uygulanabilir." } }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://www.aliilhan.com.tr" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.aliilhan.com.tr/blog" },
            { "@type": "ListItem", "position": 3, "name": "Trendyol n8n Vaka Analizi", "item": URL }
          ]
        })}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
          <div className="container mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
            <Link to="/blog">
              <Button variant="ghost" className="gap-2 hover:bg-primary/10 hover:text-primary">
                <ArrowLeft className="w-4 h-4" />
                Blog
              </Button>
            </Link>
            <Link to="/">
              <span className="text-sm font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                aliilhan.com.tr
              </span>
            </Link>
          </div>
        </header>

        <nav className="container mx-auto max-w-4xl px-4 py-4" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Ana Sayfa</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li className="text-foreground">Trendyol n8n Vaka Analizi</li>
          </ol>
        </nav>

        <article className="container mx-auto max-w-4xl px-4 pb-16">
          <header className="mb-10">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Vaka Analizi</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-foreground">
              Trendyol n8n'i Nasıl Kullanıyor? 700+ Workflow ile Otomasyon Ölçeklendirme
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <Link to="/" className="hover:text-primary transition-colors">Ali İlhan</Link>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={PUBLISHED}>28 Temmuz 2026</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>6 dakika okuma</span>
              </div>
            </div>
          </header>

          <div className="prose prose-invert max-w-none space-y-6">
            {/* TL;DR */}
            <Card className="p-6 border-primary/30 bg-primary/5">
              <p className="text-lg text-foreground leading-relaxed">
                <strong className="text-primary">Kısa özet:</strong> Trendyol, n8n otomasyon platformunu kullanarak bir yıldan kısa sürede{" "}
                <strong className="text-foreground">1000'den fazla kullanıcıya</strong> ve{" "}
                <strong className="text-foreground">700+ aktif workflow'a</strong> ulaştı. Bu ölçeği yönetmek için otomasyonlarını yine n8n ile denetleyen bir governance sistemi kurdu.
              </p>
            </Card>

            {/* İstatistik kartları */}
            <section>
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <Card className="p-6 border-primary/20 text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-4xl font-bold text-primary mb-1">1000+</div>
                  <div className="text-sm text-muted-foreground">Aktif iç kullanıcı</div>
                </Card>
                <Card className="p-6 border-accent/20 text-center">
                  <Workflow className="w-8 h-8 text-accent mx-auto mb-3" />
                  <div className="text-4xl font-bold text-accent mb-1">700+</div>
                  <div className="text-sm text-muted-foreground">Aktif workflow</div>
                </Card>
                <Card className="p-6 border-primary/20 text-center">
                  <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-4xl font-bold text-primary mb-1">&lt; 1 yıl</div>
                  <div className="text-sm text-muted-foreground">Bu ölçeğe ulaşma süresi</div>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Trendyol n8n'i neden seçti?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Trendyol gibi hızlı büyüyen bir e-ticaret platformunda her iş fikri için sıfırdan yazılım geliştirmek pratik değil. Klasik geliştirme döngüleri haftalar, bazen aylar sürüyor.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                n8n bu döngüyü kısaltıyor: iş birimleri fikri hızlıca prototipliyor, çalışan otomasyonu birkaç saatte kuruyor ve gerektiğinde büyütüyor. Amaç "her şeyi yazılım ekibine yazdırmak" değil, iş bilen ekiplerin de otomasyon üretebildiği bir sistem kurmak.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Trendyol n8n ile ne kadar büyüdü?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Rakamlar bu yaklaşımın işe yaradığını gösteriyor. Bir yıldan kısa sürede:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /> <strong className="text-foreground">1000+ iç kullanıcı</strong> aktif olarak n8n üzerinde çalışıyor.</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /> <strong className="text-foreground">700+ aktif workflow</strong> canlıda görev yapıyor.</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /> Bu ölçeğe ulaşma süresi <strong className="text-foreground">bir yıldan az</strong>.</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Bu, otomasyonun tek bir ekibin işi olmaktan çıkıp kurumsal bir yeteneğe dönüştüğü anlamına geliyor.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Trendyol yüzlerce otomasyonu nasıl güvende tutuyor?</h2>
              <p className="text-muted-foreground leading-relaxed">
                700+ workflow ölçeğinde en büyük risk kontrol değil, <strong className="text-foreground">görünürlük kaybı</strong>: hangi otomasyon hangi veriye dokunuyor, kim yazdı, ne zaman değişti?
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Trendyol'un çözümü zarif: <strong className="text-primary">n8n'i yine n8n ile denetliyor.</strong> Kurdukları governance/DLP sistemi tüm workflow'ları düzenli tarıyor ve şunları otomatik tespit ediyor:
              </p>
              <Card className="p-6 border-primary/20 my-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <ul className="space-y-2 text-muted-foreground">
                    <li>Workflow içinde açıkta kalmış API anahtarları ve kimlik bilgileri</li>
                    <li>Kişisel veri (PII) taşıyan node'lar ve sızıntı riskleri</li>
                    <li>Onaysız üçüncü parti servislere giden entegrasyonlar</li>
                    <li>Uzun süredir çalıştırılmayan veya sahipsiz kalmış otomasyonlar</li>
                  </ul>
                </div>
              </Card>
              <p className="text-muted-foreground leading-relaxed">
                Yani otomasyonu otomasyonla denetliyorlar. Bu, ekip 1000 kişiye çıksa da güvenlik ekibinin manuel iş yükünün sabit kalmasını sağlıyor.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Bu yaklaşımdan KOBİ'ler ne öğrenebilir?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Trendyol'un ölçeği çoğu KOBİ için ulaşılabilir değil. Ama <strong className="text-foreground">yaklaşımı ölçekten bağımsız.</strong>
              </p>
              <p className="text-muted-foreground leading-relaxed">
                5 kişilik bir ekip bile aynı governance mantığını kurabilir: workflow envanteri tutmak, kredensiyalleri merkezi yönetmek ve otomasyonları düzenli tarayan bir "denetleyici workflow" çalıştırmak. Küçük başlamak, büyürken ağrımayan bir sistem kurmanın en ucuz yolu.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Kendi ekibiniz için n8n tabanlı bir otomasyon mimarisi kurmak istiyorsanız{" "}
                <Link to="/automations/ai-chatbot" className="text-primary hover:underline">AI Chatbot</Link>,{" "}
                <Link to="/automations/lead-enrichment" className="text-primary hover:underline">Lead Enrichment</Link> ve{" "}
                <Link to="/automations/website-checker" className="text-primary hover:underline">Website Checker</Link> örneklerine göz atabilirsiniz.
              </p>
            </section>

            {/* n8n nedir */}
            <section>
              <Card className="p-6 border-accent/30 bg-accent/5 mt-8">
                <h2 className="text-xl font-bold text-accent mb-3">n8n nedir?</h2>
                <p className="text-muted-foreground leading-relaxed">
                  n8n, düğüm (node) tabanlı görsel bir workflow otomasyon platformudur. API'leri, veritabanlarını ve yapay zeka modellerini birbirine bağlayarak iş süreçlerini kod yazmadan veya kısıtlı kod ile otomatikleştirmeyi sağlar. Hem bulutta hem de kendi sunucunuzda (self-hosted) çalıştırılabilir; açık kaynak lisansı sayesinde büyük ekipler için maliyet ve veri kontrolü avantajı sunar.
                </p>
              </Card>
            </section>

            {/* Sonuç */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Sonuç</h2>
              <p className="text-muted-foreground leading-relaxed">
                Trendyol vakası, n8n'in artık sadece küçük ekiplerin "hızlı deneme" aracı olmadığını gösteriyor. Doğru governance ile kurumsal ölçekte de sürdürülebilir. Anahtar: otomasyonu otomasyonla yönetmek.
              </p>
            </section>

            {/* YouTube */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Bu vakayı adım adım anlattığım videoyu izleyin</h2>
              <Card className="border-primary/20 overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/PjJnOluAyQo"
                    title="Trendyol n8n Vaka Analizi"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </Card>
            </section>

            {/* Yazar */}
            <Card className="p-6 border-primary/20 mt-12">
              <p className="text-sm text-muted-foreground">
                Bu analiz, n8n ve AI otomasyon uzmanı <Link to="/" className="text-primary hover:underline font-semibold">Ali İlhan</Link> tarafından hazırlanmıştır.
              </p>
            </Card>

            {/* Google Preferred Sources CTA (hidden until Google lists the site) */}
            {PREFERRED_SOURCES_ENABLED && (
            <Card className="mt-8 p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-foreground mb-1">Bu kaynağı Google'da takip edin</h4>
                  <p className="text-sm text-muted-foreground">
                    Yeni vaka analizleri ve güncellemeler için aliilhan.com.tr'yi tercih edilen kaynak olarak işaretleyin.
                  </p>
                </div>
                <GooglePreferredSourcesButton />
              </div>
            </Card>
            )}
          </div>
        </article>
      </div>
    </>
  );
};

export default BlogPostTrendyol;