import { Button } from "@/components/ui/button";
import { PREFERRED_SOURCES_ENABLED, FAVORITES_URL } from "@/components/GooglePreferredSourcesButton";
import { Github, Linkedin, Youtube, Mail, ArrowDown, ShoppingBag, Briefcase, Phone, BookOpen, Star } from "lucide-react";
import { Link } from "react-router-dom";
import profileImage from "@/assets/profile.jpeg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 pt-28 md:pt-32 pb-16">
      {/* Animated background with n8n vibe */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.15),transparent_60%)]" />
      
      {/* Workflow nodes decoration */}
      <div className="absolute top-20 left-10 w-4 h-4 rounded-full bg-primary/40 animate-glow-pulse" />
      <div className="absolute top-40 right-20 w-3 h-3 rounded-full bg-accent/50 animate-glow-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-32 left-1/4 w-2 h-2 rounded-full bg-primary/30 animate-glow-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Profile Photo */}
          <div className="relative inline-block">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary/50 shadow-glow mx-auto">
              <img 
                src={profileImage} 
                alt="Ali İlhan" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/40 rounded-full text-primary font-semibold text-sm backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                n8n Expert
              </div>
            </div>
          </div>

          {/* Name with glow effect */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Ali İlhan
              </span>
              <span className="block mt-4 text-2xl md:text-3xl font-semibold text-foreground">
                n8n Otomasyon Uzmanı
              </span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            İş akışlarınızı <span className="text-primary font-semibold">n8n</span> ile otomatikleştirin. 
            <br className="hidden md:block" />
            Manuel işleri akıllı workflow'lara dönüştürün.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all text-lg px-8 animate-pulse hover:animate-none"
              asChild
            >
              <a href="https://calendly.com/aliilhann/new-meeting" target="_blank" rel="noopener noreferrer">
                <Phone className="w-5 h-5" />
                Ücretsiz 15 dk Danışmanlık Al
              </a>
            </Button>
            <Button 
              size="lg" 
              className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all text-lg px-8"
              asChild
            >
              <Link to="/portfolio">
                <Briefcase className="w-5 h-5" />
                Portföyüm
              </Link>
            </Button>
            <Button 
              size="lg" 
              className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all text-lg px-8"
              asChild
            >
              <Link to="/blog">
                <BookOpen className="w-5 h-5" />
                Blog
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="gap-2 group hover:border-primary hover:bg-primary/10 transition-all"
              onClick={() => scrollToSection('contact')}
            >
              <Mail className="w-5 h-5" />
              İletişim
            </Button>
          </div>

          {/* Follow CTA (hidden until Google lists the site, see GooglePreferredSourcesButton) */}
          {PREFERRED_SOURCES_ENABLED && (
          <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
            <span className="text-sm text-muted-foreground">Bu kaynağı takip edin:</span>
            <a
              href={FAVORITES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Star className="w-4 h-4" />
              Google'da Tercih Et
            </a>
          </div>
          )}

          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:bg-primary/10 hover:text-primary transition-all"
              asChild
            >
              <a href="https://github.com/aliilhangis" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:bg-primary/10 hover:text-primary transition-all"
              asChild
            >
              <a href="https://linkedin.com/in/aliiilhan" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:bg-primary/10 hover:text-primary transition-all"
              asChild
            >
              <a href="https://youtube.com/@the_aliilhan" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:bg-primary/10 hover:text-primary transition-all"
              asChild
            >
              <a href="https://aliilhann.gumroad.com/" target="_blank" rel="noopener noreferrer" aria-label="Gumroad">
                <ShoppingBag className="w-5 h-5" />
              </a>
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
