import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import GooglePreferredSourcesButton, { PREFERRED_SOURCES_ENABLED } from "@/components/GooglePreferredSourcesButton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, Clock, Calendar, User, ChevronRight, ExternalLink, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const BlogPost = () => {
  return (
    <>
      <Helmet>
        <title>n8n vs Make Maliyet Karşılaştırması | Ali İlhan</title>
        <meta name="description" content="n8n ve Make (Integromat) detaylı maliyet karşılaştırması. Startup'lar ve küçük işletmeler için hangisi daha uygun? 2025 güncel fiyatlar." />
        <meta name="keywords" content="n8n vs make, n8n make karşılaştırma, n8n fiyat, make fiyat, n8n maliyet, integromat fiyat, workflow automation türkiye, startup otomasyon platformu, n8n self hosted maliyet, make vs n8n 2025" />
        <link rel="canonical" href="https://www.aliilhan.com.tr/blog/n8n-vs-make-maliyet-karsilastirma" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.aliilhan.com.tr/blog/n8n-vs-make-maliyet-karsilastirma" />
        <meta property="og:title" content="n8n vs Make: Düşük Bütçeli Girişimler İçin Maliyet Karşılaştırma" />
        <meta property="og:description" content="n8n ve Make detaylı maliyet karşılaştırması. Startup'lar için hangisi daha uygun?" />
        <meta property="og:image" content="https://www.aliilhan.com.tr/blog/n8n-vs-make-og.jpg" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="n8n vs Make: Maliyet Karşılaştırma 2025" />
        <meta property="twitter:description" content="n8n ve Make detaylı maliyet karşılaştırması. Startup'lar için hangisi daha uygun?" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "n8n vs Make: Düşük Bütçeli Girişimler İçin Maliyet Karşılaştırma",
          "description": "n8n ve Make detaylı maliyet karşılaştırması. Startup'lar için hangisi daha uygun?",
          "image": "https://www.aliilhan.com.tr/blog/n8n-vs-make-og.jpg",
          "author": { "@type": "Person", "name": "Ali İlhan", "url": "https://www.aliilhan.com.tr" },
          "publisher": { "@type": "Person", "name": "Ali İlhan" },
          "datePublished": "2025-04-09",
          "dateModified": "2025-04-09",
          "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.aliilhan.com.tr/blog/n8n-vs-make-maliyet-karsilastirma" }
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "n8n self-hosted için hangi sunucuyu önerirsiniz?", "acceptedAnswer": { "@type": "Answer", "text": "Railway ($5/ay), DigitalOcean ($10/ay) veya Hetzner ($5/ay) öneriyoruz." } },
            { "@type": "Question", "name": "Make'den n8n'e geçiş zor mu?", "acceptedAnswer": { "@type": "Answer", "text": "Hayır. Workflow mantığı aynı, sadece yeniden kurulum gerekiyor (2-5 gün)." } },
            { "@type": "Question", "name": "Hangi durumlarda Make daha mantıklı?", "acceptedAnswer": { "@type": "Answer", "text": "Teknik ekip yoksa ve aylık $16-29 ödemeye razıysanız Make daha mantıklı." } }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://www.aliilhan.com.tr" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.aliilhan.com.tr/blog" },
            { "@type": "ListItem", "position": 3, "name": "n8n vs Make", "item": "https://www.aliilhan.com.tr/blog/n8n-vs-make-maliyet-karsilastirma" }
          ]
        })}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
          <div className="container mx-auto max-w-4xl px-4 py-4">
            <div className="flex items-center justify-between">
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
          </div>
        </header>

        {/* Breadcrumb */}
        <nav className="container mx-auto max-w-4xl px-4 py-4" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Ana Sayfa</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li className="text-foreground">n8n vs Make</li>
          </ol>
        </nav>

        {/* Article */}
        <article className="container mx-auto max-w-4xl px-4 pb-16">
          {/* Article Header */}
          <header className="mb-12">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Karşılaştırma</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-foreground">
              n8n vs Make: Düşük Bütçeli Girişimler İçin Maliyet Karşılaştırma Tablosu
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <Link to="/" className="hover:text-primary transition-colors">Ali İlhan</Link>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime="2025-04-09">9 Nisan 2025</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>12 dakika okuma</span>
              </div>
            </div>
          </header>

          {/* Intro */}
          <div className="prose prose-invert max-w-none space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Girişiminiz için otomasyon platformu seçerken maliyet en kritik faktörlerden biri.{" "}
              <strong className="text-primary">n8n</strong> mi, <strong className="text-accent">Make</strong> (eski adıyla Integromat) mi? 
              Bu yazıda, aylık 100-500 dolar arası bütçeye sahip küçük işletmeler ve startup'lar için detaylı bir maliyet karşılaştırması yapıyoruz.
            </p>

            {/* Hızlı Özet */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Hızlı Özet</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-6 border-primary/30 bg-primary/5">
                  <h3 className="font-bold text-primary mb-2">n8n en uygun:</h3>
                  <p className="text-muted-foreground text-sm">Self-hosted kullanım, teknik ekip var, düşük işlem hacmi</p>
                </Card>
                <Card className="p-6 border-accent/30 bg-accent/5">
                  <h3 className="font-bold text-accent mb-2">Make en uygun:</h3>
                  <p className="text-muted-foreground text-sm">Teknik ekip yok, hızlı başlangıç, orta hacim işlemler</p>
                </Card>
              </div>
            </section>

            {/* Fiyatlandırma Modelleri */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Fiyatlandırma Modelleri</h2>
              
              <h3 className="text-xl font-bold text-primary mt-8 mb-4">n8n Fiyatlandırma</h3>
              <Card className="p-6 border-primary/20 mb-6">
                <h4 className="font-semibold text-foreground mb-3">Cloud (Hosted):</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /> <strong>Starter:</strong>&nbsp;$0 (5,000 workflow execution/ay)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /> <strong>Pro:</strong>&nbsp;$20/ay (25,000 execution)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /> <strong>Business:</strong>&nbsp;$50/ay (100,000 execution)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /> <strong>Enterprise:</strong>&nbsp;Custom pricing</li>
                </ul>
                <h4 className="font-semibold text-foreground mt-6 mb-3">Self-Hosted (Kendi Sunucunuz):</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Yazılım:</strong>&nbsp;Ücretsiz (açık kaynak)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Sunucu maliyeti:</strong>&nbsp;$5-20/ay (Railway, DigitalOcean)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Toplam:</strong>&nbsp;~$10/ay (sınırsız execution)</li>
                </ul>
              </Card>

              <h3 className="text-xl font-bold text-accent mt-8 mb-4">Make Fiyatlandırma</h3>
              <Card className="p-6 border-accent/20 mb-4">
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Free:</strong>&nbsp;$0 (1,000 operations/ay)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Core:</strong>&nbsp;$9/ay (10,000 operations)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Pro:</strong>&nbsp;$16/ay (10,000 operations + premium apps)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Teams:</strong>&nbsp;$29/ay (10,000 operations + team features)</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" /> <strong>Enterprise:</strong>&nbsp;Custom pricing</li>
                </ul>
              </Card>
              <Card className="p-4 border-destructive/20 bg-destructive/5">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-destructive">Not:</strong> Make'de her adım "operation" sayılır. Bir workflow'da 5 adım varsa = 5 operation.
                </p>
              </Card>
            </section>

            {/* Maliyet Karşılaştırma Tablosu */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Maliyet Karşılaştırma Tablosu</h2>
              <Card className="border-primary/20 overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-primary/10">
                        <TableHead className="font-bold text-foreground">Senaryo</TableHead>
                        <TableHead className="font-bold text-primary">n8n (Cloud)</TableHead>
                        <TableHead className="font-bold text-primary">n8n (Self-Hosted)</TableHead>
                        <TableHead className="font-bold text-accent">Make</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        ["5,000 task/ay", "$0", "$10/ay (sunucu)", "$0 (free tier)"],
                        ["10,000 task/ay", "$20/ay", "$10/ay", "$9/ay (Core)"],
                        ["25,000 task/ay", "$20/ay", "$10/ay", "$29/ay (Teams)"],
                        ["50,000 task/ay", "$50/ay", "$10/ay", "$69/ay"],
                        ["100,000 task/ay", "$50/ay", "$10/ay", "$139/ay"],
                        ["250,000 task/ay", "Custom", "$20/ay (güçlü sunucu)", "$349/ay"],
                      ].map((row, i) => (
                        <TableRow key={i} className="hover:bg-primary/5">
                          <TableCell className="font-medium text-foreground">{row[0]}</TableCell>
                          <TableCell>{row[1]}</TableCell>
                          <TableCell className="text-primary font-semibold">{row[2]}</TableCell>
                          <TableCell>{row[3]}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </section>

            {/* Gerçek Dünya Senaryoları */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Gerçek Dünya Senaryoları</h2>

              {/* Senaryo 1 */}
              <Card className="p-6 border-border/50 mb-6">
                <h3 className="text-lg font-bold text-foreground mb-3">Senaryo 1: Erken Aşama Startup (Günde 10-20 Workflow)</h3>
                <p className="text-sm text-muted-foreground mb-3">Gmail → Notion lead kaydetme, Google Forms → Slack bildirim, Google Sheets → CRM senkronizasyon</p>
                <p className="text-sm text-muted-foreground mb-4">Toplam: ~5,000 execution/ay</p>
                <div className="grid grid-cols-3 gap-3 text-center text-sm">
                  <div className="p-3 rounded-lg bg-primary/10"><p className="font-bold text-primary">n8n Cloud</p><p className="text-foreground">$0</p></div>
                  <div className="p-3 rounded-lg bg-primary/10"><p className="font-bold text-primary">n8n Self-Hosted</p><p className="text-foreground">$10/ay</p></div>
                  <div className="p-3 rounded-lg bg-accent/10"><p className="font-bold text-accent">Make</p><p className="text-foreground">$0</p></div>
                </div>
                <p className="text-sm mt-4 text-muted-foreground"><strong className="text-foreground">Kazanan:</strong> Make (teknik bilgi gerekmez) veya n8n Cloud (ücretsiz)</p>
              </Card>

              {/* Senaryo 2 */}
              <Card className="p-6 border-border/50 mb-6">
                <h3 className="text-lg font-bold text-foreground mb-3">Senaryo 2: B2B SaaS (Günde 50-100 Workflow)</h3>
                <p className="text-sm text-muted-foreground mb-3">Lead generation pipeline, Customer onboarding, Email marketing sequences</p>
                <p className="text-sm text-muted-foreground mb-4">Toplam: ~25,000 execution/ay</p>
                <div className="grid grid-cols-3 gap-3 text-center text-sm">
                  <div className="p-3 rounded-lg bg-primary/10"><p className="font-bold text-primary">n8n Cloud</p><p className="text-foreground">$20/ay</p></div>
                  <div className="p-3 rounded-lg bg-primary/10"><p className="font-bold text-primary">n8n Self-Hosted</p><p className="text-foreground">$10/ay</p></div>
                  <div className="p-3 rounded-lg bg-accent/10"><p className="font-bold text-accent">Make</p><p className="text-foreground">$29/ay</p></div>
                </div>
                <p className="text-sm mt-4 text-muted-foreground"><strong className="text-foreground">Kazanan:</strong> n8n Self-Hosted ($10) — Yıllık $108-228 tasarruf</p>
              </Card>

              {/* Senaryo 3 */}
              <Card className="p-6 border-border/50">
                <h3 className="text-lg font-bold text-foreground mb-3">Senaryo 3: Yüksek Hacim (E-ticaret, Pazaryeri)</h3>
                <p className="text-sm text-muted-foreground mb-3">Order processing (100+ sipariş/gün), Inventory sync (5 pazaryeri), Customer support</p>
                <p className="text-sm text-muted-foreground mb-4">Toplam: ~100,000 execution/ay</p>
                <div className="grid grid-cols-3 gap-3 text-center text-sm">
                  <div className="p-3 rounded-lg bg-primary/10"><p className="font-bold text-primary">n8n Cloud</p><p className="text-foreground">$50/ay</p></div>
                  <div className="p-3 rounded-lg bg-primary/10"><p className="font-bold text-primary">n8n Self-Hosted</p><p className="text-foreground">$10-20/ay</p></div>
                  <div className="p-3 rounded-lg bg-accent/10"><p className="font-bold text-accent">Make</p><p className="text-foreground">$139/ay</p></div>
                </div>
                <p className="text-sm mt-4 text-muted-foreground"><strong className="text-foreground">Kazanan:</strong> n8n Self-Hosted ($10-20) — Yıllık $1,428-1,548 tasarruf</p>
              </Card>
            </section>

            {/* Gizli Maliyetler */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Gizli Maliyetler</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-primary/20">
                  <h3 className="text-lg font-bold text-primary mb-4">n8n Gizli Maliyetler</h3>
                  <p className="text-sm font-semibold text-foreground mb-2">Self-Hosted:</p>
                  <ul className="space-y-1 text-sm text-muted-foreground mb-4">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Sunucu kurulumu (1-2 saat)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Bakım (ayda 1-2 saat)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Güncelleme yönetimi</li>
                  </ul>
                  <p className="text-xs text-muted-foreground">Toplam zaman maliyeti: 3-4 saat/ay</p>
                </Card>
                <Card className="p-6 border-accent/20">
                  <h3 className="text-lg font-bold text-accent mb-4">Make Gizli Maliyetler</h3>
                  <p className="text-sm font-semibold text-foreground mb-2">Operation Hesaplama:</p>
                  <ul className="space-y-1 text-sm text-muted-foreground mb-4">
                    <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-accent flex-shrink-0" /> Her adım = 1 operation</li>
                    <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-accent flex-shrink-0" /> 10 adımlı workflow × 1,000 = 10,000 op</li>
                    <li className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-accent flex-shrink-0" /> Free tier = sadece 100 workflow</li>
                  </ul>
                  <p className="text-xs text-muted-foreground">Premium app'ler bazı plan'larda ücretli</p>
                </Card>
              </div>
            </section>

            {/* Teknik Ekip */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Teknik Ekip Var mı?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-primary/30 bg-primary/5">
                  <h3 className="text-lg font-bold text-primary mb-3">Teknik Ekip VARSA</h3>
                  <p className="text-sm text-muted-foreground mb-3">n8n Self-Hosted en ucuz: Aylık $10-20, sınırsız execution, tam kontrol, veri güvenliği.</p>
                  <div className="bg-background/50 rounded-lg p-3 font-mono text-xs text-muted-foreground">
                    <p className="text-primary"># Railway deployment (2 dakika)</p>
                    <p>git clone https://github.com/n8n-io/n8n</p>
                    <p>railway up</p>
                  </div>
                </Card>
                <Card className="p-6 border-accent/30 bg-accent/5">
                  <h3 className="text-lg font-bold text-accent mb-3">Teknik Ekip YOKSA</h3>
                  <p className="text-sm text-muted-foreground mb-3">Make başlangıç için kolay: Grafik arayüz, hazır template'ler, destek ekibi.</p>
                  <p className="text-sm text-destructive mt-3">Ama büyüdükçe maliyet yüksek: $139/ay+</p>
                </Card>
              </div>
            </section>

            {/* Özellik Karşılaştırma */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Özellik Karşılaştırma</h2>
              <Card className="border-primary/20 overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-primary/10">
                        <TableHead className="font-bold text-foreground">Özellik</TableHead>
                        <TableHead className="font-bold text-primary">n8n</TableHead>
                        <TableHead className="font-bold text-accent">Make</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        ["Grafik Arayüz", "check", "Modern", "check", "Çok iyi"],
                        ["Kod Yazma", "check", "JavaScript", "warn", "Sınırlı"],
                        ["Hazır Template", "warn", "Az", "check", "Çok fazla"],
                        ["API İstekleri", "check", "Sınırsız", "warn", "Plan'a göre"],
                        ["Webhook", "check", "Ücretsiz", "check", "Ücretsiz"],
                        ["Veri Depolama", "check", "Kendi DB'niz", "cross", "Make sunucusu"],
                        ["Self-Hosted", "check", "Mümkün", "cross", "Sadece cloud"],
                        ["Açık Kaynak", "check", "Evet", "cross", "Hayır"],
                      ].map((row, i) => (
                        <TableRow key={i} className="hover:bg-primary/5">
                          <TableCell className="font-medium text-foreground">{row[0]}</TableCell>
                          <TableCell>
                            <span className="flex items-center gap-2">
                              {row[1] === "check" ? <CheckCircle2 className="w-4 h-4 text-primary" /> : row[1] === "warn" ? <AlertTriangle className="w-4 h-4 text-accent" /> : <XCircle className="w-4 h-4 text-destructive" />}
                              <span className="text-sm text-muted-foreground">{row[2]}</span>
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="flex items-center gap-2">
                              {row[3] === "check" ? <CheckCircle2 className="w-4 h-4 text-primary" /> : row[3] === "warn" ? <AlertTriangle className="w-4 h-4 text-accent" /> : <XCircle className="w-4 h-4 text-destructive" />}
                              <span className="text-sm text-muted-foreground">{row[4]}</span>
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </section>

            {/* Hangi Durumlarda Hangisi */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Hangi Durumlarda Hangisi?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-primary/30">
                  <h3 className="text-lg font-bold text-primary mb-4">n8n Seçin:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Aylık 25,000+ execution ihtiyacınız var</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Teknik ekibiniz var (self-hosted için)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Veri güvenliği kritik</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Custom kod yazmak istiyorsunuz</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> Maliyet minimizasyonu öncelik</li>
                  </ul>
                </Card>
                <Card className="p-6 border-accent/30">
                  <h3 className="text-lg font-bold text-accent mb-4">Make Seçin:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" /> Teknik bilginiz yok</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" /> Hızlı başlamak istiyorsunuz</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" /> Hazır template'ler önemli</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" /> Düşük-orta hacim (10K-50K)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" /> Ekip collaboration gerekiyor</li>
                  </ul>
                </Card>
              </div>
            </section>

            {/* Gerçek Müşteri Örneği */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Gerçek Müşteri Örneği</h2>
              <Card className="p-6 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1"><strong className="text-foreground">Müşteri:</strong> B2B lead generation startup</p>
                    <p className="text-sm text-muted-foreground mb-1"><strong className="text-foreground">İhtiyaç:</strong> Google Maps scraping + LinkedIn + CRM</p>
                    <p className="text-sm text-muted-foreground"><strong className="text-foreground">Hacim:</strong> 50,000 execution/ay</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm"><span className="text-accent">Make ile:</span> <span className="text-foreground font-bold">$69/ay = $828/yıl</span></p>
                    <p className="text-sm"><span className="text-primary">n8n self-hosted:</span> <span className="text-foreground font-bold">$10/ay = $120/yıl</span></p>
                    <p className="text-lg font-bold text-primary">Tasarruf: $708/yıl (%85.5)</p>
                    <p className="text-xs text-muted-foreground">Kurulum süresi: 3 saat | ROI: 1. ayda pozitif</p>
                  </div>
                </div>
              </Card>
            </section>

            {/* Sonuç */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Sonuç: 2025 İçin Önerimiz</h2>
              <div className="space-y-4">
                <Card className="p-5 border-border/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-foreground">0-10K Task/Ay (Erken Aşama)</h3>
                      <p className="text-sm text-muted-foreground">Make Free veya n8n Cloud Free</p>
                    </div>
                    <Badge className="bg-primary/20 text-primary border-primary/30">$0</Badge>
                  </div>
                </Card>
                <Card className="p-5 border-primary/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-foreground">10K-50K Task/Ay (Büyüyen Startup)</h3>
                      <p className="text-sm text-muted-foreground">n8n Cloud ($20-50) veya n8n Self-Hosted ($10)</p>
                    </div>
                    <Badge className="bg-accent/20 text-accent border-accent/30">%50-85 tasarruf</Badge>
                  </div>
                </Card>
                <Card className="p-5 border-primary/50 bg-primary/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-foreground">50K+ Task/Ay (Ölçeklenen İşletme)</h3>
                      <p className="text-sm text-muted-foreground">n8n Self-Hosted ($10-20)</p>
                    </div>
                    <Badge className="bg-primary/20 text-primary border-primary/30">%85-90 tasarruf</Badge>
                  </div>
                </Card>
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Sıkça Sorulan Sorular</h2>
              <div className="space-y-4">
                {[
                  { q: "n8n self-hosted için hangi sunucuyu önerirsiniz?", a: "Railway ($5/ay), DigitalOcean ($10/ay) veya Hetzner ($5/ay)" },
                  { q: "Make'den n8n'e geçiş zor mu?", a: "Hayır. Workflow mantığı aynı, sadece yeniden kurulum gerekiyor (2-5 gün)" },
                  { q: "n8n Cloud ile self-hosted arasındaki fark nedir?", a: "Cloud: Yönetiliyor, sınırlı execution. Self-hosted: Tam kontrol, sınırsız execution, ama kurulum gerekli." },
                  { q: "Hangi durumlarda Make daha mantıklı?", a: "Teknik ekip yoksa ve aylık $16-29 ödemeye razıysanız." },
                ].map((faq, i) => (
                  <Card key={i} className="p-5 border-border/50">
                    <h3 className="font-bold text-foreground mb-2">{faq.q}</h3>
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </Card>
                ))}
              </div>
            </section>

            {/* Aksiyon Planı */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Aksiyon Planı</h2>
              <Card className="p-6 border-primary/20">
                <ol className="space-y-3 text-sm text-muted-foreground">
                  {[
                    "Aylık workflow hacminizi hesaplayın",
                    "Yukarıdaki tablodan maliyetinizi karşılaştırın",
                    "Teknik kapasitenizi değerlendirin",
                    "Free tier ile test edin (n8n Cloud veya Make)",
                    "Büyüdükçe n8n self-hosted'a geçin",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </Card>
            </section>

            {/* CTA */}
            <section className="mt-12">
              <Card className="p-8 bg-gradient-to-br from-primary/10 via-card to-accent/10 border-primary/30 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-3">n8n Kurulum Desteği İhtiyacınız mı Var?</h3>
                <p className="text-muted-foreground mb-6">
                  Self-hosted kurulum, workflow geliştirme ve Make → n8n migration için iletişime geçin.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="/#contact">
                    <Button size="lg" className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow">
                      Teklif Alın
                    </Button>
                  </Link>
                  <a href="https://n8n.io/pricing" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="lg" className="gap-2 hover:border-primary hover:bg-primary/10">
                      <ExternalLink className="w-4 h-4" />
                      n8n Resmi Fiyatlandırma
                    </Button>
                  </a>
                </div>
              </Card>
            </section>

            {/* Tags */}
            <div className="mt-12 flex flex-wrap gap-2">
              {["n8n", "Make", "Integromat", "otomasyon", "workflow", "startup", "maliyet", "karşılaştırma", "nocode", "automation"].map(tag => (
                <Badge key={tag} variant="outline" className="text-xs border-border/50 text-muted-foreground">#{tag}</Badge>
              ))}
            </div>

            {/* Author */}
            <Card className="mt-8 p-6 border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Ali İlhan</p>
                  <p className="text-sm text-muted-foreground">n8n otomasyon uzmanı. 3+ yıl deneyim, 50+ proje.</p>
                </div>
                <a href="https://www.linkedin.com/in/aliilhan" target="_blank" rel="noopener noreferrer" className="ml-auto">
                  <Button variant="outline" size="sm" className="hover:border-primary">LinkedIn</Button>
                </a>
              </div>
            </Card>

            {/* Google Preferred Sources CTA (hidden until Google lists the site) */}
            {PREFERRED_SOURCES_ENABLED && (
            <Card className="mt-8 p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-foreground mb-1">Bu kaynağı Google'da takip edin</h4>
                  <p className="text-sm text-muted-foreground">
                    Yeni yazılar ve güncellemeler için aliilhan.com.tr'yi tercih edilen kaynak olarak işaretleyin.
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

export default BlogPost;
