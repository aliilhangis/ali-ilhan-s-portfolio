import { Button } from "@/components/ui/button";
import { Github, Linkedin, Youtube, Mail, ArrowDown } from "lucide-react";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Name with glow effect */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-glow-pulse">
                Ali İlhan
              </span>
            </h1>
            <div className="flex flex-wrap justify-center gap-2 text-lg md:text-xl text-muted-foreground">
              <span className="px-4 py-2 bg-card/50 backdrop-blur-sm rounded-full border border-primary/20">
                Automation Expert
              </span>
              <span className="px-4 py-2 bg-card/50 backdrop-blur-sm rounded-full border border-primary/20">
                AI & No-Code Specialist
              </span>
              <span className="px-4 py-2 bg-card/50 backdrop-blur-sm rounded-full border border-primary/20">
                Co-Founder @ Pinyto
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            İş süreçlerini 
            <span className="text-primary font-semibold"> yapay zeka ve otomasyon </span> 
            ile dönüştüren, no-code/low-code çözümlerle hızlı ve etkili ürünler geliştiren otomasyon uzmanı
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button 
              variant="outline" 
              size="lg" 
              className="gap-2 group hover:border-primary hover:bg-primary/10 transition-all"
              asChild
            >
              <a href="https://github.com/aliilhangis" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                GitHub
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="gap-2 group hover:border-primary hover:bg-primary/10 transition-all"
              asChild
            >
              <a href="https://linkedin.com/in/aliiilhan" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                LinkedIn
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="gap-2 group hover:border-primary hover:bg-primary/10 transition-all"
              asChild
            >
              <a href="https://youtube.com/@the_aliilhan" target="_blank" rel="noopener noreferrer">
                <Youtube className="w-5 h-5 group-hover:scale-110 transition-transform" />
                YouTube
              </a>
            </Button>
            <Button 
              size="lg" 
              className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all"
              onClick={() => scrollToSection('contact')}
            >
              <Mail className="w-5 h-5" />
              İletişim
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-12 animate-bounce">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Scroll to about section"
            >
              <ArrowDown className="w-6 h-6 mx-auto" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
