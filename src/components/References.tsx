import izygrowLogo from "@/assets/references/izygrow.png";
import sparkhubLogo from "@/assets/references/storyly.jpg";
import websightLogo from "@/assets/references/websight.png";
import misafirqrLogo from "@/assets/references/misafirqr.jpeg";
import gumrukcomLogo from "@/assets/references/gumrukcom.png";
import newebtechLogo from "@/assets/references/newebtech.jfif";

const references = [
  {
    name: "izyGrow",
    logo: izygrowLogo,
    description: "Growth Marketing Agency",
    darkBg: false,
  },
  {
    name: "Sparkhub Creative",
    logo: sparkhubLogo,
    description: "Dijital Pazarlama Ajansı",
    darkBg: false,
  },
  {
    name: "Websight",
    logo: websightLogo,
    description: "Dijital Pazarlama Ajansı",
    darkBg: false,
  },
  {
    name: "MisafirQR",
    logo: misafirqrLogo,
    description: "QR Menü Çözümleri",
    darkBg: false,
  },
  {
    name: "Gümrük.com.tr",
    logo: gumrukcomLogo,
    description: "Gümrük Danışmanlık Hizmetleri",
    darkBg: true,
  },
  {
    name: "Neweb Tech",
    logo: newebtechLogo,
    description: "Teknoloji Çözümleri",
    darkBg: true,
  },
];

const References = () => {
  // Duplicate references for seamless loop
  const duplicatedRefs = [...references, ...references, ...references];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary to-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Güvenilen Markalar
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Birlikte <span className="text-gradient">Çalıştığım</span> Firmalar
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Otomasyon ve veri analitiği alanında güvenilir çözümler sunduğum markalar
          </p>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden">
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        {/* Scrolling logos */}
        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {duplicatedRefs.map((ref, index) => (
            <div
              key={`${ref.name}-${index}`}
              className="group flex-shrink-0 mx-8"
            >
              <div className={`relative backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-border/50 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:border-primary/30 ${ref.darkBg ? 'bg-slate-800' : 'bg-white/95'}`}>
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <img
                  src={ref.logo}
                  alt={ref.name}
                  className="relative z-10 h-14 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-center text-sm font-medium text-foreground">
                {ref.name}
              </p>
              <p className="text-center text-xs text-muted-foreground">
                {ref.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust indicator */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm">
            <span className="text-primary font-semibold">10+</span> başarılı proje tamamlandı
          </p>
        </div>
      </div>
    </section>
  );
};

export default References;
