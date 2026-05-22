import { useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Play,
  Loader2,
  Mail,
  Sparkles,
  MousePointerClick,
  Move3d,
  ZoomIn,
  ArrowDownToLine,
  FileText,
  ShieldCheck,
  Globe2,
  Search,
  GitMerge,
  Brain,
  Code2,
  Building2,
  MapPin,
  Users,
  DollarSign,
  Briefcase,
  Star,
  CheckCircle2,
  Calendar,
  Linkedin,
  TrendingUp,
  Target,
  Layers,
  Puzzle,
  Award,
} from "lucide-react";

type NodeId =
  | "form"
  | "validate"
  | "scrape"
  | "search"
  | "merge"
  | "claude"
  | "parse";

interface NodeDef {
  id: NodeId;
  label: string;
  type: string;
  color: string;
  position: [number, number, number];
  Icon: typeof FileText;
  size?: "normal" | "big";
  badge?: string;
}

const C_FORM = "#16a34a";
const C_VAL = "#ca8a04";
const C_FC = "#ea580c";
const C_MERGE = "#7c3aed";
const C_CLAUDE = "#b45309";
const C_PARSE = "#2563eb";

const NODES: NodeDef[] = [
  { id: "form", label: "Company URL Form", type: "FORM TRIGGER", color: C_FORM, position: [-11, 0, 0], Icon: FileText },
  { id: "validate", label: "Validate & Normalize", type: "CODE", color: C_VAL, position: [-7, 0, 0], Icon: ShieldCheck },
  { id: "scrape", label: "Firecrawl Scrape", type: "HTTP REQUEST", color: C_FC, position: [-2.5, 2.6, 0], Icon: Globe2, badge: "Web Scraping" },
  { id: "search", label: "Firecrawl Search", type: "HTTP REQUEST", color: C_FC, position: [-2.5, -2.6, 0], Icon: Search, badge: "Web Search" },
  { id: "merge", label: "Merge Scrape & Search", type: "CODE", color: C_MERGE, position: [2.5, 0, 0], Icon: GitMerge, size: "big" },
  { id: "claude", label: "Claude — Extract Signals", type: "AI / HTTP", color: C_CLAUDE, position: [7.5, 0, 0], Icon: Brain, size: "big", badge: "19 sinyal" },
  { id: "parse", label: "Parse Claude Response", type: "CODE", color: C_PARSE, position: [12, 0, 0], Icon: Code2 },
];

const NODE_INFO: Record<NodeId, { title: string; description: string; detail: string; color: string }> = {
  form: {
    title: "Company URL Form — Giriş Noktası",
    description:
      "n8n'in form trigger'ı ile oluşturulmuş basit bir arayüz. Kullanıcı domain'i girer, workflow otomatik tetiklenir.",
    detail: "Tip: Form Trigger | Alan: Company URL (zorunlu)",
    color: C_FORM,
  },
  validate: {
    title: "Validate and normalize URL — Doğrulama",
    description:
      "Girilen URL'yi temizler: https:// önekini kaldırır, path'i siler, geçerli domain formatı olup olmadığını regex ile kontrol eder. Geçersizse workflow durur.",
    detail: "Regex validation | Çıktı: { domain, url }",
    color: C_VAL,
  },
  scrape: {
    title: "Firecrawl Scrape — Site İçeriği",
    description:
      "Firecrawl API ile şirketin web sitesini Markdown formatında çeker. JavaScript render eden siteler dahil tüm içeriği tarar.",
    detail: "API: api.firecrawl.dev/v1/scrape | Format: markdown | Timeout: 30sn",
    color: C_FC,
  },
  search: {
    title: "Firecrawl Search — Web Arama",
    description:
      "Domain adıyla web araması yapar. Haber, review, LinkedIn, Crunchbase gibi dış kaynaklardan ek bağlam toplar.",
    detail: "API: api.firecrawl.dev/v1/search | Limit: 10 sonuç",
    color: C_FC,
  },
  merge: {
    title: "Merge Scrape and Search — Veri Birleştirme",
    description:
      "İki paralel koldan gelen veriyi tek bir objeye birleştirir. Claude'a gönderilecek zengin bağlamı hazırlar.",
    detail: "Birleştirilen: scrapeContent + searchContent | Tip: Code Node",
    color: C_MERGE,
  },
  claude: {
    title: "Claude — Extract Business Signals — AI Analiz",
    description:
      "Sistem prompt'u B2B lead enrichment uzmanı olarak tanımlanmış Claude Sonnet'e web içeriği ve arama sonuçları gönderilir. 19 farklı iş sinyalini JSON formatında çıkarması istenir.",
    detail:
      "Model: claude-sonnet-4-5 | Max tokens: 2048 | Alanlar: domain, company_name, industry, description, pricing_model, has_free_trial, employee_signal, funding_stage, funding_amount, tech_stack, integrations, target_customer, trust_signals, hiring, open_roles_count, headquarters, founded_year, g2_rating, linkedin_url",
    color: C_CLAUDE,
  },
  parse: {
    title: "Parse Claude Response — JSON Parse",
    description:
      "Claude'un yanıtından ham metni alır, Markdown fence varsa temizler, JSON.parse eder. Hata varsa success: false ile güvenli döner.",
    detail: "Input: response.content[0].text | Output: { success, enriched_at, data }",
    color: C_PARSE,
  },
};

function N8nNode({
  node,
  selected,
  pulsing,
  longGlow,
  onSelect,
}: {
  node: NodeDef;
  selected: boolean;
  pulsing: boolean;
  longGlow: boolean;
  onSelect: (id: NodeId) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  const { Icon } = node;

  useFrame((s) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        node.position[1] + Math.sin(s.clock.elapsedTime * 1.1 + seed) * 0.06;
    }
  });

  const glow = hovered || selected || pulsing || longGlow;
  const w = node.size === "big" ? 190 : 168;
  const h = node.size === "big" ? 76 : 64;

  return (
    <group ref={groupRef} position={node.position}>
      <Html transform distanceFactor={6} center zIndexRange={[10, 0]} style={{ pointerEvents: "auto" }}>
        <div
          onClick={(e) => {
            e.stopPropagation();
            onSelect(node.id);
          }}
          onPointerEnter={() => {
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerLeave={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
          style={{
            transition: "filter 200ms ease, box-shadow 200ms ease",
            filter: glow ? "brightness(1.15)" : "brightness(1)",
            boxShadow: longGlow
              ? `0 0 40px ${node.color}, 0 0 80px ${node.color}99`
              : glow
              ? `0 0 24px ${node.color}, 0 0 60px ${node.color}66`
              : `0 4px 14px rgba(0,0,0,0.5)`,
            borderRadius: 10,
          }}
        >
          <div
            style={{
              position: "relative",
              width: w,
              height: h,
              background: "#1a1a2e",
              border: `1px solid ${glow ? node.color : "#2a2a44"}`,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              overflow: "visible",
              fontFamily:
                "ui-sans-serif, system-ui, -apple-system, 'Inter', sans-serif",
              cursor: "pointer",
              animation: pulsing ? "n8nPulse 0.9s ease-in-out infinite" : undefined,
            }}
          >
            <div style={{ width: 6, height: "100%", background: node.color, flexShrink: 0, borderRadius: "10px 0 0 10px" }} />
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: `${node.color}22`,
                border: `1px solid ${node.color}55`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginLeft: 10,
                flexShrink: 0,
              }}
            >
              <Icon size={16} color={node.color} />
            </div>
            <div style={{ marginLeft: 10, marginRight: 10, minWidth: 0, flex: 1 }}>
              <div
                style={{
                  color: "#ffffff",
                  fontSize: 13,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {node.label}
              </div>
              <div
                style={{
                  color: "#8b8ba8",
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  marginTop: 2,
                }}
              >
                {node.type}
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: -6,
                top: "50%",
                transform: "translateY(-50%)",
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#1a1a2e",
                border: `2px solid ${node.color}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -6,
                top: "50%",
                transform: "translateY(-50%)",
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: node.color,
                border: `2px solid ${node.color}`,
                boxShadow: `0 0 8px ${node.color}`,
              }}
            />
            {node.badge && (
              <div
                style={{
                  position: "absolute",
                  top: -11,
                  right: 8,
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "2px 7px",
                  borderRadius: 4,
                  background: "#0a0a18",
                  color: node.color,
                  border: `1px solid ${node.color}`,
                  letterSpacing: "0.05em",
                  whiteSpace: "nowrap",
                }}
              >
                {node.badge}
              </div>
            )}
            {hovered && (
              <div
                style={{
                  position: "absolute",
                  top: -28,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(15,15,30,0.95)",
                  color: "#fff",
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: `1px solid ${node.color}`,
                  whiteSpace: "nowrap",
                  pointerEvents: "none",
                }}
              >
                Detay için tıkla ↓
              </div>
            )}
          </div>
        </div>
      </Html>
    </group>
  );
}

function Connector({
  from,
  to,
  color = "#b8b8d0",
  flowing,
  thickness = 2.2,
}: {
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  flowing: boolean;
  thickness?: number;
}) {
  const curve = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const dx = Math.max(0.6, Math.abs(end.x - start.x) * 0.55);
    const c1 = new THREE.Vector3(start.x + dx, start.y, start.z);
    const c2 = new THREE.Vector3(end.x - dx, end.y, end.z);
    return new THREE.CubicBezierCurve3(start, c1, c2, end);
  }, [from, to]);
  const points = useMemo(() => curve.getPoints(64), [curve]);
  const lineRef = useRef<any>(null);

  useFrame((_, delta) => {
    if (lineRef.current?.material && flowing) {
      lineRef.current.material.dashOffset =
        (lineRef.current.material.dashOffset ?? 0) - delta * 1.2;
    }
  });

  return (
    <group>
      <Line points={points} color={color} lineWidth={thickness} transparent opacity={0.85} />
      {flowing && (
        <Line
          ref={lineRef}
          points={points}
          color="#ffffff"
          lineWidth={thickness + 0.6}
          dashed
          dashScale={6}
          dashSize={0.25}
          gapSize={0.15}
          transparent
          opacity={0.95}
        />
      )}
    </group>
  );
}

function Scene({
  selected,
  pulsingIds,
  longGlowId,
  flowingEdges,
  onSelect,
}: {
  selected: NodeId | null;
  pulsingIds: Set<NodeId>;
  longGlowId: NodeId | null;
  flowingEdges: Set<string>;
  onSelect: (id: NodeId) => void;
}) {
  const get = (id: NodeId) => NODES.find((n) => n.id === id)!;
  const form = get("form");
  const validate = get("validate");
  const scrape = get("scrape");
  const search = get("search");
  const merge = get("merge");
  const claude = get("claude");
  const parse = get("parse");

  const f = (k: string) => flowingEdges.has(k);

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.7} color="#ffaa55" />
      <pointLight position={[-10, -5, 5]} intensity={0.5} color="#7c3aed" />

      {NODES.map((n) => (
        <N8nNode
          key={n.id}
          node={n}
          selected={selected === n.id}
          pulsing={pulsingIds.has(n.id)}
          longGlow={longGlowId === n.id}
          onSelect={onSelect}
        />
      ))}

      {/* form -> validate */}
      <Connector
        from={[form.position[0] + 0.95, 0, 0]}
        to={[validate.position[0] - 0.95, 0, 0]}
        flowing={f("f-v")}
      />

      {/* fork: validate -> scrape (up) & search (down) */}
      <Connector
        from={[validate.position[0] + 0.95, validate.position[1], 0]}
        to={[scrape.position[0] - 0.95, scrape.position[1], 0]}
        color={C_FC}
        flowing={f("v-s")}
      />
      <Connector
        from={[validate.position[0] + 0.95, validate.position[1], 0]}
        to={[search.position[0] - 0.95, search.position[1], 0]}
        color={C_FC}
        flowing={f("v-sr")}
      />

      {/* merge: scrape & search -> merge */}
      <Connector
        from={[scrape.position[0] + 0.95, scrape.position[1], 0]}
        to={[merge.position[0] - 1.1, merge.position[1], 0]}
        color={C_MERGE}
        thickness={2.6}
        flowing={f("s-m")}
      />
      <Connector
        from={[search.position[0] + 0.95, search.position[1], 0]}
        to={[merge.position[0] - 1.1, merge.position[1], 0]}
        color={C_MERGE}
        thickness={2.6}
        flowing={f("sr-m")}
      />

      {/* merge -> claude */}
      <Connector
        from={[merge.position[0] + 1.1, 0, 0]}
        to={[claude.position[0] - 1.1, 0, 0]}
        color={C_CLAUDE}
        thickness={2.6}
        flowing={f("m-c")}
      />

      {/* claude -> parse */}
      <Connector
        from={[claude.position[0] + 1.1, 0, 0]}
        to={[parse.position[0] - 0.95, 0, 0]}
        color={C_PARSE}
        flowing={f("c-p")}
      />

      <OrbitControls enablePan={false} minDistance={12} maxDistance={32} />
    </>
  );
}

const now = () => new Date().toLocaleString("tr-TR");

const buildResult = (domain: string) => ({
  success: true,
  enriched_at: now(),
  data: {
    domain: domain || "ornek.com",
    company_name: "Örnek Teknoloji A.Ş.",
    industry: "B2B SaaS / HR Tech",
    description:
      "KOBİ'lere yönelik bulut tabanlı İK yönetim platformu.",
    pricing_model: "Subscription",
    has_free_trial: true,
    employee_signal: "51-200",
    funding_stage: "Seed",
    funding_amount: "$1.2M",
    tech_stack: ["React", "Node.js", "AWS", "PostgreSQL"],
    integrations: ["Slack", "Google Workspace", "Zoom"],
    target_customer: "50-500 çalışanlı Türk KOBİ'leri",
    trust_signals: ["G2 rozetli", "ISO 27001", "250+ müşteri"],
    hiring: true,
    open_roles_count: 4,
    headquarters: "İstanbul, Türkiye",
    founded_year: 2021,
    g2_rating: 4.6,
    linkedin_url: "https://linkedin.com/company/ornek-teknoloji",
  },
});

function StatCard({
  Icon,
  label,
  value,
  accent,
}: {
  Icon: typeof Building2;
  label: string;
  value: React.ReactNode;
  accent?: string;
}) {
  return (
    <Card className="p-4 bg-card/60 border-primary/15">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
        <Icon className="w-3.5 h-3.5" style={{ color: accent || "hsl(var(--primary))" }} />
        {label}
      </div>
      <div className="text-base font-bold text-foreground">{value}</div>
    </Card>
  );
}

function ChipList({ items, color }: { items: string[]; color: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span
          key={t}
          className="text-xs font-semibold px-2.5 py-1 rounded-md border"
          style={{ background: `${color}18`, borderColor: `${color}55`, color }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

const AutomationLeadEnrichment = () => {
  const [selected, setSelected] = useState<NodeId | null>("claude");
  const [pulsingIds, setPulsingIds] = useState<Set<NodeId>>(new Set());
  const [longGlowId, setLongGlowId] = useState<NodeId | null>(null);
  const [flowingEdges, setFlowingEdges] = useState<Set<string>>(new Set());
  const [domain, setDomain] = useState("");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof buildResult> | null>(null);

  const setPulse = (ids: NodeId[]) => setPulsingIds(new Set(ids));
  const setEdges = (e: string[]) => setFlowingEdges(new Set(e));

  const runDemo = async () => {
    if (running) return;
    setRunning(true);
    setResult(null);

    // Step 1: form
    setPulse(["form"]);
    setSelected("form");
    setEdges(["f-v"]);
    await new Promise((r) => setTimeout(r, 450));

    // Step 2: validate
    setPulse(["validate"]);
    setSelected("validate");
    setEdges(["f-v", "v-s", "v-sr"]);
    await new Promise((r) => setTimeout(r, 500));

    // Step 3: parallel scrape + search
    setPulse(["scrape", "search"]);
    setSelected("scrape");
    setEdges(["v-s", "v-sr"]);
    await new Promise((r) => setTimeout(r, 900));

    // Step 4: merge animation (both arms flow into merge)
    setPulse(["merge"]);
    setSelected("merge");
    setEdges(["s-m", "sr-m"]);
    await new Promise((r) => setTimeout(r, 700));

    // Step 5: Claude long glow
    setPulse([]);
    setLongGlowId("claude");
    setSelected("claude");
    setEdges(["m-c"]);
    await new Promise((r) => setTimeout(r, 1100));
    setLongGlowId(null);

    // Step 6: parse
    setPulse(["parse"]);
    setSelected("parse");
    setEdges(["c-p"]);
    await new Promise((r) => setTimeout(r, 500));

    setPulse([]);
    setEdges([]);
    setResult(buildResult(domain));
    setRunning(false);
  };

  const info = selected ? NODE_INFO[selected] : null;

  return (
    <>
      <Helmet>
        <title>Lead Enrichment — Firecrawl + Claude 3D Workflow | Ali İlhan</title>
        <meta
          name="description"
          content="Şirket domain'inden Firecrawl ile içerik çek, Claude Sonnet ile 19 B2B iş sinyalini otomatik çıkar. n8n fork + merge 3D interaktif workflow demosu."
        />
        <link rel="canonical" href="https://www.aliilhan.com.tr/automations/lead-enrichment" />
      </Helmet>

      <style>{`
        @keyframes n8nPulse {
          0%, 100% { box-shadow: 0 0 0 0 currentColor; }
          50% { box-shadow: 0 0 0 6px transparent; }
        }
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .panel-slide-up { animation: slideUpFade 350ms cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>

      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
          <div className="container mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
            <Link to="/#automations">
              <Button variant="ghost" className="gap-2 hover:bg-primary/10 hover:text-primary">
                <ArrowLeft className="w-4 h-4" />
                Tüm Otomasyonlar
              </Button>
            </Link>
            <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Otomasyon Showcase
            </span>
          </div>
        </header>

        <section className="px-4 pt-12 pb-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center gap-2 text-primary text-sm font-semibold mb-3">
              <Sparkles className="w-4 h-4" />
              Interactive 3D Demo
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Lead Enrichment — Firecrawl + Claude
            </h1>
            <div className="flex flex-wrap gap-2 mb-5">
              {["n8n", "Firecrawl", "Claude Sonnet", "B2B Intelligence"].map((t) => (
                <Badge key={t} variant="outline" className="border-primary/40 text-primary">
                  {t}
                </Badge>
              ))}
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Bir şirket domain'i gir. Firecrawl siteyi tarar, Claude 19 farklı iş sinyalini çıkarır — sektör, fiyatlandırma, çalışan sayısı, tech stack, LinkedIn ve daha fazlası.
            </p>
          </div>
        </section>

        <section className="px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/15 border border-primary/40 text-primary text-xs font-semibold">
                <MousePointerClick className="w-3.5 h-3.5" />
                Node'lara tıkla → detay gör
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/70 border border-border text-foreground/80 text-xs font-semibold backdrop-blur">
                <Move3d className="w-3.5 h-3.5" />
                Sürükle → döndür
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/70 border border-border text-foreground/80 text-xs font-semibold backdrop-blur">
                <ZoomIn className="w-3.5 h-3.5" />
                Scroll → zoom
              </div>
            </div>
          </div>
        </section>

        <section className="px-4">
          <div className="container mx-auto max-w-6xl">
            <div
              className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-[0_0_60px_hsl(var(--primary)/0.15)]"
              style={{
                height: 500,
                background:
                  "radial-gradient(ellipse at center, #14142a 0%, #080810 70%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(124,58,237,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.08) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <Canvas camera={{ position: [0, 0, 22], fov: 50 }}>
                <Suspense fallback={null}>
                  <Scene
                    selected={selected}
                    pulsingIds={pulsingIds}
                    longGlowId={longGlowId}
                    flowingEdges={flowingEdges}
                    onSelect={setSelected}
                  />
                </Suspense>
              </Canvas>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 text-[11px] text-white/70 font-medium backdrop-blur pointer-events-none">
                <ArrowDownToLine className="w-3 h-3" />
                Bir node seç, detayı aşağıda görünsün
              </div>

              <div className="absolute top-3 left-3 flex flex-col gap-1.5 bg-black/50 border border-white/10 rounded-lg px-3 py-2 backdrop-blur text-[11px] font-semibold">
                <div className="flex items-center gap-2 text-white/80">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: C_FC }} /> Firecrawl (paralel)
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: C_MERGE }} /> Merge
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: C_CLAUDE }} /> Claude
                </div>
              </div>
            </div>

            {info && (
              <Card
                key={selected}
                className="panel-slide-up mt-4 p-6 bg-card/70 backdrop-blur border-primary/30"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border"
                    style={{ background: `${info.color}22`, borderColor: `${info.color}55` }}
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ background: info.color, boxShadow: `0 0 12px ${info.color}` }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                      <h3 className="text-xl font-bold text-foreground">{info.title}</h3>
                      <span className="text-xs text-muted-foreground italic">← Başka bir node seç</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-3">{info.description}</p>
                    <div
                      className="text-xs font-mono rounded px-3 py-2 inline-block border break-all"
                      style={{ background: `${info.color}15`, borderColor: `${info.color}40`, color: info.color }}
                    >
                      {info.detail}
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </section>

        <section className="px-4 py-12">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
              <Play className="w-6 h-6 text-primary" />
              Dene — Şirket Zenginleştir
            </h2>
            <p className="text-muted-foreground mb-6">
              Bir domain yaz; Firecrawl paralel taransın, Claude 19 sinyali çıkarsın.
            </p>

            <Card className="p-6 bg-card/60 border-primary/20">
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="ornek.com"
                  className="bg-background/50 border-primary/20 focus-visible:ring-primary"
                  onKeyDown={(e) => e.key === "Enter" && runDemo()}
                />
                <Button
                  onClick={runDemo}
                  disabled={running}
                  className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 min-w-[160px]"
                >
                  {running ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analiz ediliyor...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Zenginleştir
                    </>
                  )}
                </Button>
              </div>

              {running && (
                <div className="mt-4 text-sm text-primary font-mono animate-pulse">
                  → Form → Validate → Firecrawl (∥) → Merge → Claude → Parse
                </div>
              )}

              {result && (
                <div className="mt-6 panel-slide-up space-y-5">
                  <div className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                    enriched_at: {result.enriched_at}
                  </div>

                  {/* Hero card */}
                  <Card
                    className="p-6 bg-gradient-to-br from-primary/10 via-card to-accent/10 border-primary/30"
                  >
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-foreground">
                            {result.data.company_name}
                          </h3>
                          <div className="text-xs font-mono text-muted-foreground">{result.data.domain}</div>
                        </div>
                      </div>
                      <Badge className="bg-primary/20 text-primary border-primary/40 hover:bg-primary/20">
                        {result.data.industry}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{result.data.description}</p>
                  </Card>

                  {/* Stats grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <StatCard
                      Icon={DollarSign}
                      label="Pricing"
                      value={
                        <span className="flex items-center gap-2">
                          {result.data.pricing_model}
                          {result.data.has_free_trial && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-500/15 text-green-400 border border-green-500/30">
                              FREE TRIAL
                            </span>
                          )}
                        </span>
                      }
                      accent="#22c55e"
                    />
                    <StatCard Icon={Users} label="Employees" value={result.data.employee_signal} accent="#3b82f6" />
                    <StatCard
                      Icon={TrendingUp}
                      label="Funding"
                      value={`${result.data.funding_stage} · ${result.data.funding_amount}`}
                      accent="#a855f7"
                    />
                    <StatCard
                      Icon={Star}
                      label="G2 Rating"
                      value={
                        <span className="flex items-center gap-1.5">
                          {result.data.g2_rating}
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        </span>
                      }
                      accent="#eab308"
                    />
                  </div>

                  {/* Tech & integrations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Card className="p-4 bg-card/60 border-primary/15">
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                        <Layers className="w-3.5 h-3.5 text-primary" />
                        Tech Stack
                      </div>
                      <ChipList items={result.data.tech_stack} color="#ea580c" />
                    </Card>
                    <Card className="p-4 bg-card/60 border-primary/15">
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                        <Puzzle className="w-3.5 h-3.5 text-primary" />
                        Integrations
                      </div>
                      <ChipList items={result.data.integrations} color="#2563eb" />
                    </Card>
                  </div>

                  {/* Target customer */}
                  <Card className="p-4 bg-card/60 border-primary/15">
                    <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      <Target className="w-3.5 h-3.5 text-primary" />
                      Target Customer
                    </div>
                    <div className="text-base text-foreground font-medium">{result.data.target_customer}</div>
                  </Card>

                  {/* Trust signals */}
                  <Card className="p-4 bg-card/60 border-primary/15">
                    <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                      <Award className="w-3.5 h-3.5 text-primary" />
                      Trust Signals
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {result.data.trust_signals.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-green-500/10 border border-green-500/30 text-green-400"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </Card>

                  {/* Footer info */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <StatCard
                      Icon={Briefcase}
                      label="Hiring"
                      value={
                        result.data.hiring
                          ? `${result.data.open_roles_count} açık rol`
                          : "Aktif değil"
                      }
                      accent={result.data.hiring ? "#22c55e" : "#6b7280"}
                    />
                    <StatCard Icon={MapPin} label="HQ" value={result.data.headquarters} accent="#ef4444" />
                    <StatCard Icon={Calendar} label="Founded" value={result.data.founded_year} accent="#f97316" />
                    <Card className="p-4 bg-card/60 border-primary/15 flex flex-col">
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                        <Linkedin className="w-3.5 h-3.5" style={{ color: "#0a66c2" }} />
                        LinkedIn
                      </div>
                      <a
                        href={result.data.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-primary hover:underline break-all"
                      >
                        {result.data.linkedin_url.replace("https://", "")}
                      </a>
                    </Card>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </section>

        <section className="px-4 pb-20">
          <div className="container mx-auto max-w-4xl">
            <Card className="p-10 text-center bg-gradient-to-br from-primary/15 via-card to-accent/10 border-primary/30">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Rakiplerinizi veya potansiyel müşterilerinizi bu şekilde otomatik zenginleştirmemi ister misiniz?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Firecrawl + Claude tabanlı lead enrichment workflow'unu CRM'inize veya sales pipeline'ınıza özel olarak kuruyorum.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 gap-2"
                asChild
              >
                <a href="mailto:aliilhanege@gmail.com?subject=Lead%20Enrichment%20Otomasyonu">
                  <Mail className="w-5 h-5" />
                  İletişime Geç
                </a>
              </Button>
            </Card>
          </div>
        </section>
      </div>
    </>
  );
};

export default AutomationLeadEnrichment;