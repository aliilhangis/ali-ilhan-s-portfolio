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
  Sliders,
  PlayCircle,
  Code2,
  Globe,
  Search,
  Instagram,
  Music2,
  Twitter,
  Sheet,
  UserSearch,
  FileCode2,
} from "lucide-react";

type NodeId =
  | "start"
  | "set"
  | "ig_http"
  | "ig_code"
  | "ig_sheet"
  | "tt_user"
  | "tt_userp"
  | "tt_posts"
  | "tt_code"
  | "tt_sheet"
  | "tw_http"
  | "tw_code"
  | "tw_sheet"
  | "go_http"
  | "go_code"
  | "go_sheet";

interface NodeDef {
  id: NodeId;
  label: string;
  type: string;
  color: string;
  position: [number, number, number];
  Icon: typeof PlayCircle;
  branch: "core" | "ig" | "tt" | "tw" | "go";
}

const SHEET_GREEN = "#22c55e";
const IG_COLOR = "#db2777";
const TT_COLOR = "#1a1a1a";
const TW_COLOR = "#1d9bf0";
const GO_COLOR = "#dc2626";

// Branch Y positions (top to bottom)
const Y_IG = 5;
const Y_TT = 2;
const Y_TW = -2;
const Y_GO = -5;

const NODES: NodeDef[] = [
  { id: "start", label: "Workflow Başlangıç", type: "TRIGGER", color: "#10b981", position: [-11, 0, 0], Icon: PlayCircle, branch: "core" },
  { id: "set", label: "Hesap Bilgileri", type: "SET", color: "#ca8a04", position: [-7.5, 0, 0], Icon: Sliders, branch: "core" },

  // Instagram (3 nodes)
  { id: "ig_http", label: "Instagram Posts", type: "HTTP REQUEST", color: IG_COLOR, position: [-3.5, Y_IG, 0], Icon: Instagram, branch: "ig" },
  { id: "ig_code", label: "Instagram Veri İşle", type: "CODE", color: IG_COLOR, position: [0.5, Y_IG, 0], Icon: Code2, branch: "ig" },
  { id: "ig_sheet", label: "Instagram Sheets", type: "GOOGLE SHEETS", color: SHEET_GREEN, position: [4.5, Y_IG, 0], Icon: Sheet, branch: "ig" },

  // TikTok (5 nodes)
  { id: "tt_user", label: "TikTok User Search", type: "HTTP REQUEST", color: TT_COLOR, position: [-3.5, Y_TT, 0], Icon: UserSearch, branch: "tt" },
  { id: "tt_userp", label: "TikTok User Process", type: "CODE", color: TT_COLOR, position: [-0.5, Y_TT, 0], Icon: FileCode2, branch: "tt" },
  { id: "tt_posts", label: "TikTok Posts", type: "HTTP REQUEST", color: TT_COLOR, position: [2.5, Y_TT, 0], Icon: Music2, branch: "tt" },
  { id: "tt_code", label: "TikTok Veri İşle", type: "CODE", color: TT_COLOR, position: [5.5, Y_TT, 0], Icon: Code2, branch: "tt" },
  { id: "tt_sheet", label: "TikTok Sheets", type: "GOOGLE SHEETS", color: SHEET_GREEN, position: [8.5, Y_TT, 0], Icon: Sheet, branch: "tt" },

  // Twitter (3 nodes)
  { id: "tw_http", label: "Twitter Posts", type: "HTTP REQUEST", color: TW_COLOR, position: [-3.5, Y_TW, 0], Icon: Twitter, branch: "tw" },
  { id: "tw_code", label: "Twitter Veri İşle", type: "CODE", color: TW_COLOR, position: [0.5, Y_TW, 0], Icon: Code2, branch: "tw" },
  { id: "tw_sheet", label: "Twitter Sheets", type: "GOOGLE SHEETS", color: SHEET_GREEN, position: [4.5, Y_TW, 0], Icon: Sheet, branch: "tw" },

  // Google (3 nodes)
  { id: "go_http", label: "Google Search", type: "HTTP REQUEST", color: GO_COLOR, position: [-3.5, Y_GO, 0], Icon: Search, branch: "go" },
  { id: "go_code", label: "Google Veri İşle", type: "CODE", color: GO_COLOR, position: [0.5, Y_GO, 0], Icon: Code2, branch: "go" },
  { id: "go_sheet", label: "Google Sheets (son)", type: "GOOGLE SHEETS", color: SHEET_GREEN, position: [4.5, Y_GO, 0], Icon: Sheet, branch: "go" },
];

const BRANCH_COLOR: Record<"ig" | "tt" | "tw" | "go", string> = {
  ig: IG_COLOR,
  tt: "#525252",
  tw: TW_COLOR,
  go: GO_COLOR,
};

const NODE_INFO: Record<NodeId, { title: string; description: string; detail: string; color: string }> = {
  start: {
    title: "Workflow Başlangıç — Manuel Tetikleyici",
    description:
      "n8n'de 'Execute Workflow' butonuyla elle başlatılır. Zamanlanmış veya webhook tetikleyiciyle de çalışabilir.",
    detail: "Tip: Manual Trigger",
    color: "#10b981",
  },
  set: {
    title: "Hesap Bilgileri — Değişken Tanımlama",
    description:
      "Tüm platformlar için kullanıcı adlarını ve Google arama sorgusunu tek noktada tanımlar. Buradan 4 paralel kola dağıtır.",
    detail: "Tip: SET Node | Çıktı: instagramUsername, tiktokUsername, twitterUsername, googleQuery",
    color: "#ca8a04",
  },
  ig_http: {
    title: "Instagram Posts — API İsteği",
    description:
      "RapidAPI üzerinden Instagram Social API'ye istek atar. Son paylaşımları, beğeni ve yorum sayılarını çeker.",
    detail: "API: instagram-social-api.p.rapidapi.com | Yöntem: GET",
    color: IG_COLOR,
  },
  ig_code: {
    title: "Instagram Veri İşle — Veri Temizleme",
    description:
      "Son 7 günün paylaşımlarını filtreler. Unix timestamp'i tarihe çevirir. Sheets formatına uygun obje oluşturur.",
    detail: "Filtre: Son 7 gün | Maks: 20 post",
    color: IG_COLOR,
  },
  ig_sheet: {
    title: "Instagram Sheets — Kayıt",
    description:
      "Temizlenmiş veriyi Google Sheets'teki 'Instagram Posts' sekmesine yazar.",
    detail: "Mode: Append | Format: USER_ENTERED",
    color: SHEET_GREEN,
  },
  tt_user: {
    title: "TikTok User Search — Kullanıcı Arama",
    description:
      "Kullanıcı adından TikTok'un iç kimliği olan secUid'yi bulmak için önce profil bilgisi çeker. TikTok API direkt posts için kullanıcı adı kabul etmez.",
    detail: "API: tiktok-api23.p.rapidapi.com/api/user/info",
    color: TT_COLOR,
  },
  tt_userp: {
    title: "TikTok User Process — secUid Çıkarma",
    description:
      "Profil yanıtından secUid değerini parse eder. Bu ID olmadan TikTok postlarına erişilemez — TikTok'un API mimarisinin zorunlu adımı.",
    detail: "Girdi: userInfo.user.secUid | Çıktı: { secUid, username }",
    color: TT_COLOR,
  },
  tt_posts: {
    title: "TikTok Posts — İçerik Çekme",
    description: "secUid ile son 35 TikTok videosunu çeker.",
    detail: "API: /api/user/posts | count: 35 | cursor: 0",
    color: TT_COLOR,
  },
  tt_code: {
    title: "TikTok Veri İşle — Format",
    description:
      "TikTok video verilerini düzenler, Sheets'e uygun formata getirir.",
    detail: "Tip: Code Node | JavaScript",
    color: TT_COLOR,
  },
  tt_sheet: {
    title: "TikTok Sheets — Kayıt",
    description: "TikTok verilerini Google Sheets'e yazar.",
    detail: "Sekme: TikTok Posts | Mode: Append",
    color: SHEET_GREEN,
  },
  tw_http: {
    title: "Twitter Posts — Timeline Çekme",
    description:
      "RapidAPI Twitter API'siyle hedef hesabın timeline'ını çeker.",
    detail: "API: twitter-api45.p.rapidapi.com/timeline.php",
    color: TW_COLOR,
  },
  tw_code: {
    title: "Twitter Veri İşle — Format",
    description: "Tweet verilerini temizler ve Sheets formatına getirir.",
    detail: "Tip: Code Node",
    color: TW_COLOR,
  },
  tw_sheet: {
    title: "Twitter Sheets — Kayıt",
    description: "Twitter verilerini 'Twitter Posts' sekmesine yazar.",
    detail: "Mode: Append",
    color: SHEET_GREEN,
  },
  go_http: {
    title: "Google Search — Web Arama",
    description:
      "Hedef hesapla ilgili Google arama sonuçlarını çeker. Haberleri, makaleleri, web varlığını keşfeder.",
    detail: "API: google-search74.p.rapidapi.com | Limit: 10 sonuç",
    color: GO_COLOR,
  },
  go_code: {
    title: "Google Veri İşle — Format",
    description:
      "Arama sonuçlarını title, description, url alanlarına ayırır.",
    detail: "Tip: Code Node",
    color: GO_COLOR,
  },
  go_sheet: {
    title: "Google Sheets — Arama Kayıt",
    description:
      "Google arama sonuçlarını 'Google Search' sekmesine yazar.",
    detail: "Mode: Append | Format: USER_ENTERED",
    color: SHEET_GREEN,
  },
};

function N8nNode({
  node,
  selected,
  pulsing,
  onSelect,
}: {
  node: NodeDef;
  selected: boolean;
  pulsing: boolean;
  onSelect: (id: NodeId) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  const { Icon } = node;

  useFrame((s) => {
    if (groupRef.current) {
      groupRef.current.position.y = node.position[1] + Math.sin(s.clock.elapsedTime * 1.1 + seed) * 0.06;
    }
  });

  const glow = hovered || selected || pulsing;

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
            boxShadow: glow ? `0 0 24px ${node.color}, 0 0 60px ${node.color}66` : `0 4px 14px rgba(0,0,0,0.5)`,
            borderRadius: 10,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 168,
              height: 64,
              background: "#1a1a2e",
              border: `1px solid ${glow ? node.color : "#2a2a44"}`,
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
}: {
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  flowing: boolean;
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
      <Line points={points} color={color} lineWidth={2.2} transparent opacity={0.85} />
      {flowing && (
        <Line
          ref={lineRef}
          points={points}
          color="#ffffff"
          lineWidth={2.8}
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
  pulsingBranches,
  pulsingId,
  flowing,
  onSelect,
}: {
  selected: NodeId | null;
  pulsingBranches: Set<"ig" | "tt" | "tw" | "go" | "core">;
  pulsingId: NodeId | null;
  flowing: boolean;
  onSelect: (id: NodeId) => void;
}) {
  const set = NODES.find((n) => n.id === "set")!;

  // First node of each branch
  const firstOf = (b: "ig" | "tt" | "tw" | "go") => NODES.find((n) => n.branch === b)!;

  // Inline branch connections list (sequential within each branch)
  const branchSeq: Record<"ig" | "tt" | "tw" | "go", NodeId[]> = {
    ig: ["ig_http", "ig_code", "ig_sheet"],
    tt: ["tt_user", "tt_userp", "tt_posts", "tt_code", "tt_sheet"],
    tw: ["tw_http", "tw_code", "tw_sheet"],
    go: ["go_http", "go_code", "go_sheet"],
  };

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
          pulsing={pulsingId === n.id || pulsingBranches.has(n.branch)}
          onSelect={onSelect}
        />
      ))}

      {/* start -> set */}
      <Connector
        from={[NODES[0].position[0] + 0.95, 0, 0]}
        to={[set.position[0] - 0.95, 0, 0]}
        flowing={flowing}
      />

      {/* fan-out: set -> first node of each branch */}
      {(["ig", "tt", "tw", "go"] as const).map((b) => {
        const first = firstOf(b);
        return (
          <Connector
            key={`fanout-${b}`}
            from={[set.position[0] + 0.95, set.position[1], 0]}
            to={[first.position[0] - 0.95, first.position[1], 0]}
            color={BRANCH_COLOR[b]}
            flowing={flowing || pulsingBranches.has(b)}
          />
        );
      })}

      {/* within-branch sequential connectors */}
      {(Object.keys(branchSeq) as Array<"ig" | "tt" | "tw" | "go">).flatMap((b) => {
        const ids = branchSeq[b];
        return ids.slice(0, -1).map((id, i) => {
          const a = NODES.find((n) => n.id === id)!;
          const c = NODES.find((n) => n.id === ids[i + 1])!;
          return (
            <Connector
              key={`${b}-${i}`}
              from={[a.position[0] + 0.95, a.position[1], 0]}
              to={[c.position[0] - 0.95, c.position[1], 0]}
              color={BRANCH_COLOR[b]}
              flowing={flowing || pulsingBranches.has(b)}
            />
          );
        });
      })}

      <OrbitControls enablePan={false} minDistance={10} maxDistance={28} />
    </>
  );
}

const now = () => new Date().toLocaleString("tr-TR");

const FAKE_RESULTS = (username: string) => {
  const u = username.replace(/^@/, "") || "nike";
  const ts = now();
  return {
    instagram: {
      platform: "Instagram",
      username: u,
      caption: "Believing in something greater. Just Do It. 🏃‍♂️ #Nike #JustDoIt",
      likes: 284750,
      comments: 1823,
      url: `https://www.instagram.com/p/example123/`,
      post_date: "21.05.2026 14:32",
      crawl_date: ts,
    },
    tiktok: {
      platform: "TikTok",
      username: u,
      video_desc: "New drop alert 🚨 Air Max 2026 is here",
      play_count: 4820000,
      like_count: 392000,
      share_count: 18400,
      url: `https://www.tiktok.com/@${u}/video/example`,
      post_date: "20.05.2026 09:15",
      crawl_date: ts,
    },
    twitter: {
      platform: "Twitter/X",
      username: u,
      tweet: "The future of sport is here. Are you ready? #Nike",
      retweets: 3240,
      likes: 18920,
      url: `https://twitter.com/${u}/status/example`,
      post_date: "22.05.2026 11:00",
      crawl_date: ts,
    },
    google: {
      platform: "Google Search",
      query: `${u} latest news`,
      title: "Nike Announces New Sustainable Collection for 2026",
      description:
        "Nike revealed its most ambitious sustainability initiative yet, targeting carbon neutrality across all product lines by end of 2026.",
      url: "https://news.example.com/nike-sustainable-2026",
      search_date: "22.05.2026",
      crawl_date: ts,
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
              {typeof v === "number" ? (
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

const AutomationSocialMediaScraper = () => {
  const [selected, setSelected] = useState<NodeId | null>("set");
  const [pulsingId, setPulsingId] = useState<NodeId | null>(null);
  const [pulsingBranches, setPulsingBranches] = useState<Set<"ig" | "tt" | "tw" | "go" | "core">>(new Set());
  const [flowing, setFlowing] = useState(false);
  const [username, setUsername] = useState("");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<ReturnType<typeof FAKE_RESULTS> | null>(null);

  const runDemo = async () => {
    if (running) return;
    setRunning(true);
    setResults(null);
    setFlowing(true);

    // Core sequence first
    setPulsingId("start");
    setSelected("start");
    await new Promise((r) => setTimeout(r, 400));
    setPulsingId("set");
    setSelected("set");
    await new Promise((r) => setTimeout(r, 500));
    setPulsingId(null);

    // All 4 branches pulse simultaneously
    setPulsingBranches(new Set(["ig", "tt", "tw", "go"]));
    await new Promise((r) => setTimeout(r, 1600));
    setPulsingBranches(new Set());

    setResults(FAKE_RESULTS(username));
    setRunning(false);
    setTimeout(() => setFlowing(false), 800);
  };

  const info = selected ? NODE_INFO[selected] : null;

  return (
    <>
      <Helmet>
        <title>Sosyal Medya Çekim Otomasyonu — 3D Workflow Demo | Ali İlhan</title>
        <meta
          name="description"
          content="Instagram, TikTok, Twitter ve Google'dan paralel veri çekip Google Sheets'e yazan n8n otomasyonu. 3D interaktif workflow demosu."
        />
        <link rel="canonical" href="https://www.aliilhan.com.tr/automations/social-media-scraper" />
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
              Hesap Bazlı Sosyal Medya Çekim Aracı
            </h1>
            <div className="flex flex-wrap gap-2 mb-5">
              {["n8n", "RapidAPI", "Google Sheets", "Paralel İşlem"].map((t) => (
                <Badge key={t} variant="outline" className="border-primary/40 text-primary">
                  {t}
                </Badge>
              ))}
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Bir hesap adı gir — Instagram, TikTok, Twitter ve Google'dan eş zamanlı veri çekip Google Sheets'e yazar.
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
                height: 650,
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
              <Canvas camera={{ position: [-1, 0, 20], fov: 50 }}>
                <Suspense fallback={null}>
                  <Scene
                    selected={selected}
                    pulsingId={pulsingId}
                    pulsingBranches={pulsingBranches}
                    flowing={flowing}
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
                <div className="flex items-center gap-2 text-white/80"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: IG_COLOR }} /> Instagram</div>
                <div className="flex items-center gap-2 text-white/80"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: "#525252" }} /> TikTok</div>
                <div className="flex items-center gap-2 text-white/80"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: TW_COLOR }} /> Twitter/X</div>
                <div className="flex items-center gap-2 text-white/80"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: GO_COLOR }} /> Google</div>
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
              Dene — Örnek Çalıştır
            </h2>
            <p className="text-muted-foreground mb-6">
              Bir hesap adı yaz; 4 paralel kol eş zamanlı tetiklensin.
            </p>

            <Card className="p-6 bg-card/60 border-primary/20">
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Hedef hesap adı (örn: @Nike)"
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
                      Çalıştır
                    </>
                  )}
                </Button>
              </div>

              {running && (
                <div className="mt-4 text-sm text-primary font-mono animate-pulse">
                  → 4 kol eş zamanlı çalışıyor: Instagram ∥ TikTok ∥ Twitter ∥ Google
                </div>
              )}

              {results && (
                <div className="mt-6 panel-slide-up">
                  <Tabs defaultValue="instagram">
                    <TabsList className="grid grid-cols-4 w-full md:w-auto">
                      <TabsTrigger value="instagram" className="gap-1.5">
                        <Instagram className="w-3.5 h-3.5" /> Instagram
                      </TabsTrigger>
                      <TabsTrigger value="tiktok" className="gap-1.5">
                        <Music2 className="w-3.5 h-3.5" /> TikTok
                      </TabsTrigger>
                      <TabsTrigger value="twitter" className="gap-1.5">
                        <Twitter className="w-3.5 h-3.5" /> Twitter
                      </TabsTrigger>
                      <TabsTrigger value="google" className="gap-1.5">
                        <Globe className="w-3.5 h-3.5" /> Google
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="instagram"><JsonBlock data={results.instagram} /></TabsContent>
                    <TabsContent value="tiktok"><JsonBlock data={results.tiktok} /></TabsContent>
                    <TabsContent value="twitter"><JsonBlock data={results.twitter} /></TabsContent>
                    <TabsContent value="google"><JsonBlock data={results.google} /></TabsContent>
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
                Bu otomasyonu markanız veya rakip takibi için kurmamı ister misiniz?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Hedef hesapları takip eden, Sheets'e yazan ve günlük çalıştırılabilen paralel otomasyonu sizin için kuruyorum.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 gap-2"
                asChild
              >
                <a href="mailto:aliilhanege@gmail.com?subject=Sosyal%20Medya%20Cekim%20Otomasyonu">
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

export default AutomationSocialMediaScraper;