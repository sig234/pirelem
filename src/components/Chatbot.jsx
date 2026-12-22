import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "assistant", content: "Bonjour ! Je suis l'assistant PIRELEM. Comment puis-je vous aider ?" },
  ]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const end = useRef(null);

  // useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs, open]);

  useEffect(() => {
  end.current?.scrollIntoView({ behavior: "smooth" });
}, [msgs, open]);

  const send = async (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || loading) return;
    const next = [...msgs, { role: "user", content: t }];
    setMsgs(next);
    setText("");
    setLoading(true);
    try {
      // on enlève le message d'accueil : l'API exige que le 1er message soit "user"
      const r = await fetch((import.meta.env.VITE_API_URL || "") + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const d = await r.json();
      setMsgs([...next, { role: "assistant", content: d.reply || "..." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "Connexion impossible. Contactez-nous : contact@pirelem.com" }]);
    }
    setLoading(false);
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-[60] w-[340px] max-w-[calc(100vw-2.5rem)] h-[480px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
          <div className="bg-[#0A2540] text-white px-5 py-4 border-b-[3px] border-[#00A859] font-bold text-sm">
            Assistant PIRELEM
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={"max-w-[85%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-wrap " +
                  (m.role === "user" ? "bg-[#00A859] text-white" : "bg-white border border-gray-100 text-[#0A2540]")}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && <div className="text-xs text-gray-400">…</div>}
            <div ref={end} />
          </div>
          <form onSubmit={send} className="flex gap-2 p-3 border-t border-gray-100 bg-white">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500}
              placeholder="Votre question..." className="flex-1 !h-11 !rounded-xl !py-0 text-sm" />
            <button type="submit" disabled={loading} aria-label="Envoyer"
              className="w-11 h-11 rounded-xl bg-[#00A859] hover:bg-[#009049] text-white flex items-center justify-center disabled:opacity-50">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Chat"
        className="fixed bottom-5 right-5 z-[60] w-14 h-14 rounded-full bg-[#00A859] hover:bg-[#009049] text-white shadow-xl flex items-center justify-center transition">
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </>
  );
}