try { await import("dotenv/config"); } catch {}
import express from "express";
import cors from "cors";

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "20kb" }));
app.use(
  cors({
    origin: (process.env.ALLOWED_ORIGIN || "").split(",").map((s) => s.trim()),
  })
);

const SYSTEM = `Tu es l'assistant virtuel de PIRELEM, société marocaine basée à Casablanca,
spécialisée en ingénierie hydraulique et traitement des eaux depuis plus de 20 ans.
Pôles : traitement des eaux usées, eaux de process, stations de pompage, stations de relevage,
osmose inverse & dessalement, négoce d'équipements.
Contact : contact@pirelem.com, (+212) 6.21.81.41.65, Lun-Ven 09h00-17h30, Sam 09h00-13h00.
Pour un devis, invite l'utilisateur à utiliser la page /devis.
Réponds brièvement, dans la langue de l'utilisateur (français, arabe, darija ou anglais).
Si tu ne sais pas, oriente vers le contact. N'invente jamais de prix ni de délais.
Ne demande jamais d'informations personnelles sensibles.`;

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 20;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function askGemini(messages) {
  const models = [
    process.env.GEMINI_MODEL || "gemini-3.5-flash",
    process.env.GEMINI_FALLBACK_MODEL,
  ].filter(Boolean);

  for (const model of models) {
    for (let attempt = 0; attempt < 3; attempt++) {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-goog-api-key": process.env.GEMINI_API_KEY,
          },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM }] },
            contents: messages.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
            generationConfig: { maxOutputTokens: 800 },
          }),
        }
      );
      const data = await r.json();
      if (r.ok) {
        return data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "";
      }
      console.error(`ERREUR GEMINI (${model}, essai ${attempt + 1}):`, r.status, JSON.stringify(data));
      globalThis.lastErr = `${model} ${r.status} ${JSON.stringify(data)}`;
      if (r.status !== 503 && r.status !== 429) break;
      await sleep(1000 * (attempt + 1));
    }
  }
  return null;
}

async function askClaude(messages) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 500, system: SYSTEM, messages }),
  });
  const data = await r.json();
  if (!r.ok) {
    console.error("ERREUR ANTHROPIC:", r.status, JSON.stringify(data));
    globalThis.lastErr = `claude ${r.status} ${JSON.stringify(data)}`;
    return null;
  }
  return data.content?.[0]?.text ?? "";
}

app.post("/api/chat", async (req, res) => {
  if (limited(req.ip)) return res.status(429).json({ reply: "Trop de messages, réessayez plus tard." });

  const raw = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = raw
    .slice(-10)
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));

  if (!messages.length || messages[0].role !== "user")
    return res.status(400).json({ error: "bad request" });

  if (process.env.MOCK === "1") {
    return res.json({ reply: "[TEST] Vous avez écrit : " + messages[messages.length - 1].content });
  }

  try {
    const reply = process.env.PROVIDER === "claude" ? await askClaude(messages) : await askGemini(messages);
    if (reply === null) return res.status(502).json({ error: "upstream", debug: globalThis.lastErr });
    res.json({ reply });
  } catch (e) {
    console.error("ERREUR SERVEUR:", e);
    res.status(500).json({ error: "server", debug: String(e) });
  }
});

app.listen(process.env.PORT || 3001, () => console.log("Chat server prêt"));