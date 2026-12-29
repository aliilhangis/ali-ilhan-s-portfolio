import { useEffect, useRef, useState } from "react";
import { MessageSquare, X, Send, Loader2 } from "lucide-react";

type Msg = { role: "user" | "bot"; content: string };

// vercel.json bu adresi n8n webhook'una iletir; n8n alan adı bazı ağlardan açılmıyor.
const WEBHOOK = "/api/sohbet";
const STORAGE_KEY = "aliilhan_chat_v1";
const SESSION_KEY = "aliilhan_chat_session";

const getSessionId = () => {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `s_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
};

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      {
        role: "bot",
        content:
          "Merhaba! Ben Ali İlhan'ın n8n otomasyon asistanıyım. Size nasıl yardımcı olabilirim?",
      },
    ];
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {}
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          sessionId: getSessionId(),
          history: next.slice(-20),
          source: "aliilhan.com.tr",
          timestamp: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error(`Sohbet yanıtı alınamadı: ${res.status}`);
      const raw = await res.text();
      let reply = "";
      if (raw) {
        try {
          const data = JSON.parse(raw);
          const pick = (d: any): string =>
            (typeof d === "string" && d) ||
            d?.reply ||
            d?.output ||
            d?.message ||
            d?.text ||
            d?.answer ||
            (Array.isArray(d) ? pick(d[0]) : "") ||
            "";
          reply = pick(data);
        } catch {
          reply = raw;
        }
      }
      if (!reply) {
        reply =
          "Şu an test modundayım, mesajınız alındı. Hızlı yanıt için WhatsApp'tan yazabilirsiniz.";
      }
      setMessages((m) => [...m, { role: "bot", content: reply }]);
    } catch (err) {
      console.error("Chat webhook error:", err);
      setMessages((m) => [
        ...m,
        { role: "bot", content: "Bağlantı hatası oluştu, lütfen tekrar deneyin." },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Canlı sohbet"
        className="fixed bottom-6 right-[160px] sm:right-[180px] z-50 flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
      >
        {open ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        <span className="text-sm font-semibold hidden sm:inline">
          {open ? "Kapat" : "Canlı Sohbet"}
        </span>
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] h-[520px] max-h-[calc(100vh-8rem)] bg-card border border-primary/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          <div className="px-4 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground flex items-center justify-between">
            <div>
              <div className="font-semibold">n8n Otomasyon Asistanı</div>
              <div className="text-xs opacity-90 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Çevrimiçi
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Kapat" className="p-1 hover:bg-white/10 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-background/50">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap break-words ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-muted text-muted-foreground px-3 py-2 rounded-2xl rounded-bl-sm text-sm flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Yazıyor...
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="p-3 border-t border-border bg-card flex gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Mesajınızı yazın..."
              maxLength={1000}
              disabled={loading}
              className="flex-1 bg-background border border-input rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gönder"
              className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;