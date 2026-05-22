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
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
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
  Clock,
  Code2,
  Globe,
  GitBranch,
  CheckCircle2,
  Plus,
  ListChecks,
} from "lucide-react";

type NodeId =
  | "schedule"
  | "set"
  | "check"
  | "if"
  | "success"
  | "true_end"
  | "ghost";

interface NodeDef {
  id: NodeId;
  label: string;
  type: string;
  color: string;
  position: [number, number, number];
  Icon: typeof Clock;
  size?: "normal" | "big" | "small";
  ghost?: boolean;
}

const C_SCHEDULE = "#ea580c";
const C_SET = "#ca8a04";
const C_HTTP = "#2563eb";
const C_IF = "#7c3aed";
const C_SUCCESS = "#ca8a04";
const C_TRUE = "#22c55e";
const C_FALSE = "#ef4444";
const C_GHOST = "#6b7280";

const NODES: NodeDef[] = [
  { id: "schedule", label: "Schedule Trigger", type: "SCHEDULE", color: C_SCHEDULE, position: [-10, 0, 0], Icon: Clock },
  { id: "set", label: "Set Website List", type: "CODE", color: C_SET, position: [-6, 0, 0], Icon: ListChecks },
  { id: "check", label: "Check Website", type: "HTTP REQUEST", color: C_HTTP, position: [-2, 0, 0], Icon: Globe },
  { id: "if", label: "Status OK?", type: "IF / CONDITION", color: C_IF, position: [2.2, 0, 0], Icon: GitBranch, size: "big" },
  { id: "true_end", label: "Site DOWN değil", type: "NO-OP", color: C_TRUE, position: [7, 2.4, 0], Icon: CheckCircle2, size: "small" },
  { id: "success", label: "Success", type: "SET", color: C_SUCCESS, position: [6.5, -2.6, 0], Icon: CheckCircle2 },
  { id: "ghost", label: "Slack / Email / WhatsApp", type: "GENİŞLETİLEBİLİR", color: C_GHOST, position: [10.5, -2.6, 0], Icon: Plus, ghost: true },
];

const NODE_INFO: Record<NodeId, { title: string; description: string; detail: string; color: string }> = {
  schedule: {
    title: "Schedule Trigger — Zamanlayıcı",
    description:
      "Her 12 saatte bir otomatik tetiklenir. Cron job gibi çalışır — sunucu yokken bile n8n arka planda çalışmaya devam eder.",
    detail: "İnterval: 12 saat | Tip: Schedule Trigger",
    color: C_SCHEDULE,
  },
  set: {
    title: "Set Website List — URL Tanımlama",
    description:
      "Kontrol edilecek sitelerin listesi burada tanımlanır. Yeni site eklemek için sadece bu node'u düzenlemek yeterli.",
    detail: "Şu an izlenen: aliilhan.com.tr, app.aliilhan.com.tr | Tip: Code Node",
    color: C_SET,
  },
  check: {
    title: "Check Website — Site Kontrolü",
    description:
      "Railway'de çalışan özel bir API'ye POST isteği atar. API siteyi ziyaret eder, durum kodunu ve yanıt süresini döner.",
    detail: "Endpoint: websitechecker-production.up.railway.app/check | Timeout: 40sn",
    color: C_HTTP,
  },
  if: {
    title: "Status OK? — Karar Noktası",
    description:
      "Gelen status değeri 'up' değilse alarm kolunu tetikler. n8n'in IF node'u — workflow burada ikiye ayrılır.",
    detail: "Koşul: status != 'up' → FALSE kolu aktif",
    color: C_IF,
  },
  true_end: {
    title: "Site UP — İşlem Yok",
    description:
      "Status 'up' ise workflow burada sessizce sonlanır. Bildirim akışı tetiklenmez, çünkü her şey yolunda.",
    detail: "Tip: NO-OP | TRUE kolu",
    color: C_TRUE,
  },
  success: {
    title: "Bildirim Node'u — Genişletilebilir",
    description:
      "Şu an sadece 'Site UP ✅' değeri set ediliyor. Buraya Slack mesajı, e-posta, WhatsApp veya SMS bildirimi eklenebilir. Bu workflow'u projenize özel genişletebilirim.",
    detail: "Mevcut: SET node | Eklenebilir: Slack, Gmail, Twilio, Telegram",
    color: C_SUCCESS,
  },
  ghost: {
    title: "Bildirim Kanalı — Henüz Bağlı Değil",
    description:
      "Burası workflow'un genişleme noktası. İstediğin bildirim kanalını (Slack, e-posta, WhatsApp, SMS, Telegram, Discord) buraya bağlayabilirim.",
    detail: "Önerilen: Slack node | Twilio (SMS / WhatsApp) | Gmail | Telegram",
    color: C_GHOST,
  },
};

function N8nNode({
  node,
  selected,
  pulsing,
  decisionShake,
  onSelect,
}: {
  node: NodeDef;
  selected: boolean;
  pulsing: boolean;
  decisionShake: boolean;
  onSelect: (id: NodeId) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  const { Icon } = node;

  useFrame((s) => {
    if (groupRef.current) {
      const t = s.clock.elapsedTime;
      groupRef.current.position.y = node.position[1] + Math.sin(t * 1.1 + seed) * 0.06;
      if (decisionShake) {
        groupRef.current.position.x = node.position[0] + Math.sin(t * 40) * 0.05;
      } else {
        groupRef.current.position.x = node.position[0];
      }
    }
  });

  const glow = hovered || selected || pulsing || decisionShake;
  const w = node.size === "big" ? 188 : node.size === "small" ? 140 : 168;
  const h = node.size === "big" ? 76 : node.size === "small" ? 54 : 64;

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
            filter: glow ? "brightness(1.15)" : node.ghost ? "brightness(0.85)" : "brightness(1)",
            boxShadow: glow ? `0 0 24px ${node.color}, 0 0 60px ${node.color}66` : `0 4px 14px rgba(0,0,0,0.5)`,
            borderRadius: 10,
            opacity: node.ghost ? 0.72 : 1,
          }}
        >
          <div
            style={{
              position: "relative",
              width: w,
              height: h,
              background: "#1a1a2e",
              border: node.ghost
                ? `1.5px dashed ${node.color}`
                : `1px solid ${glow ? node.color : "#2a2a44"}`,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              overflow: "hidden",
              fontFamily:
                "ui-sans-serif, system-ui, -apple-system, 'Inter', sans-serif",
              cursor: "pointer",
              animation: pulsing ? "n8nPulse 0.9s ease-in-out infinite" : undefined,
            }}
          >
            <div style={{ width: 6, height: "100%", background: node.color, flexShrink: 0 }} />
            <div
              style={{
                width: node.size === "small" ? 26 : 32,
                height: node.size === "small" ? 26 : 32,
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
              <Icon size={node.size === "small" ? 14 : 16} color={node.color} />
            </div>
            <div style={{ marginLeft: 10, marginRight: 10, minWidth: 0, flex: 1 }}>
              <div
                style={{
                  color: "#ffffff",
                  fontSize: node.size === "small" ? 11 : 13,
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
                background: node.ghost ? "#1a1a2e" : node.color,
                border: `2px solid ${node.color}`,
                boxShadow: node.ghost ? undefined : `0 0 8px ${node.color}`,
              }}
            />
            {node.ghost && (
              <div
                style={{
                  position: "absolute",
                  top: -10,
                  right: 6,
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "2px 6px",
                  borderRadius: 4,
                  background: "#0a0a18",
                  color: C_GHOST,
                  border: `1px solid ${C_GHOST}`,
                  letterSpacing: "0.05em",
                }}
              >
                GENİŞLETİLEBİLİR
              </div>
            )}
            {hovered && !node.ghost && (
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
  variant = "solid",
  thickness = 2.2,
  opacity = 0.85,
}: {
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  flowing: boolean;
  variant?: "solid" | "dim";
  thickness?: number;
  opacity?: number;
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
      <Line
        points={points}
        color={color}
        lineWidth={thickness}
        transparent
        opacity={variant === "dim" ? 0.35 : opacity}
        dashed={variant === "dim"}
        dashScale={4}
        dashSize={0.18}
        gapSize={0.18}
      />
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
  pulsingId,
  flowing,
  decisionShakeId,
  falseBranchActive,
  onSelect,
}: {
  selected: NodeId | null;
  pulsingId: NodeId | null;
  flowing: boolean;
  decisionShakeId: NodeId | null;
  falseBranchActive: boolean;
  onSelect: (id: NodeId) => void;
}) {
  const get = (id: NodeId) => NODES.find((n) => n.id === id)!;
  const schedule = get("schedule");
  const set = get("set");
  const check = get("check");
  const ifn = get("if");
  const trueEnd = get("true_end");
  const success = get("success");
  const ghost = get("ghost");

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
          pulsing={pulsingId === n.id}
          decisionShake={decisionShakeId === n.id}
          onSelect={onSelect}
        />
      ))}

      {/* Linear: schedule -> set -> check -> if */}
      <Connector from={[schedule.position[0] + 0.95, 0, 0]} to={[set.position[0] - 0.95, 0, 0]} flowing={flowing} />
      <Connector from={[set.position[0] + 0.95, 0, 0]} to={[check.position[0] - 0.95, 0, 0]} flowing={flowing} />
      <Connector from={[check.position[0] + 0.95, 0, 0]} to={[ifn.position[0] - 1.1, 0, 0]} flowing={flowing} />

      {/* TRUE branch (up) - dim/thin/green */}
      <Connector
        from={[ifn.position[0] + 1.1, 0.3, 0]}
        to={[trueEnd.position[0] - 0.8, trueEnd.position[1], 0]}
        color={C_TRUE}
        variant="dim"
        thickness={1.5}
        flowing={false}
      />

      {/* FALSE branch (down) - bright/thick/red */}
      <Connector
        from={[ifn.position[0] + 1.1, -0.3, 0]}
        to={[success.position[0] - 0.95, success.position[1], 0]}
        color={C_FALSE}
        thickness={3.2}
        opacity={1}
        flowing={flowing || falseBranchActive}
      />

      {/* success -> ghost (dashed, faint) */}
      <Connector
        from={[success.position[0] + 0.95, success.position[1], 0]}
        to={[ghost.position[0] - 0.8, ghost.position[1], 0]}
        color={C_GHOST}
        variant="dim"
        thickness={1.5}
        flowing={false}
      />

      <OrbitControls enablePan={false} minDistance={10} maxDistance={28} />
    </>
  );
}

const now = () => new Date().toLocaleString("tr-TR");

const RESULTS = (url: string) => {
  const u = url || "https://www.example.com";
  const ts = now();
  return {
    up: {
      url: u,
      status: "up",
      response_time_ms: 342,
      status_code: 200,
      checked_at: ts,
      message: "Site erişilebilir durumda.",
    },
    down: {
      url: u,
      status: "down",
      response_time_ms: null,
      status_code: 503,
      checked_at: ts,
      message: "Siteye ulaşılamıyor. Bildirim tetiklendi.",
    },
  };
};

function JsonBlock({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="rounded-lg overflow-hidden border border-primary/20 bg-[#0a0a12]">
      <div className="flex items-center gap-2 px-4 py-2 bg-black/40 border-b border-white/5">
        <div className="w-3 h-3 rounded-full bg-red-500/70" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <div className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-2 text-xs font-mono text-white/60">response.json</span>
      </div>
      <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
        <code>
          <span className="text-white/70">{"{"}</span>
          {"\n"}
          {Object.entries(data).map(([k, v], i, arr) => (
            <span key={k}>
              {"  "}
              <span className="text-[#7dd3fc]">"{k}"</span>
              <span className="text-white/60">: </span>
              {v === null ? (
                <span className="text-[#fb923c]">null</span>
              ) : typeof v === "number" ? (
                <span className="text-[#fb923c]">{v}</span>
              ) : typeof v === "boolean" ? (
                <span className="text-[#fb923c]">{String(v)}</span>
              ) : (
                <span className="text-[#86efac]">"{String(v)}"</span>
              )}
              {i < arr.length - 1 && <span className="text-white/60">,</span>}
              {"\n"}
            </span>
          ))}
          <span className="text-white/70">{"}"}</span>
        </code>
      </pre>
    </div>
  );
}

const AutomationWebsiteChecker = () => {
  const [selected, setSelected] = useState<NodeId | null>("if");
  const [pulsingId, setPulsingId] = useState<NodeId | null>(null);
  const [decisionShakeId, setDecisionShakeId] = useState<NodeId | null>(null);
  const [falseBranchActive, setFalseBranchActive] = useState(false);
  const [flowing, setFlowing] = useState(false);
  const [url, setUrl] = useState("");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<ReturnType<typeof RESULTS> | null>(null);

  const runDemo = async () => {
    if (running) return;
    setRunning(true);
    setResults(null);
    setFlowing(true);
    setFalseBranchActive(false);

    const seq: NodeId[] = ["schedule", "set", "check"];
    for (const id of seq) {
      setPulsingId(id);
      setSelected(id);
      await new Promise((r) => setTimeout(r, 500));
    }

    // Decision shake
    setPulsingId(null);
    setDecisionShakeId("if");
    setSelected("if");
    await new Promise((r) => setTimeout(r, 900));
    setDecisionShakeId(null);

    // FALSE branch fires
    setFalseBranchActive(true);
    setPulsingId("success");
    setSelected("success");
    await new Promise((r) => setTimeout(r, 800));
    setPulsingId(null);

    setResults(RESULTS(url));
    setRunning(false);
    setTimeout(() => {
      setFlowing(false);
      setFalseBranchActive(false);
    }, 1200);
  };

  const info = selected ? NODE_INFO[selected] : null;

  return (
    <>
      <Helmet>
        <title>Website Uptime Checker — 3D n8n Workflow Demo | Ali İlhan</title>
        <meta
          name="description"
          content="Her 12 saatte siteleri kontrol eden, çökerse bildirim gönderen n8n otomasyonu. IF node ile dallanan 3D interaktif workflow demosu."
        />
        <link rel="canonical" href="https://www.aliilhan.com.tr/automations/website-checker" />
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
              Website Uptime Checker
            </h1>
            <div className="flex flex-wrap gap-2 mb-5">
              {["n8n", "Schedule Trigger", "IF Logic", "Railway API"].map((t) => (
                <Badge key={t} variant="outline" className="border-primary/40 text-primary">
                  {t}
                </Badge>
              ))}
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Her 12 saatte otomatik tetiklenir, belirlenen siteleri kontrol eder, sorun varsa bildirim akışını başlatır.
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
                height: 600,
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
              <Canvas camera={{ position: [0, 0, 18], fov: 50 }}>
                <Suspense fallback={null}>
                  <Scene
                    selected={selected}
                    pulsingId={pulsingId}
                    flowing={flowing}
                    decisionShakeId={decisionShakeId}
                    falseBranchActive={falseBranchActive}
                    onSelect={setSelected}
                  />
                </Suspense>
              </Canvas>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 text-[11px] text-white/70 font-medium backdrop-blur pointer-events-none">
                <ArrowDownToLine className="w-3 h-3" />
                Bir node seç, detayı aşağıda görünsün
              </div>

              {/* branch legend */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5 bg-black/50 border border-white/10 rounded-lg px-3 py-2 backdrop-blur text-[11px] font-semibold">
                <div className="flex items-center gap-2 text-white/80">
                  <span className="w-4 h-[2px]" style={{ background: C_TRUE, opacity: 0.6 }} />
                  TRUE — Site UP (sessiz)
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <span className="w-4 h-[3px]" style={{ background: C_FALSE, boxShadow: `0 0 6px ${C_FALSE}` }} />
                  FALSE — Alarm tetiklenir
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
                      className="text-xs font-mono rounded px-3 py-2 inline-block border"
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
              Dene — Site Kontrol Et
            </h2>
            <p className="text-muted-foreground mb-6">
              Bir URL yaz; workflow soldan sağa pulse yapsın, IF node karar versin.
            </p>

            <Card className="p-6 bg-card/60 border-primary/20">
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.example.com"
                  className="bg-background/50 border-primary/20 focus-visible:ring-primary"
                  onKeyDown={(e) => e.key === "Enter" && runDemo()}
                />
                <Button
                  onClick={runDemo}
                  disabled={running}
                  className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 min-w-[140px]"
                >
                  {running ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Çalışıyor...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Kontrol Et
                    </>
                  )}
                </Button>
              </div>

              {running && (
                <div className="mt-4 text-sm text-primary font-mono animate-pulse">
                  → Schedule → Set → Check → IF karar veriyor...
                </div>
              )}

              {results && (
                <div className="mt-6 panel-slide-up">
                  <Tabs defaultValue="up">
                    <TabsList className="grid grid-cols-2 w-full md:w-auto">
                      <TabsTrigger value="up" className="gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Site Çalışıyor ✅
                      </TabsTrigger>
                      <TabsTrigger value="down" className="gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Site Çökmüş 🔴
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="up"><JsonBlock data={results.up} /></TabsContent>
                    <TabsContent value="down"><JsonBlock data={results.down} /></TabsContent>
                  </Tabs>
                </div>
              )}
            </Card>
          </div>
        </section>

        <section className="px-4 pb-20">
          <div className="container mx-auto max-w-4xl">
            <Card className="p-10 text-center bg-gradient-to-br from-primary/15 via-card to-accent/10 border-primary/30">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Sitelerinizi 7/24 izleyen bir sistem kurmamı ister misiniz?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Schedule + IF + bildirim kanalı (Slack, e-posta, WhatsApp) ile birlikte projenize özel kurulum yapabilirim.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 gap-2"
                asChild
              >
                <a href="mailto:aliilhanege@gmail.com?subject=Website%20Uptime%20Checker%20Otomasyonu">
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

export default AutomationWebsiteChecker;