import { Link } from "react-router-dom";
import { ArrowRight, Layers, Workflow, Plug, Sparkles, Users } from "lucide-react";

type Props = { onNavigate?: () => void };

const categories = [
  { icon: Sparkles, label: "AI Çözümleri", href: "/portfolio?cat=ai" },
  { icon: Workflow, label: "Otomasyon", href: "/portfolio?cat=automation" },
  { icon: Plug, label: "Entegrasyon", href: "/portfolio?cat=integration" },
  { icon: Layers, label: "Tümünü Gör", href: "/portfolio" },
];

const featured = [
  { title: "AI Chatbot", sub: "Claude + n8n", href: "/automations/ai-chatbot" },
  { title: "Lead Enrichment", sub: "Firecrawl + Claude", href: "/automations/lead-enrichment" },
  { title: "Social Scraper", sub: "Multi-platform", href: "/automations/social-media-scraper" },
];

const PortfolioPanel = ({ onNavigate }: Props) => {
  return (
    <div className="w-[min(92vw,820px)] p-6 bg-card/95 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.4)]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Categories */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-primary pb-2 border-b border-primary/10">
            Kategoriler
          </div>
          <ul className="space-y-1">
            {categories.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.label}>
                  <Link
                    to={c.href}
                    onClick={onNavigate}
                    className="flex items-center gap-2 px-2 py-1.5 -mx-2 rounded-md text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Icon className="w-4 h-4 text-primary/70" />
                    {c.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Featured */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-primary pb-2 border-b border-primary/10">
            Öne Çıkan İşler
          </div>
          <ul className="space-y-1">
            {featured.map((f) => (
              <li key={f.title}>
                <Link
                  to={f.href}
                  onClick={onNavigate}
                  className="group block px-2 py-1.5 -mx-2 rounded-md hover:bg-primary/10 transition-colors"
                >
                  <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {f.title}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{f.sub}</div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Clients */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-primary pb-2 border-b border-primary/10">
            Müşteriler
          </div>
          <ul className="space-y-1">
            <li>
              <Link
                to="/#references"
                onClick={onNavigate}
                className="flex items-center gap-2 px-2 py-1.5 -mx-2 rounded-md text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Users className="w-4 h-4 text-primary/70" />
                Referanslar
              </Link>
            </li>
            <li>
              <Link
                to="/portfolio"
                onClick={onNavigate}
                className="flex items-center gap-2 px-2 py-1.5 -mx-2 rounded-md text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <ArrowRight className="w-4 h-4 text-primary/70" />
                Vaka Çalışmaları
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPanel;