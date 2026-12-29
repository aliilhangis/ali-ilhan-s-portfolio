import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import GooglePreferredSourcesButton, { PREFERRED_SOURCES_ENABLED } from "@/components/GooglePreferredSourcesButton";
import {
  ArrowLeft, Clock, Calendar, User, ChevronRight, Phone,
  Search, PenTool, Plug, Bot, FlaskConical, Activity, TrendingUp, BookOpen, ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SSS from "@/data/danisman-sss.json";

// Head tags and JSON-LD for this page are also defined in scripts/prerender.mjs
// (the crawler-visible HTML). Keep the two in sync.
const URL = "https://www.aliilhan.com.tr/blog/n8n-otomasyon-danismani-ne-yapar";
const TITLE = "n8n Otomasyon Danışmanı Ne Yapar? Görevleri, Süreci ve Seçim Kriterleri";
const PAGE_TITLE = "n8n Otomasyon Danışmanı Ne Yapar? | Ali İlhan";
const DESCRIPTION =
  "n8n otomasyon danışmanının görevleri: süreç analizi, workflow tasarımı, API ve yapay zeka entegrasyonu, test, izleme ve optimizasyon. Çalışma süreci, sektör örnekleri ve danışman seçerken dikkat edilecekler.";
const PUBLISHED = "2026-12-15";
const CALENDLY = "https://calendly.com/aliilhann/new-meeting";

const Dot = () => <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />;

const gorevler = [
  { icon: Search, baslik: "Süreç analizi", metin: "Ekibin gün içinde elle yaptığı işleri tek tek listeler; hangisinin ne kadar zaman aldığını, ne sıklıkla tekrarlandığını ve hata payını ölçer. Otomasyona değecek işler burada seçilir." },
  { icon: PenTool, baslik: "Workflow tasarımı", metin: "Seçilen işin tetikleyicisini (yeni e-posta, form, saat, webhook), adımlarını, karar noktalarını ve hata durumunda ne olacağını kâğıt üzerinde netleştirir." },
  { icon: Plug, baslik: "Kurulum ve entegrasyon", metin: "İş akışını n8n'de kurar; CRM, ERP, e-posta, Google Sheets, veritabanı ve pazaryeri gibi sistemleri API ve webhook'larla birbirine bağlar." },
  { icon: Bot, baslik: "Yapay zeka entegrasyonu", metin: "Metin okuma, sınıflandırma, özetleme veya müşteriye yanıt verme gereken adımlara Claude, GPT ya da Gemini gibi modelleri ve gerektiğinde AI agent'ları ekler." },
  { icon: FlaskConical, baslik: "Test", metin: "Gerçek örnek verilerle uç durumları dener: eksik alan, bozuk ek, beklenmeyen dil, API'nin geç cevap vermesi. Canlıya ancak bu testlerden sonra çıkılır." },
  { icon: Activity, baslik: "İzleme ve hata yönetimi", metin: "Bir adım başarısız olduğunda ekibe Slack, e-posta veya WhatsApp üzerinden haber veren uyarılar kurar; çalıştırma geçmişini takip eder." },
  { icon: TrendingUp, baslik: "Optimizasyon", metin: "Çalışan otomasyonların süresini, maliyetini ve hata oranını izler; gereksiz adımları kaldırır, yapay zeka çağrılarını ucuzlatır, süreci büyütür." },
  { icon: BookOpen, baslik: "Dokümantasyon ve ekip eğitimi", metin: "Her iş akışının ne yaptığını, nereye bağlandığını ve nasıl değiştirileceğini yazar; ekibin basit düzenlemeleri kendisinin yapabilmesi için eğitim verir." },
  { icon: ShieldCheck, baslik: "Güvenlik ve veri koruma", metin: "API anahtarlarını merkezi saklar, kişisel verinin hangi adımlardan geçtiğini kontrol eder ve KVKK açısından riskli entegrasyonları önceden işaretler." },
];

const surec = [
  { baslik: "Keşif görüşmesi", metin: "15-30 dakikalık bir görüşmede en çok zaman alan ve en sık tekrar eden işler konuşulur." },
  { baslik: "Süreç haritası ve önceliklendirme", metin: "İşler, kazandıracağı zaman ve kurulum zorluğuna göre sıralanır. Önce az emekle çok kazandıran iş seçilir." },
  { baslik: "Prototip", metin: "Seçilen süreç için gerçek verilerle çalışan ilk iş akışı kurulur ve ekiple birlikte denenir." },
  { baslik: "Canlıya alma", metin: "Test edilen akış kalıcı sunucuda (self-hosted ya da n8n Cloud) yayına alınır, kimlik bilgileri ve uyarılar ayarlanır." },
  { baslik: "İzleme", metin: "İlk haftalarda çalıştırmalar yakından takip edilir, beklenmeyen durumlar düzeltilir." },
  { baslik: "İyileştirme ve yeni süreçler", metin: "İlk otomasyon oturduktan sonra listedeki bir sonraki sürece geçilir." },
];

const sektorler = [
  { sektor: "Üretim ve sanayi", is: "Müşteriden e-postayla gelen teklif taleplerini okuyup ürün, adet ve ölçü bilgisini tabloya veya ERP'ye aktarmak." },
  { sektor: "İhracat", is: "Hedef ülkede potansiyel alıcıları bulmak, web sitelerinden iletişim bilgisi toplamak ve satış ekibine puanlanmış liste hazırlamak." },
  { sektor: "Klinik ve hizmet işletmeleri", is: "WhatsApp ve web sitesinden gelen soruları yanıtlamak, randevu almak ve hatırlatma göndermek." },
  { sektor: "E-ticaret", is: "Pazaryeri siparişlerini, stokları ve ürün içeriklerini tek yerden yönetmek; ürün açıklaması ve görsel üretimini hızlandırmak." },
  { sektor: "Pazarlama ve ajanslar", is: "Rakip reklamlarını düzenli toplayıp analiz etmek, sosyal medya içerik akışını planlamak ve yayınlamak." },
  { sektor: "Sigorta ve finans", is: "Poliçe, teklif ve belge PDF'lerini yapay zekayla okuyup karşılaştırmalı özet çıkarmak." },
];

const BlogPostDanisman = () => {
  return (
    <>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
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
            <li className="text-foreground">n8n Otomasyon Danışmanı</li>
          </ol>
        </nav>

        <article className="container mx-auto max-w-4xl px-4 pb-16">
          <header className="mb-10">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Rehber</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-foreground">
              {TITLE}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <Link to="/" className="hover:text-primary transition-colors">Ali İlhan</Link>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={PUBLISHED}>15 Aralık 2026</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>8 dakika okuma</span>
              </div>
            </div>
          </header>

          <div className="prose prose-invert max-w-none space-y-6">
            <Card className="p-6 border-primary/30 bg-primary/5">
              <p className="text-lg text-foreground leading-relaxed">
                <strong className="text-primary">Kısa cevap:</strong> n8n otomasyon danışmanı, şirketteki tekrar eden manuel işleri bulur,
                hangilerinin otomatikleşmeye değdiğine karar verir ve bunları n8n üzerinde çalışan iş akışlarına dönüştürür.
                İşi <strong className="text-foreground">süreç analizi</strong> ile başlar;{" "}
                <strong className="text-foreground">kurulum, API ve yapay zeka entegrasyonu, test, izleme ve optimizasyon</strong> ile devam eder,
                ekibe dokümantasyon ve eğitimle teslim ederek biter.
              </p>
            </Card>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Otomasyon danışmanı kimdir?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Otomasyon danışmanı, iş süreçlerini anlayan ve bu süreçleri yazılım araçlarıyla otomatik çalışır hale getiren kişidir.
                Bir yazılım geliştiriciden farkı, işe koddan değil süreçten başlamasıdır. Önce "bu işi otomatikleştirmeye değer mi, ne kazandırır?"
                sorusuna cevap arar, sonra uygun aracı seçer.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                n8n otomasyon danışmanı bu işi ağırlıklı olarak <strong className="text-foreground">n8n</strong> ile yapar. n8n, uygulamaları,
                API'leri, veritabanlarını ve yapay zeka modellerini görsel bir akış üzerinde birbirine bağlayan, kendi sunucunuzda da
                çalıştırabildiğiniz açık kaynaklı bir otomasyon platformudur. Hazır bağlantısı olmayan sistemler için danışman küçük kod
                parçaları veya doğrudan API çağrıları ekler.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Bir n8n otomasyon danışmanının görevleri nelerdir?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Bir projede danışmanın üstlendiği dokuz temel görev var. Küçük projelerde bunlar birkaç güne sığar, büyük projelerde her biri ayrı bir aşamadır.
              </p>
              <div className="grid md:grid-cols-2 gap-4 not-prose mt-6">
                {gorevler.map(({ icon: Icon, baslik, metin }) => (
                  <Card key={baslik} className="p-5 border-primary/20">
                    <div className="flex items-start gap-3">
                      <Icon className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-bold text-foreground mb-1">{baslik}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{metin}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Otomasyon danışmanlığı süreci nasıl işler?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Kendi projelerimde izlediğim süreç altı adımdan oluşuyor. Amaç, büyük bir dönüşüm planıyla başlamak yerine tek bir süreci
                hızla çalışır hale getirip oradan büyümek.
              </p>
              <ol className="space-y-3 mt-4 not-prose">
                {surec.map((adim, i) => (
                  <li key={adim.baslik} className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    <div>
                      <strong className="text-foreground">{adim.baslik}:</strong>{" "}
                      <span className="text-muted-foreground">{adim.metin}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Otomasyon danışmanı hangi araçları kullanır?</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">İş akışı platformu:</strong> n8n (self-hosted veya n8n Cloud). Gerektiğinde Make veya Zapier ile karşılaştırma yapılır.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Bağlantı katmanı:</strong> REST API'ler, webhook'lar, OAuth ile bağlanan SaaS uygulamaları.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Veri:</strong> Google Sheets, Supabase/PostgreSQL ve n8n data table'ları.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">CRM ve iş uygulamaları:</strong> HubSpot, Zoho, Salesforce, ERP sistemleri, e-posta ve WhatsApp.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Yapay zeka:</strong> Claude, GPT ve Gemini modelleri; doküman okuma, sınıflandırma ve AI agent'lar.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Veri toplama:</strong> Apify gibi scraping araçları ve harita/firma rehberi kaynakları.</span></li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Hangi sektörlerde hangi işler otomatikleştirilir?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Otomasyon danışmanlığı tek bir sektöre bağlı değil. Aşağıdaki örnekler, farklı sektörlerden bana en sık gelen taleplerden derlendi.
              </p>
              <div className="overflow-x-auto not-prose mt-4">
                <table className="w-full text-sm border border-border/50 rounded-lg">
                  <thead>
                    <tr className="bg-primary/10 text-left">
                      <th className="p-3 text-foreground font-semibold">Sektör</th>
                      <th className="p-3 text-foreground font-semibold">Tipik otomasyon</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sektorler.map((s) => (
                      <tr key={s.sektor} className="border-t border-border/50">
                        <td className="p-3 text-foreground font-medium align-top whitespace-nowrap">{s.sektor}</td>
                        <td className="p-3 text-muted-foreground">{s.is}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Canlı örnekler için{" "}
                <Link to="/automations/lead-enrichment" className="text-primary hover:underline">Lead Enrichment</Link>,{" "}
                <Link to="/automations/ai-chatbot" className="text-primary hover:underline">AI Chatbot</Link>,{" "}
                <Link to="/automations/social-media-scraper" className="text-primary hover:underline">Sosyal Medya Scraper</Link> ve{" "}
                <Link to="/automations/website-checker" className="text-primary hover:underline">Website Checker</Link> iş akışlarına bakabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Bir şirketin otomasyon danışmanına ihtiyacı olduğunu nasıl anlarsınız?</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Dot /> Ekip her gün aynı bilgiyi bir sistemden alıp başka bir sisteme elle kopyalıyor.</li>
                <li className="flex items-start gap-2"><Dot /> E-postayla gelen teklif, sipariş veya başvurular birinin okuyup tabloya geçirmesini bekliyor.</li>
                <li className="flex items-start gap-2"><Dot /> Müşteri sorularına mesai dışında cevap verilemiyor.</li>
                <li className="flex items-start gap-2"><Dot /> Haftalık raporlar birkaç farklı yerden veri toplanarak elle hazırlanıyor.</li>
                <li className="flex items-start gap-2"><Dot /> Satış ekibi yeni müşteri adayı bulmaya satıştan daha çok zaman harcıyor.</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Bu maddelerden ikisi veya daha fazlası tanıdık geliyorsa, büyük ihtimalle haftada birkaç saati geri kazandıracak bir otomasyon fırsatı var.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Otomasyon danışmanı seçerken nelere dikkat etmeli?</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Çalışan örnekler:</strong> Ekran görüntüsü değil, canlıda çalışan iş akışları gösterebiliyor mu?</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Önce süreci soruyor mu:</strong> İlk görüşmede araçtan önce işinizi anlamaya mı çalışıyor?</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Hata yönetimi:</strong> Bir adım başarısız olunca ne olacağını planlıyor mu?</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Devir teslim:</strong> Dokümantasyon ve ekip eğitimi teklifin içinde mi?</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Veri güvenliği:</strong> Kişisel verinin nereden geçtiğini ve nerede saklandığını açıklayabiliyor mu?</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Sahiplik:</strong> İş akışları ve hesaplar sizin adınıza mı kuruluyor?</span></li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Otomasyon danışmanlığının maliyetini neler belirler?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Fiyatı belirleyen asıl şey araç değil, sürecin karmaşıklığıdır. Bağlanacak sistem sayısı, hazır entegrasyonu olmayan sistemler,
                yapay zeka adımlarının sayısı, onay ve istisna kurallarının çokluğu, beklenen çalıştırma hacmi ve sonrasında destek ihtiyacı
                maliyeti doğrudan etkiler. Bu yüzden sağlıklı bir teklif ancak süreç haritası çıkarıldıktan sonra verilebilir.
                Hizmetin kapsamını ve KOBİ örneklerini{" "}
                <Link to="/n8n-danismanligi" className="text-primary hover:underline">n8n danışmanlığı</Link> sayfasında bulabilirsiniz.
                Hangi sistemlerin nasıl bağlandığını{" "}
                <Link to="/n8n-danismanligi#n8n-entegrasyon-hizmeti" className="text-primary hover:underline">n8n entegrasyon hizmeti</Link> bölümünde anlattım.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Sık sorulan sorular</h2>
              <div className="space-y-4 not-prose">
                {SSS.map((item) => (
                  <Card key={item.q} className="p-5 border-primary/20">
                    <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{item.a}</p>
                  </Card>
                ))}
              </div>
            </section>

            <Card className="p-6 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/5 mt-12 not-prose">
              <h2 className="text-xl font-bold text-foreground mb-2">İlk otomasyonunuzu birlikte seçelim</h2>
              <p className="text-muted-foreground mb-4">
                15 dakikalık ücretsiz görüşmede ekibinizin en çok zaman kaybettiği işi konuşalım ve otomatikleştirmeye değip değmediğine birlikte karar verelim.
              </p>
              <Button asChild className="gap-2">
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer">
                  <Phone className="w-4 h-4" />
                  Ücretsiz 15 dk Danışmanlık Al
                </a>
              </Button>
            </Card>

            <Card className="p-6 border-primary/20 mt-8">
              <h2 className="text-lg font-bold text-foreground mb-2">Yazar hakkında</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <Link to="/" className="text-primary hover:underline font-semibold">Ali İlhan</Link>, İzmir merkezli n8n ve yapay zeka otomasyon danışmanıdır.
                Şirketlere n8n iş akışları, AI agent'lar ve otomasyon destekli satış sistemleri kuruyor; GoIT Türkiye AI Automator programında
                mentorluk ve satış modülü eğitmenliği yapıyor. Öncesinde ASELSAN'da proje yönetimi alanında çalıştı.
              </p>
            </Card>

            {/* Google Preferred Sources CTA (hidden until Google lists the site) */}
            {PREFERRED_SOURCES_ENABLED && (
            <Card className="mt-8 p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h2 className="font-bold text-foreground mb-1 text-base">Bu kaynağı Google'da takip edin</h2>
                  <p className="text-sm text-muted-foreground">
                    Yeni rehberler için aliilhan.com.tr'yi tercih edilen kaynak olarak işaretleyin.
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

export default BlogPostDanisman;
