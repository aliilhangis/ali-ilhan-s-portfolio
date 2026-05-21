import { useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Radio,
  Code2,
  Brain,
  FileCheck2,
  Send,
  Play,
  Loader2,
  Mail,
  Sparkles,
  MousePointerClick,
  Move3d,
  ZoomIn,
  ArrowDownToLine,
  Cpu,
  Database,
} from "lucide-react";

type NodeId = "webhook" | "input" | "agent" | "format" | "respond";

interface NodeDef {
  id: NodeId;
  label: string;
  type: string;
  color: string;
  position: [number, number, number];
  scale?: number;
  Icon: typeof Radio;
}

const NODES: NodeDef[] = [
  { id: "webhook", label: "Webhook", type: "TRIGGER", color: "#7c3aed", position: [-7, 0, 0], Icon: Radio },
  { id: "input", label: "Input Hazırla", type: "CODE", color: "#2563eb", position: [-3.5, 0, 0], Icon: Code2 },
  { id: "agent", label: "AI Agent", type: "AI CORE", color: "#059669", position: [0, 0, 0], scale: 1.25, Icon: Brain },
  { id: "format", label: "Yanıtı Formatla", type: "CODE", color: "#2563eb", position: [3.5, 0, 0], Icon: FileCheck2 },
  { id: "respond", label: "Respond to Webhook", type: "OUTPUT", color: "#7c3aed", position: [7, 0, 0], Icon: Send },
];

const SUB_NODES: { label: string; color: string; position: [number, number, number]; Icon: typeof Radio }[] = [
  { label: "Claude Sonnet 4.6", color: "#f97316", position: [-1.2, -2.4, 0], Icon: Cpu },
  { label: "Window Buffer Memory", color: "#14b8a6", position: [1.2, -2.4, 0], Icon: Database },
];

const NODE_INFO: Record<NodeId, { title: string; description: string; detail: string; color: string }> = {
  webhook: {
    title: "Webhook — Tetikleyici",
    description:
      "POST /chat adresini dinler. Dışarıdan gelen her mesaj buradan girer. sessionId ile hangi kullanıcının konuştuğunu takip eder.",
    detail: "HTTP Method: POST | Path: /chat | CORS: Açık",
    color: "#7c3aed",
  },
  input: {
    title: "Input Hazırla — Veri Temizleme",
    description:
      "Gelen request body'sinden message ve sessionId alanlarını çeker. Boş mesaj gelirse workflow durur ve hata döner.",
    detail: "Node tipi: Code | Dil: JavaScript",
    color: "#2563eb",
  },
  agent: {
    title: "AI Agent — Yapay Zeka Merkezi",
    description:
      "Tüm zekânın toplandığı yer. Sistem promptu Ali İlhan'ın hizmetleriyle dolu. Her mesajı Claude'a iletir, hafızayla konuşma geçmişini korur.",
    detail: "Model: Claude Sonnet 4.6 | Hafıza: Window Buffer | Tip: Conversational Agent",
    color: "#059669",
  },
  format: {
    title: "Yanıtı Formatla — Çıktı Şekillendirme",
    description:
      "AI'dan gelen ham metni JSON formatına dönüştürür. reply, success ve timestamp alanlarını ekler.",
    detail: "Çıktı: { reply, success, timestamp }",
    color: "#2563eb",
  },
  respond: {
    title: "Respond to Webhook — Son Nokta",
    description:
      "Formatlanmış JSON'u kullanıcıya gönderir. CORS header'larını ekleyerek her platformdan erişime izin verir.",
    detail: "Content-Type: application/json | CORS: * (tüm origin'ler)",
    color: "#7c3aed",
  },
};

/** n8n-styled HTML node rendered inside 3D space via drei <Html transform>. */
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
  const scale = node.scale ?? 1;
  const { Icon } = node;

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = node.position[1] + Math.sin(state.clock.elapsedTime * 1.1 + seed) * 0.08;
    }
  });

  const glow = hovered || selected || pulsing;

  return (
    <group ref={groupRef} position={node.position}>
      <Html
        transform
        distanceFactor={6}
        center
        zIndexRange={[10, 0]}
        style={{ pointerEvents: "auto" }}
      >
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
            transform: `scale(${scale})`,
            transformOrigin: "center",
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
            {/* left color strip */}
            <div
              style={{
                width: 6,
                height: "100%",
                background: node.color,
                flexShrink: 0,
              }}
            />
            {/* icon */}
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
            {/* text */}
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

            {/* input port */}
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
            {/* output port */}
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

            {/* hover tooltip */}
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

function SubNodeCard({
  label,
  color,
  position,
  Icon,
}: {
  label: string;
  color: string;
  position: [number, number, number];
  Icon: typeof Radio;
}) {
  const ref = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  useFrame((s) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * 1.3 + seed) * 0.06;
    }
  });
  return (
    <group ref={ref} position={position}>
      <Html transform distanceFactor={6} center style={{ pointerEvents: "none" }}>
        <div
          style={{
            width: 134,
            height: 44,
            background: "#15152a",
            border: `1px solid ${color}66`,
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            padding: "0 10px",
            gap: 8,
            boxShadow: `0 0 18px ${color}33`,
            fontFamily:
              "ui-sans-serif, system-ui, -apple-system, 'Inter', sans-serif",
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              background: `${color}22`,
              border: `1px solid ${color}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon size={13} color={color} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {label}
            </div>
            <div style={{ color: "#7a7a96", fontSize: 9, fontWeight: 600, letterSpacing: "0.06em" }}>SUB</div>
          </div>
          {/* top input port */}
          <div
            style={{
              position: "absolute",
              top: -5,
              left: "50%",
              transform: "translateX(-50%)",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#15152a",
              border: `2px solid ${color}`,
            }}
          />
        </div>
      </Html>
    </group>
  );
}

function Connector({
  from,
  to,
  color = "#a78bfa",
  flowing,
  vertical = false,
}: {
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  flowing: boolean;
  vertical?: boolean;
}) {
  const curve = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    let c1: THREE.Vector3;
    let c2: THREE.Vector3;
    if (vertical) {
      c1 = new THREE.Vector3(start.x, start.y - 0.6, start.z);
      c2 = new THREE.Vector3(end.x, end.y + 0.6, end.z);
    } else {
      const dx = (end.x - start.x) * 0.5;
      c1 = new THREE.Vector3(start.x + dx, start.y, start.z);
      c2 = new THREE.Vector3(end.x - dx, end.y, end.z);
    }
    return new THREE.CubicBezierCurve3(start, c1, c2, end);
  }, [from, to, vertical]);

  const points = useMemo(() => curve.getPoints(60), [curve]);
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.045, 12, false), [curve]);
  const tubeGlowGeom = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.11, 12, false), [curve]);

  const particleRef = useRef<THREE.Mesh>(null);
  const particleGlowRef = useRef<THREE.Mesh>(null);
  const t = useRef(Math.random());

  useFrame((_, delta) => {
    t.current = (t.current + delta * (flowing ? 1.4 : 0.45)) % 1;
    if (particleRef.current && particleGlowRef.current) {
      const idx = Math.min(points.length - 1, Math.floor(t.current * (points.length - 1)));
      const p = points[idx];
      particleRef.current.position.set(p.x, p.y, p.z);
      particleGlowRef.current.position.set(p.x, p.y, p.z);
      const mat = particleRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = flowing ? 3.5 : 1.8;
    }
  });

  return (
    <group>
      {/* soft outer glow */}
      <mesh geometry={tubeGlowGeom}>
        <meshBasicMaterial color={color} transparent opacity={0.18} depthWrite={false} />
      </mesh>
      {/* solid pipe */}
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={flowing ? 1.4 : 0.8}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      {/* traveling particle glow */}
      <mesh ref={particleGlowRef}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive={"#ffffff"} emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function Scene({
  selected,
  pulsingId,
  flowing,
  onSelect,
}: {
  selected: NodeId | null;
  pulsingId: NodeId | null;
  flowing: boolean;
  onSelect: (id: NodeId) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#ffaa55" />
      <pointLight position={[-10, -5, 5]} intensity={0.5} color="#7c3aed" />

      {NODES.map((n) => (
        <N8nNode
          key={n.id}
          node={n}
          selected={selected === n.id}
          pulsing={pulsingId === n.id}
          onSelect={onSelect}
        />
      ))}

      {SUB_NODES.map((s) => (
        <SubNodeCard key={s.label} {...s} />
      ))}

      {/* horizontal main flow connectors */}
      {NODES.slice(0, -1).map((n, i) => (
        <Connector
          key={n.id}
          from={[n.position[0] + 0.95, n.position[1], n.position[2]]}
          to={[NODES[i + 1].position[0] - 0.95, NODES[i + 1].position[1], NODES[i + 1].position[2]]}
          flowing={flowing}
        />
      ))}

      {/* agent -> sub nodes (vertical) */}
      <Connector
        from={[0, -0.4, 0]}
        to={[SUB_NODES[0].position[0], SUB_NODES[0].position[1] + 0.35, SUB_NODES[0].position[2]]}
        color="#f97316"
        flowing={flowing}
        vertical
      />
      <Connector
        from={[0, -0.4, 0]}
        to={[SUB_NODES[1].position[0], SUB_NODES[1].position[1] + 0.35, SUB_NODES[1].position[2]]}
        color="#14b8a6"
        flowing={flowing}
        vertical
      />

      <OrbitControls enablePan={false} minDistance={8} maxDistance={22} />
    </>
  );
}

const FAKE_REPLY = (msg: string) => ({
  reply:
    "Merhaba! Ali İlhan; n8n otomasyon, B2B lead generation, AI chatbot geliştirme ve backend entegrasyon konularında hizmet veriyor. Detaylı bilgi için aliilhanege@gmail.com adresinden iletişime geçebilirsiniz.",
  success: true,
  timestamp: new Date().toISOString(),
  _echo: msg,
});

const AutomationAiChatbot = () => {
  const [selected, setSelected] = useState<NodeId | null>("agent");
  const [pulsingId, setPulsingId] = useState<NodeId | null>(null);
  const [flowing, setFlowing] = useState(false);
  const [message, setMessage] = useState("");
  const [running, setRunning] = useState(false);
  const [response, setResponse] = useState<ReturnType<typeof FAKE_REPLY> | null>(null);

  const runDemo = async () => {
    if (running) return;
    setRunning(true);
    setResponse(null);
    setFlowing(true);
    const order: NodeId[] = ["webhook", "input", "agent", "format", "respond"];
    for (const id of order) {
      setPulsingId(id);
      setSelected(id);
      await new Promise((r) => setTimeout(r, 320));
    }
    setPulsingId(null);
    await new Promise((r) => setTimeout(r, 200));
    setResponse(FAKE_REPLY(message || "Ali İlhan'ın hizmetleri nelerdir?"));
    setRunning(false);
    setTimeout(() => setFlowing(false), 800);
  };

  const info = selected ? NODE_INFO[selected] : null;

  return (
    <>
      <Helmet>
        <title>AI Chatbot Otomasyonu — 3D Workflow Demo | Ali İlhan</title>
        <meta
          name="description"
          content="Claude Sonnet 4.6 destekli n8n AI chatbot otomasyonu. 3D interaktif workflow demosu, node bazlı teknik açıklamalar."
        />
        <link rel="canonical" href="https://www.aliilhan.com.tr/automations/ai-chatbot" />
      </Helmet>

      {/* keyframes for n8n-style pulse */}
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
        {/* Header */}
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

        {/* Hero */}
        <section className="px-4 pt-12 pb-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center gap-2 text-primary text-sm font-semibold mb-3">
              <Sparkles className="w-4 h-4" />
              Interactive 3D Demo
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              AI Chatbot Otomasyonu
            </h1>
            <div className="flex flex-wrap gap-2 mb-5">
              {["n8n", "Claude Sonnet 4.6", "Webhook", "Memory"].map((t) => (
                <Badge key={t} variant="outline" className="border-primary/40 text-primary">
                  {t}
                </Badge>
              ))}
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              POST isteği alan, mesajı Claude'a ileten, oturum bazlı hafızayla konuşmayı sürdüren chatbot altyapısı.
            </p>
          </div>
        </section>

        {/* Hint bar */}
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

        {/* 3D Canvas */}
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
              {/* subtle grid background */}
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(124,58,237,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.08) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <Canvas camera={{ position: [0, 0, 14], fov: 50 }}>
                <Suspense fallback={null}>
                  <Scene selected={selected} pulsingId={pulsingId} flowing={flowing} onSelect={setSelected} />
                </Suspense>
              </Canvas>

              {/* floating bottom hint */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 text-[11px] text-white/70 font-medium backdrop-blur pointer-events-none">
                <ArrowDownToLine className="w-3 h-3" />
                Bir node seç, detayı aşağıda görünsün
              </div>
            </div>

            {/* Info panel */}
            {info && (
              <Card
                key={selected}
                className="panel-slide-up mt-4 p-6 bg-card/70 backdrop-blur border-primary/30"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border"
                    style={{
                      background: `${info.color}22`,
                      borderColor: `${info.color}55`,
                    }}
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: info.color,
                        boxShadow: `0 0 12px ${info.color}`,
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                      <h3 className="text-xl font-bold text-foreground">{info.title}</h3>
                      <span className="text-xs text-muted-foreground italic">
                        ← Başka bir node seç
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-3">{info.description}</p>
                    <div
                      className="text-xs font-mono rounded px-3 py-2 inline-block border"
                      style={{
                        background: `${info.color}15`,
                        borderColor: `${info.color}40`,
                        color: info.color,
                      }}
                    >
                      {info.detail}
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </section>

        {/* Demo */}
        <section className="px-4 py-12">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
              <Play className="w-6 h-6 text-primary" />
              Dene — Örnek Çalıştır
            </h2>
            <p className="text-muted-foreground mb-6">
              Bir mesaj yaz ve workflow'un node'lar arasındaki akışını izle.
            </p>

            <Card className="p-6 bg-card/60 border-primary/20">
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Örn: Ali İlhan'ın hizmetleri nelerdir?"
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
                  → Workflow çalışıyor: webhook → input → agent → format → respond
                </div>
              )}

              {response && (
                <div className="mt-6 rounded-lg overflow-hidden border border-primary/20 bg-[#0a0a12] panel-slide-up">
                  <div className="flex items-center gap-2 px-4 py-2 bg-black/40 border-b border-white/5">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                    <span className="ml-2 text-xs font-mono text-white/60">response.json</span>
                  </div>
                  <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
                    <code>
                      <span className="text-white/70">{"{"}</span>
                      {"\n  "}
                      <span className="text-[#7dd3fc]">"reply"</span>
                      <span className="text-white/60">: </span>
                      <span className="text-[#86efac]">"{response.reply}"</span>
                      <span className="text-white/60">,</span>
                      {"\n  "}
                      <span className="text-[#7dd3fc]">"success"</span>
                      <span className="text-white/60">: </span>
                      <span className="text-[#fb923c]">{String(response.success)}</span>
                      <span className="text-white/60">,</span>
                      {"\n  "}
                      <span className="text-[#7dd3fc]">"timestamp"</span>
                      <span className="text-white/60">: </span>
                      <span className="text-[#86efac]">"{response.timestamp}"</span>
                      {"\n"}
                      <span className="text-white/70">{"}"}</span>
                    </code>
                  </pre>
                </div>
              )}
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-20">
          <div className="container mx-auto max-w-4xl">
            <Card className="p-10 text-center bg-gradient-to-br from-primary/15 via-card to-accent/10 border-primary/30">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Bu otomasyonu projenize kurmamı ister misiniz?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Sizin için özelleştirilmiş AI chatbot otomasyonunu birkaç gün içinde kuruyorum.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 gap-2"
                asChild
              >
                <a href="mailto:aliilhanege@gmail.com?subject=AI%20Chatbot%20Otomasyonu">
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

export default AutomationAiChatbot;