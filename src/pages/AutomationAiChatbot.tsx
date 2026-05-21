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
} from "lucide-react";

type NodeId = "webhook" | "input" | "agent" | "format" | "respond";

interface NodeDef {
  id: NodeId;
  label: string;
  type: string;
  color: string;
  position: [number, number, number];
  size?: number;
  Icon: typeof Radio;
}

const NODES: NodeDef[] = [
  { id: "webhook", label: "Webhook", type: "TRIGGER", color: "#7c3aed", position: [-6, 0.6, 0.5], Icon: Radio },
  { id: "input", label: "Input Hazırla", type: "CODE", color: "#2563eb", position: [-3, 0.2, 1.2], Icon: Code2 },
  { id: "agent", label: "AI Agent", type: "AI CORE", color: "#059669", position: [0, 0.4, 1.6], size: 1.4, Icon: Brain },
  { id: "format", label: "Yanıtı Formatla", type: "CODE", color: "#2563eb", position: [3, 0.2, 1.2], Icon: FileCheck2 },
  { id: "respond", label: "Respond to Webhook", type: "OUTPUT", color: "#7c3aed", position: [6, 0.6, 0.5], Icon: Send },
];

const SUB_NODES = [
  { label: "Claude Sonnet 4.6", color: "#f97316", position: [-0.9, -1.6, 1.6] as [number, number, number] },
  { label: "Window Buffer Memory", color: "#14b8a6", position: [0.9, -1.6, 1.6] as [number, number, number] },
];

const NODE_INFO: Record<NodeId, { title: string; description: string; detail: string }> = {
  webhook: {
    title: "Webhook — Tetikleyici",
    description:
      "POST /chat adresini dinler. Dışarıdan gelen her mesaj buradan girer. sessionId ile hangi kullanıcının konuştuğunu takip eder.",
    detail: "HTTP Method: POST | Path: /chat | CORS: Açık",
  },
  input: {
    title: "Input Hazırla — Veri Temizleme",
    description:
      "Gelen request body'sinden message ve sessionId alanlarını çeker. Boş mesaj gelirse workflow durur ve hata döner.",
    detail: "Node tipi: Code | Dil: JavaScript",
  },
  agent: {
    title: "AI Agent — Yapay Zeka Merkezi",
    description:
      "Tüm zekânın toplandığı yer. Sistem promptu Ali İlhan'ın hizmetleriyle dolu. Her mesajı Claude'a iletir, hafızayla konuşma geçmişini korur.",
    detail: "Model: Claude Sonnet 4.6 | Hafıza: Window Buffer | Tip: Conversational Agent",
  },
  format: {
    title: "Yanıtı Formatla — Çıktı Şekillendirme",
    description:
      "AI'dan gelen ham metni JSON formatına dönüştürür. reply, success ve timestamp alanlarını ekler.",
    detail: "Çıktı: { reply, success, timestamp }",
  },
  respond: {
    title: "Respond to Webhook — Son Nokta",
    description:
      "Formatlanmış JSON'u kullanıcıya gönderir. CORS header'larını ekleyerek her platformdan erişime izin verir.",
    detail: "Content-Type: application/json | CORS: * (tüm origin'ler)",
  },
};

function WorkflowNode({
  node,
  active,
  pulsing,
  selected,
  onSelect,
}: {
  node: NodeDef;
  active: boolean;
  pulsing: boolean;
  selected: boolean;
  onSelect: (id: NodeId) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  const size = node.size ?? 1;

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = node.position[1] + Math.sin(state.clock.elapsedTime * 1.2 + seed) * 0.15;
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4 + seed) * 0.08;
    }
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      const baseEmissive = selected ? 1.2 : 0.5;
      const pulse = pulsing ? 1.5 + Math.sin(state.clock.elapsedTime * 8) * 0.6 : 0;
      mat.emissiveIntensity = baseEmissive + pulse;
    }
  });

  return (
    <group ref={ref} position={node.position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <boxGeometry args={[1.4 * size, 1.4 * size, 0.25 * size]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={0.5}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
      <Html center distanceFactor={8} position={[0, 0, 0.2]} style={{ pointerEvents: "none" }}>
        <div className="text-center text-white select-none" style={{ width: 120 }}>
          <div className="text-[10px] tracking-widest opacity-70 font-mono">{node.type}</div>
          <div className="text-sm font-bold leading-tight">{node.label}</div>
        </div>
      </Html>
    </group>
  );
}

function SubNode({ label, color, position }: { label: string; color: string; position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  useFrame((s) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * 1.5 + seed) * 0.1;
      ref.current.rotation.y = s.clock.elapsedTime * 0.5;
    }
  });
  return (
    <group position={position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
      </mesh>
      <Html center distanceFactor={8} position={[0, -0.6, 0]} style={{ pointerEvents: "none" }}>
        <div className="text-[11px] font-semibold text-white whitespace-nowrap bg-black/60 px-2 py-0.5 rounded backdrop-blur">
          {label}
        </div>
      </Html>
    </group>
  );
}

function Connector({
  from,
  to,
  color = "#f97316",
  flowing,
}: {
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  flowing: boolean;
}) {
  const points = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const mid = start.clone().lerp(end, 0.5);
    mid.y += 0.6;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    return curve.getPoints(40);
  }, [from, to]);

  const lineGeom = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  const particleRef = useRef<THREE.Mesh>(null);
  const t = useRef(0);
  useFrame((_, delta) => {
    t.current = (t.current + delta * (flowing ? 1.4 : 0.35)) % 1;
    if (particleRef.current) {
      const idx = Math.floor(t.current * (points.length - 1));
      const p = points[idx];
      particleRef.current.position.set(p.x, p.y, p.z);
    }
  });

  return (
    <group>
      <primitive object={new THREE.Line(lineGeom, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.45 }))} />
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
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
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffaa55" />
      <pointLight position={[-10, -5, 5]} intensity={0.6} color="#7c3aed" />

      {NODES.map((n) => (
        <WorkflowNode
          key={n.id}
          node={n}
          active
          pulsing={pulsingId === n.id}
          selected={selected === n.id}
          onSelect={onSelect}
        />
      ))}

      {SUB_NODES.map((s) => (
        <SubNode key={s.label} {...s} />
      ))}

      {/* connectors between main nodes */}
      {NODES.slice(0, -1).map((n, i) => (
        <Connector key={n.id} from={n.position} to={NODES[i + 1].position} flowing={flowing} />
      ))}

      {/* agent -> sub nodes */}
      <Connector from={[0, 0.4, 1.6]} to={SUB_NODES[0].position} color="#f97316" flowing={flowing} />
      <Connector from={[0, 0.4, 1.6]} to={SUB_NODES[1].position} color="#14b8a6" flowing={flowing} />

      <OrbitControls enablePan={false} minDistance={6} maxDistance={20} />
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
      await new Promise((r) => setTimeout(r, 300));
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

        {/* Hero / Intro */}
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

        {/* 3D Canvas */}
        <section className="px-4">
          <div className="container mx-auto max-w-6xl">
            <div
              className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-[0_0_60px_hsl(var(--primary)/0.15)]"
              style={{ height: 500, background: "#080810" }}
            >
              <Canvas camera={{ position: [0, 2, 12], fov: 55 }}>
                <Suspense fallback={null}>
                  <Scene selected={selected} pulsingId={pulsingId} flowing={flowing} onSelect={setSelected} />
                </Suspense>
              </Canvas>
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-md bg-black/50 backdrop-blur border border-white/10 text-xs text-white/70 font-mono pointer-events-none">
                Mouse ile döndür · Scroll ile yakınlaş · Node'lara tıkla
              </div>
            </div>

            {/* Info panel */}
            {info && (
              <Card className="mt-4 p-6 bg-card/60 backdrop-blur border-primary/30 animate-fade-in">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                    <Brain className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{info.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-3">{info.description}</p>
                    <div className="text-xs font-mono text-primary/90 bg-primary/10 border border-primary/20 rounded px-3 py-2 inline-block">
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
                <div className="mt-6 rounded-lg overflow-hidden border border-primary/20 bg-[#0a0a12] animate-fade-in">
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