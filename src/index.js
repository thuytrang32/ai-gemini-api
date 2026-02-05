import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

app.get("/health", (req, res) => res.json({ ok: true }));

app.post("/generate", async (req, res) => {
  try {
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) return res.status(500).json({ error: "Missing GOOGLE_API_KEY" });

    const prompt = req.body?.prompt;
    if (!prompt) return res.status(400).json({ error: "Missing prompt" });

    const ai = new GoogleGenAI({ apiKey });

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const text =
      result?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ||
      "";

    return res.json({ text });
  } catch (e) {
    return res.status(500).json({ error: String(e?.message || e) });
  }
});

app.listen(port, () => console.log(`Listening on ${port}`));

export default app;
