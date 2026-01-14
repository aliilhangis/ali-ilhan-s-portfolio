import izygrowLogo from "@/assets/references/izygrow.png";
import storylyLogo from "@/assets/references/storyly.jpg";
import websightLogo from "@/assets/references/websight.png";

const references = [
  {
    name: "izyGrow",
    logo: izygrowLogo,
    description: "Growth Marketing Agency",
  },
  {
    name: "Storyly",
    logo: storylyLogo,
    description: "Mobile Engagement Platform",
  },
  {
    name: "Websight",
    logo: websightLogo,
    description: "Dijital Pazarlama Ajansı",
  },
];

const References = () => {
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

        {/* Logos Grid */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {references.map((ref, index) => (
            <div
              key={ref.name}
              className="group flex flex-col items-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-border/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary/30">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <img
                  src={ref.logo}
                  alt={ref.name}
                  className="relative z-10 h-12 md:h-16 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="mt-4 text-sm text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {ref.description}
              </span>
            </div>
          ))}
        </div>

        {/* Trust indicator */}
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
