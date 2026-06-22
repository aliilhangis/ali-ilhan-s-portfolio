import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AUTOMATION_CATEGORIES, INTENTS, type IntentId } from "@/data/automations-catalog";
import { Search, Lock, ArrowRight, Phone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { onNavigate?: () => void };

const AutomationsPanel = ({ onNavigate }: Props) => {
  const [activeCat, setActiveCat] = useState<string>("all");
  const [activeIntent, setActiveIntent] = useState<IntentId | null>(null);
  const [query, setQuery] = useState("");

  const cats =
    activeCat === "all"
      ? AUTOMATION_CATEGORIES
      : AUTOMATION_CATEGORIES.filter((c) => c.id === activeCat);

  const filterItems = (items: typeof AUTOMATION_CATEGORIES[number]["items"]) =>
    items.filter((it) => {
      const matchIntent = !activeIntent || it.intents.includes(activeIntent);
      const matchQuery =
        !query ||
        it.title.toLowerCase().includes(query.toLowerCase()) ||
        it.description.toLowerCase().includes(query.toLowerCase());
      return matchIntent && matchQuery;
    });

  return (
    <div className="w-[min(96vw,1180px)] p-6 bg-card/95 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.4)]">
      {/* Top bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 pb-5 border-b border-primary/10">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-1.5">
          <CatTab active={activeCat === "all"} onClick={() => setActiveCat("all")}>
            Tümü
          </CatTab>
          {AUTOMATION_CATEGORIES.map((c) => (
            <CatTab key={c.id} active={activeCat === c.id} onClick={() => setActiveCat(c.id)}>
              {c.label}
            </CatTab>
          ))}
        </div>

        <div className="flex-1" />

        {/* Intent chips */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted-foreground whitespace-nowrap">Aradığım:</span>
          {INTENTS.map((i) => (
            <button
              key={i.id}
              onClick={() => setActiveIntent(activeIntent === i.id ? null : i.id)}
              className={cn(
                "text-xs px-2.5 py-1 rounded-full border transition-all",
                activeIntent === i.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {i.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-56">
          <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Otomasyon ara..."
            className="h-9 pl-8 text-sm bg-background/60"
          />
        </div>
      </div>

      {/* Grid */}
      <div
        className={cn(
          "grid gap-x-6 gap-y-5 pt-5",
          activeCat === "all"
            ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {cats.map((cat) => {
          const Icon = cat.icon;
          const items = filterItems(cat.items);
          if (items.length === 0) return null;
          return (
            <div key={cat.id} className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-primary/10">
                <div className="w-7 h-7 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    {cat.label}
                  </div>
                  <div className="text-[10px] text-muted-foreground">{cat.tagline}</div>
                </div>
              </div>

              <ul className="space-y-1">
                {items.map((it) =>
                  it.href ? (
                    <li key={it.title}>
                      <Link
                        to={it.href}
                        onClick={onNavigate}
                        className="group block px-2 py-1.5 -mx-2 rounded-md hover:bg-primary/10 transition-colors"
                      >
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {it.title}
                          </span>
                          {it.badge === "POPULAR" && (
                            <Badge className="h-4 px-1.5 text-[9px] bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
                              POPULAR
                            </Badge>
                          )}
                          {it.badge === "NEW" && (
                            <Badge className="h-4 px-1.5 text-[9px] bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/20">
                              NEW
                            </Badge>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                          {it.description}
                        </p>
                      </Link>
                    </li>
                  ) : (
                    <li key={it.title}>
                      <div className="px-2 py-1.5 -mx-2 rounded-md opacity-50 cursor-not-allowed">
                        <div className="flex items-center gap-1.5">
                          <Lock className="w-3 h-3 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{it.title}</span>
                          <Badge variant="outline" className="h-4 px-1.5 text-[9px] border-muted-foreground/30 text-muted-foreground">
                            Yakında
                          </Badge>
                        </div>
                        <p className="text-[11px] text-muted-foreground/70 mt-0.5 leading-snug">
                          {it.description}
                        </p>
                      </div>
                    </li>
                  )
                )}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Footer strip */}
      <div className="mt-6 pt-4 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <Link
          to="/#automations"
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          Tüm canlı demoları gör
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Button
          size="sm"
          className="gap-2 bg-gradient-accent text-accent-foreground hover:shadow-glow"
          asChild
        >
          <a
            href="https://calendly.com/aliilhann/new-meeting"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
          >
            <Phone className="w-3.5 h-3.5" />
            Özel otomasyon mu lazım? Konuşalım
          </a>
        </Button>
      </div>
    </div>
  );
};

const CatTab = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "text-sm px-3 py-1.5 rounded-full font-medium transition-all",
      active
        ? "bg-primary text-primary-foreground shadow-md"
        : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
    )}
  >
    {children}
  </button>
);

export default AutomationsPanel;