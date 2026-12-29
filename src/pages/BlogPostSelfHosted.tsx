import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import GooglePreferredSourcesButton, { PREFERRED_SOURCES_ENABLED } from "@/components/GooglePreferredSourcesButton";
import { ArrowLeft, Clock, Calendar, User, ChevronRight, Phone, Server, Database, Lock, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SSS from "@/data/selfhosted-sss.json";

// Head tags and JSON-LD for this page are also defined in scripts/prerender.mjs
// (the crawler-visible HTML). Keep the two in sync.
const URL = "https://www.aliilhan.com.tr/blog/n8n-self-hosted-kurulum-rehberi";
const TITLE = "n8n Self-Hosted Kurulum Rehberi: Docker, PostgreSQL, SSL ve Ölçeklendirme";
const PAGE_TITLE = "n8n Self-Hosted Kurulum Rehberi (Docker + PostgreSQL) | Ali İlhan";
const DESCRIPTION =
  "n8n'i kendi sunucunuza canlı ortama hazır kurun: Docker Compose, PostgreSQL, Caddy ile reverse proxy ve otomatik SSL, yedekleme, güncelleme ve queue mode ile ölçeklendirme. Kopyalanabilir dosyalarla adım adım.";
const PUBLISHED = "2026-12-20";
const CALENDLY = "https://calendly.com/aliilhann/new-meeting";

const Dot = () => <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />;

const Code = ({ children, label }: { children: string; label?: string }) => (
  <div className="not-prose my-4">
    {label && <div className="text-xs font-mono text-primary mb-1">{label}</div>}
    <pre className="bg-muted/60 border border-border/50 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
      <code className="font-mono text-foreground whitespace-pre">{children}</code>
    </pre>
  </div>
);

const mimari = [
  { icon: Server, baslik: "n8n + task runner", metin: "İş akışlarını çalıştıran ana uygulama. Code node'ları ayrı bir runner konteynerinde, izole biçimde çalışır." },
  { icon: Database, baslik: "PostgreSQL", metin: "Workflow'lar, kimlik bilgileri ve çalıştırma geçmişi burada tutulur. Canlı ortamda SQLite yerine tercih edilir." },
  { icon: Lock, baslik: "Caddy (reverse proxy)", metin: "Dışarıya açılan tek kapı. HTTPS sertifikasını Let's Encrypt'ten otomatik alır ve yeniler." },
  { icon: Layers, baslik: "Redis + worker (opsiyonel)", metin: "Yük arttığında queue mode için eklenir; çalıştırmalar birden fazla worker'a dağıtılır." },
];

const ENV = `# .env
N8N_VERSION=3.5.5          # docs.n8n.io'daki güncel sürümü yazın
DOMAIN=n8n.sirketiniz.com
GENERIC_TIMEZONE=Europe/Istanbul

POSTGRES_USER=n8n
POSTGRES_PASSWORD=uzun-ve-rastgele-bir-sifre
POSTGRES_DB=n8n

# openssl rand -hex 32 ile üretin ve AYRICA güvenli bir yerde saklayın
N8N_ENCRYPTION_KEY=buraya-64-karakterlik-anahtar
RUNNERS_AUTH_TOKEN=buraya-baska-bir-rastgele-deger`;

const COMPOSE = `# docker-compose.yml
volumes:
  db_storage:
  n8n_storage:
  caddy_data:

services:
  postgres:
    image: postgres:18
    restart: always
    environment:
      - POSTGRES_USER
      - POSTGRES_PASSWORD
      - POSTGRES_DB
      - PGDATA=/var/lib/postgresql/data
    volumes:
      - db_storage:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U \${POSTGRES_USER} -d \${POSTGRES_DB}"]
      interval: 5s
      timeout: 5s
      retries: 10

  n8n:
    image: docker.n8n.io/n8nio/n8n:\${N8N_VERSION}
    restart: always
    environment:
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=postgres
      - DB_POSTGRESDB_DATABASE=\${POSTGRES_DB}
      - DB_POSTGRESDB_USER=\${POSTGRES_USER}
      - DB_POSTGRESDB_PASSWORD=\${POSTGRES_PASSWORD}
      - N8N_ENCRYPTION_KEY=\${N8N_ENCRYPTION_KEY}
      - N8N_HOST=\${DOMAIN}
      - N8N_PROTOCOL=https
      - WEBHOOK_URL=https://\${DOMAIN}/
      - N8N_PROXY_HOPS=1
      - GENERIC_TIMEZONE=\${GENERIC_TIMEZONE}
      - TZ=\${GENERIC_TIMEZONE}
      - EXECUTIONS_DATA_PRUNE=true
      - EXECUTIONS_DATA_MAX_AGE=336
      - N8N_RUNNERS_MODE=external
      - N8N_RUNNERS_AUTH_TOKEN=\${RUNNERS_AUTH_TOKEN}
      - N8N_RUNNERS_BROKER_LISTEN_ADDRESS=0.0.0.0
    volumes:
      - n8n_storage:/home/node/.n8n
    depends_on:
      postgres:
        condition: service_healthy

  n8n-runner:
    image: n8nio/runners:\${N8N_VERSION}
    restart: always
    environment:
      - N8N_RUNNERS_AUTH_TOKEN=\${RUNNERS_AUTH_TOKEN}
      - N8N_RUNNERS_TASK_BROKER_URI=http://n8n:5679
    depends_on:
      - n8n

  caddy:
    image: caddy:2
    restart: always
    ports:
      - "80:80"
      - "443:443"
    environment:
      - DOMAIN=\${DOMAIN}
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
    depends_on:
      - n8n`;

const CADDY = `# Caddyfile
{$DOMAIN} {
    reverse_proxy n8n:5678
}`;

const KURULUM = `# Docker'ı kurun (Ubuntu 24.04)
curl -fsSL https://get.docker.com | sh

# Güvenlik duvarı: yalnızca SSH, HTTP ve HTTPS açık kalsın
sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable

# Proje klasörü
mkdir -p ~/n8n && cd ~/n8n
# .env, docker-compose.yml ve Caddyfile dosyalarını bu klasöre koyun

docker compose up -d
docker compose logs -f n8n   # "Editor is now accessible" satırını bekleyin`;

const YEDEK = `# Her gece 03:00'te veritabanı yedeği (crontab -e)
0 3 * * * cd ~/n8n && docker compose exec -T postgres \\
  pg_dump -U n8n n8n | gzip > ~/yedek/n8n-$(date +\\%F).sql.gz

# 14 günden eski yedekleri sil
0 4 * * * find ~/yedek -name "n8n-*.sql.gz" -mtime +14 -delete`;

const GUNCELLE = `# 1) Yedek alın  2) .env içinde N8N_VERSION değerini değiştirin
docker compose pull
docker compose up -d
docker compose logs -f n8n`;

const QUEUE = `# n8n servisine (ve worker'a) eklenecek değişkenler
- EXECUTIONS_MODE=queue
- QUEUE_BULL_REDIS_HOST=redis
- QUEUE_HEALTH_CHECK_ACTIVE=true

# Yeni servisler
redis:
  image: redis:7-alpine
  restart: always

n8n-worker:
  image: docker.n8n.io/n8nio/n8n:\${N8N_VERSION}
  command: worker
  # n8n servisiyle aynı environment ve volume ayarları`;

const hatalar = [
  { hata: "Webhook adresleri localhost:5678 olarak görünüyor", cozum: "WEBHOOK_URL değişkeni eksik ya da yanlış. https://alanadiniz/ olarak ayarlayıp konteyneri yeniden başlatın." },
  { hata: "Tarayıcıda secure cookie uyarısı çıkıyor", cozum: "n8n'e HTTPS olmadan erişiyorsunuz. Caddy'nin sertifikayı aldığını ve N8N_PROTOCOL=https olduğunu kontrol edin." },
  { hata: "Caddy sertifika alamıyor", cozum: "Alan adının A kaydı sunucu IP'sini göstermiyor ya da 80/443 portları kapalı. DNS yayılımını bekleyin ve ufw kurallarına bakın." },
  { hata: "Code node hata veriyor veya zaman aşımına uğruyor", cozum: "Task runner konteyneri çalışmıyor ya da RUNNERS_AUTH_TOKEN iki serviste farklı. docker compose ps ile runner'ın ayakta olduğunu doğrulayın." },
  { hata: "Zamanlanmış workflow'lar yanlış saatte çalışıyor", cozum: "GENERIC_TIMEZONE ayarlı değil. Europe/Istanbul yapın; workflow ayarlarında ayrı bir saat dilimi seçilmediğinden emin olun." },
  { hata: "Disk hızla doluyor", cozum: "Çalıştırma geçmişi birikiyor. EXECUTIONS_DATA_PRUNE=true ve EXECUTIONS_DATA_MAX_AGE (saat) değerleriyle eski kayıtları otomatik silin." },
];

const BlogPostSelfHosted = () => {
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
            <li className="text-foreground">n8n Self-Hosted Kurulum</li>
          </ol>
        </nav>

        <article className="container mx-auto max-w-4xl px-4 pb-16">
          <header className="mb-10">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Teknik Rehber</Badge>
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
                <time dateTime={PUBLISHED}>20 Aralık 2026</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10 dakika okuma</span>
              </div>
            </div>
          </header>

          <div className="prose prose-invert max-w-none space-y-6">
            <Card className="p-6 border-primary/30 bg-primary/5">
              <p className="text-lg text-foreground leading-relaxed">
                <strong className="text-primary">Kısa cevap:</strong> n8n'i canlı ortamda kendi sunucunuzda çalıştırmanın en sağlam yolu{" "}
                <strong className="text-foreground">Docker Compose</strong> ile n8n, <strong className="text-foreground">PostgreSQL</strong> ve
                önüne otomatik SSL alan bir <strong className="text-foreground">reverse proxy (Caddy)</strong> kurmaktır. 2 vCPU ve 4 GB RAM'li bir VPS,
                bir alan adı ve aşağıdaki üç dosya ile kurulum yaklaşık 30 dakika sürer. Asıl iş kurulumdan sonra gelir:
                yedekleme, güncelleme ve gerektiğinde queue mode ile ölçeklendirme.
              </p>
            </Card>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Neden n8n'i kendi sunucunuzda çalıştırmalısınız?</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Veri kontrolü:</strong> Müşteri verisi seçtiğiniz sunucuda kalır. Sigorta, sağlık ve finans gibi KVKK hassasiyeti yüksek sektörlerde bu çoğu zaman belirleyicidir.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Maliyet:</strong> Community Edition ücretsizdir; çalıştırma başına ödeme yoktur. Yüksek hacimde aylık maliyet bir VPS ücretine iner.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Esneklik:</strong> Community node'ları, özel ortam değişkenlerini ve iç ağdaki sistemlere (ERP, veritabanı) doğrudan erişimi siz belirlersiniz.</span></li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Karşılığında sunucunun bakımı, güvenliği ve yedeklemesi sizin sorumluluğunuzdadır. Sunucu yönetmek istemeyen küçük ekipler için n8n Cloud
                daha pratik olabilir. Bu kararın detaylarını{" "}
                <Link to="/blog/n8n-otomasyon-danismani-ne-yapar" className="text-primary hover:underline">n8n otomasyon danışmanı ne yapar</Link>{" "}
                yazısında ve{" "}
                <Link to="/blog/n8n-vs-make-maliyet-karsilastirma" className="text-primary hover:underline">n8n ve Make maliyet karşılaştırmasında</Link> anlattım.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Canlı ortam mimarisi</h2>
              <p className="text-muted-foreground leading-relaxed">
                Kuracağımız yapı dört parçadan oluşuyor. Dışarıya yalnızca Caddy açık; n8n ve veritabanı Docker'ın iç ağında kalıyor.
              </p>
              <div className="grid md:grid-cols-2 gap-4 not-prose mt-6">
                {mimari.map(({ icon: Icon, baslik, metin }) => (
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
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Gereksinimler</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Sunucu:</strong> Ubuntu 24.04, en az 2 vCPU, 4 GB RAM, 40 GB SSD. Türkiye'de veya AB'de bir veri merkezi KVKK açısından işinizi kolaylaştırır.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Alan adı:</strong> n8n.sirketiniz.com gibi bir alt alan adı ve bunun sunucu IP'sine yönlenen bir A kaydı.</span></li>
                <li className="flex items-start gap-2"><Dot /> <span><strong className="text-foreground">Erişim:</strong> Sunucuya SSH ile bağlanabilen, sudo yetkili bir kullanıcı.</span></li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Adım 1: Ortam değişkenlerini hazırlayın</h2>
              <p className="text-muted-foreground leading-relaxed">
                Tüm şifreleri ve ayarları tek bir <code>.env</code> dosyasında topluyoruz. En kritik satır <code>N8N_ENCRYPTION_KEY</code>: n8n kaydettiğiniz
                API anahtarlarını ve şifreleri bununla şifreler. Kaybederseniz yedekten dönseniz bile kimlik bilgilerini açamazsınız.
              </p>
              <Code>{ENV}</Code>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Adım 2: Docker Compose dosyası (n8n + PostgreSQL + Caddy)</h2>
              <p className="text-muted-foreground leading-relaxed">
                Bu dosya n8n'in resmi <code>n8n-hosting</code> örneğine dayanıyor; üzerine reverse proxy, saat dilimi ve çalıştırma geçmişi temizliği eklendi.
                n8n'in 5678 portunu dışarıya açmadığımıza dikkat edin: trafik yalnızca Caddy üzerinden gelir.
              </p>
              <Code>{COMPOSE}</Code>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Adım 3: Reverse proxy ve SSL</h2>
              <p className="text-muted-foreground leading-relaxed">
                Caddy, alan adı sunucuya yönlendirildiği anda Let's Encrypt'ten sertifika alır ve süresi dolmadan yeniler. Ayrı bir certbot kurulumuna gerek kalmaz.
                Nginx kullanmayı tercih ederseniz, webhook'lar ve editörün canlı bağlantısı için WebSocket yönlendirmesini (<code>Upgrade</code> ve{" "}
                <code>Connection</code> başlıkları) açmayı unutmayın.
              </p>
              <Code>{CADDY}</Code>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Adım 4: Sunucuyu hazırlayın ve başlatın</h2>
              <Code>{KURULUM}</Code>
              <p className="text-muted-foreground leading-relaxed">
                Ardından <code>https://n8n.sirketiniz.com</code> adresini açın ve ilk sahip (owner) hesabını oluşturun. Hemen ardından ayarlardan iki adımlı
                doğrulamayı (2FA) açın; internete açık bir n8n panelinin tek koruması bu hesaptır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Yedekleme: kurulumun en çok atlanan kısmı</h2>
              <p className="text-muted-foreground leading-relaxed">
                Bir n8n kurulumunu geri getirmek için üç şeye ihtiyacınız var: PostgreSQL yedeği, <code>N8N_ENCRYPTION_KEY</code> ve <code>.env</code> dosyası.
                Veritabanı yedeğini her gece otomatik alın ve sunucunun dışına (S3, Google Drive veya başka bir sunucu) kopyalayın.
              </p>
              <Code>{YEDEK}</Code>
              <p className="text-muted-foreground leading-relaxed">
                Ek güvence olarak workflow'ları n8n'in kendi CLI'ı ile JSON olarak dışa aktarıp bir Git deposunda saklamak, hangi workflow'un ne zaman
                değiştiğini de görmenizi sağlar.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Güncelleme</h2>
              <p className="text-muted-foreground leading-relaxed">
                n8n sık sürüm çıkarır. Sürümü <code>latest</code> yerine <code>.env</code> içinde sabitlemek, neyin ne zaman değiştiğini kontrol etmenizi sağlar.
              </p>
              <Code>{GUNCELLE}</Code>
              <p className="text-muted-foreground leading-relaxed">
                Ana sürüm geçişlerinden (örneğin 2.x'ten 3.x'e) önce n8n'in breaking changes notlarını okuyun. Kritik workflow'larınız varsa güncellemeyi önce
                aynı compose dosyasıyla kurulmuş bir test sunucusunda deneyin.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Ölçeklendirme: ne zaman queue mode?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Varsayılan kurulumda tüm çalıştırmalar tek n8n sürecinde yürür. Günde birkaç bin çalıştırmaya kadar bu yeterlidir. Şu belirtileri görüyorsanız
                queue mode'a geçme zamanı gelmiştir:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Dot /> Yoğun saatlerde editör yavaşlıyor veya webhook'lar geç cevap veriyor.</li>
                <li className="flex items-start gap-2"><Dot /> Uzun süren yapay zeka veya dosya işleme adımları diğer workflow'ları bekletiyor.</li>
                <li className="flex items-start gap-2"><Dot /> Sunucunun CPU'su düzenli olarak %80'in üzerinde.</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Queue mode'da ana n8n süreci tetikleyicileri ve editörü yönetir, çalıştırmaları Redis kuyruğuna bırakır; worker'lar bu kuyruktan iş alır.
                Yük arttıkça yalnızca worker sayısını artırırsınız. Bu modda <code>N8N_ENCRYPTION_KEY</code> tüm süreçlerde aynı olmalıdır.
              </p>
              <Code>{QUEUE}</Code>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Sık karşılaşılan hatalar ve çözümleri</h2>
              <div className="overflow-x-auto not-prose mt-4">
                <table className="w-full text-sm border border-border/50 rounded-lg">
                  <thead>
                    <tr className="bg-primary/10 text-left">
                      <th className="p-3 text-foreground font-semibold">Belirti</th>
                      <th className="p-3 text-foreground font-semibold">Çözüm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hatalar.map((h) => (
                      <tr key={h.hata} className="border-t border-border/50">
                        <td className="p-3 text-foreground font-medium align-top">{h.hata}</td>
                        <td className="p-3 text-muted-foreground">{h.cozum}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Canlıya almadan önce kontrol listesi</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Dot /> HTTPS çalışıyor, 5678 portu dışarıdan erişilemiyor.</li>
                <li className="flex items-start gap-2"><Dot /> Owner hesabında 2FA açık.</li>
                <li className="flex items-start gap-2"><Dot /> <code>N8N_ENCRYPTION_KEY</code> sunucu dışında güvenli bir yerde saklı.</li>
                <li className="flex items-start gap-2"><Dot /> Gece yedeği alınıyor ve en az bir kez geri yükleme denendi.</li>
                <li className="flex items-start gap-2"><Dot /> Çalıştırma geçmişi otomatik temizleniyor.</li>
                <li className="flex items-start gap-2"><Dot /> Hata veren workflow'lar için bir Error Workflow ile e-posta veya WhatsApp bildirimi kurulu.</li>
              </ul>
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
              <h2 className="text-xl font-bold text-foreground mb-2">Kurulumu birlikte yapalım</h2>
              <p className="text-muted-foreground mb-4">
                n8n'i kendi sunucunuza kurmak, mevcut kurulumunuzu PostgreSQL'e taşımak ya da queue mode'a geçmek istiyorsanız 15 dakikalık ücretsiz
                görüşmede ihtiyacınızı konuşalım.
              </p>
              <p className="text-muted-foreground mb-4">
                Kurulumu ve sistemlerinizi bağlamayı bana bırakmak isterseniz{" "}
                <Link to="/n8n-danismanligi" className="text-primary hover:underline">n8n entegrasyon hizmetine</Link> bakabilirsiniz.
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

export default BlogPostSelfHosted;
