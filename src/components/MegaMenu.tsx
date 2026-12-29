import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChevronDown, Menu, Phone, Lock } from "lucide-react";
import profileImage from "@/assets/profile.jpeg";
import AutomationsPanel from "./mega-menu/AutomationsPanel";
import PortfolioPanel from "./mega-menu/PortfolioPanel";
import { AUTOMATION_CATEGORIES } from "@/data/automations-catalog";
import { cn } from "@/lib/utils";

type OpenPanel = "automations" | "portfolio" | null;

const MegaMenu = () => {
  const [open, setOpen] = useState<OpenPanel>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close panel on route change
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled || open
          ? "bg-background/85 backdrop-blur-xl border-b border-primary/10"
          : "bg-transparent"
      )}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="container mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary/50 group-hover:border-primary transition-colors">
            <img src={profileImage} alt="Ali İlhan" className="w-full h-full object-cover" />
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="text-sm font-bold text-foreground">Ali İlhan</div>
            <div className="text-[10px] text-primary uppercase tracking-wider">n8n Expert</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <NavLinkItem to="/">Anasayfa</NavLinkItem>
          <NavLinkItem to="/n8n-danismanligi">n8n Danışmanlığı</NavLinkItem>

          <NavTrigger
            label="Otomasyonlar"
            active={open === "automations"}
            onHover={() => setOpen("automations")}
          />
          <NavTrigger
            label="Portföy"
            active={open === "portfolio"}
            onHover={() => setOpen("portfolio")}
          />

          <NavLinkItem to="/blog">Blog</NavLinkItem>
          <NavLinkItem to="/#about">Hakkımda</NavLinkItem>
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button
            size="sm"
            className="gap-1.5 bg-gradient-accent text-accent-foreground hover:shadow-glow"
            asChild
          >
            <a
              href="https://calendly.com/aliilhann/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone className="w-3.5 h-3.5" />
              İletişime Geç
            </a>
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Menüyü aç">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[88vw] sm:w-96 overflow-y-auto p-0">
            <SheetTitle className="sr-only">Menü</SheetTitle>
            <MobileMenu onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop mega panel */}
      {open && (
        <div
          className="absolute left-0 right-0 top-full px-4 pb-6 animate-in fade-in slide-in-from-top-1 duration-200"
          onMouseEnter={() => setOpen(open)}
        >
          <div className="container mx-auto max-w-7xl flex justify-center">
            {open === "automations" && <AutomationsPanel onNavigate={() => setOpen(null)} />}
            {open === "portfolio" && <PortfolioPanel onNavigate={() => setOpen(null)} />}
          </div>
        </div>
      )}
    </header>
  );
};

const NavLinkItem = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link
    to={to}
    className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md"
  >
    {children}
  </Link>
);

const NavTrigger = ({
  label,
  active,
  onHover,
}: {
  label: string;
  active: boolean;
  onHover: () => void;
}) => (
  <button
    onMouseEnter={onHover}
    onFocus={onHover}
    className={cn(
      "px-3 py-2 text-sm font-medium inline-flex items-center gap-1 rounded-md transition-colors",
      active ? "text-primary" : "text-foreground/80 hover:text-primary"
    )}
  >
    {label}
    <ChevronDown
      className={cn("w-3.5 h-3.5 transition-transform", active && "rotate-180")}
    />
  </button>
);

const MobileMenu = ({ onNavigate }: { onNavigate: () => void }) => (
  <div className="p-5 space-y-4">
    <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5 pb-3 border-b border-border">
      <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary/50">
        <img src={profileImage} alt="Ali İlhan" className="w-full h-full object-cover" />
      </div>
      <div>
        <div className="text-sm font-bold">Ali İlhan</div>
        <div className="text-[10px] text-primary uppercase tracking-wider">n8n Expert</div>
      </div>
    </Link>

    <Link
      to="/"
      onClick={onNavigate}
      className="block px-3 py-2 text-base font-medium hover:bg-primary/10 hover:text-primary rounded-md"
    >
      Anasayfa
    </Link>
    <Link
      to="/n8n-danismanligi"
      onClick={onNavigate}
      className="block px-3 py-2 text-base font-medium hover:bg-primary/10 hover:text-primary rounded-md"
    >
      n8n Danışmanlığı
    </Link>

    <Accordion type="multiple" className="space-y-1">
      <AccordionItem value="automations" className="border-0">
        <AccordionTrigger className="px-3 py-2 text-base font-medium hover:bg-primary/10 hover:text-primary rounded-md hover:no-underline">
          Otomasyonlar
        </AccordionTrigger>
        <AccordionContent className="pb-0">
          <div className="space-y-4 pt-2 pl-3">
            {AUTOMATION_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1.5">
                  {cat.label}
                </div>
                <ul className="space-y-0.5">
                  {cat.items.map((it) =>
                    it.href ? (
                      <li key={it.title}>
                        <Link
                          to={it.href}
                          onClick={onNavigate}
                          className="block px-2 py-1.5 -mx-2 rounded-md text-sm hover:bg-primary/10 hover:text-primary"
                        >
                          {it.title}
                        </Link>
                      </li>
                    ) : (
                      <li
                        key={it.title}
                        className="px-2 py-1.5 -mx-2 text-sm text-muted-foreground/70 flex items-center gap-1.5"
                      >
                        <Lock className="w-3 h-3" />
                        {it.title}
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="portfolio" className="border-0">
        <AccordionTrigger className="px-3 py-2 text-base font-medium hover:bg-primary/10 hover:text-primary rounded-md hover:no-underline">
          Portföy
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-1 pt-2 pl-3">
            <Link to="/portfolio" onClick={onNavigate} className="block px-2 py-1.5 -mx-2 rounded-md text-sm hover:bg-primary/10 hover:text-primary">
              Tüm Portföy
            </Link>
            <Link to="/#references" onClick={onNavigate} className="block px-2 py-1.5 -mx-2 rounded-md text-sm hover:bg-primary/10 hover:text-primary">
              Referanslar
            </Link>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>

    <Link
      to="/blog"
      onClick={onNavigate}
      className="block px-3 py-2 text-base font-medium hover:bg-primary/10 hover:text-primary rounded-md"
    >
      Blog
    </Link>
    <Link
      to="/#about"
      onClick={onNavigate}
      className="block px-3 py-2 text-base font-medium hover:bg-primary/10 hover:text-primary rounded-md"
    >
      Hakkımda
    </Link>

    <Button
      className="w-full gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow mt-2"
      asChild
    >
      <a
        href="https://calendly.com/aliilhann/new-meeting"
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        <Phone className="w-4 h-4" />
        İletişime Geç
      </a>
    </Button>
  </div>
);

export default MegaMenu;