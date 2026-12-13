import express from "express";
import path from "path";
import {
  translateTextServer,
  generateExampleServer,
  generateAIQuizServer,
  explainGrammarWithAIServer,
  generateChatMessageServer,
  generateEtymologyServer
} from "./services/geminiService.server";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON payloads containing text and camera base64 data
  app.use(express.json({ limit: "50mb" }));

  // API Routes - MUST appear first
  app.post("/api/translate", async (req, res) => {
    try {
      const { text, imageBase64 } = req.body;
      const result = await translateTextServer(text || "", imageBase64);
      res.json(result);
    } catch (error: any) {
      console.error("Express translate API error:", error);
      res.status(500).json({ error: error.message || "Translation processing failed" });
    }
  });

  app.post("/api/example", async (req, res) => {
    try {
      const { word } = req.body;
      if (!word) {
        return res.status(400).json({ error: "Word parameter is required" });
      }
      const result = await generateExampleServer(word);
      res.json(result);
    } catch (error: any) {
      console.error("Express example API error:", error);
      res.status(500).json({ error: error.message || "Example generation failed" });
    }
  });

  app.post("/api/etymology", async (req, res) => {
    try {
      const { word } = req.body;
      if (!word) {
        return res.status(400).json({ error: "Word parameter is required" });
      }
      const result = await generateEtymologyServer(word);
      res.json(result);
    } catch (error: any) {
      console.error("Express etymology API error:", error);
      res.status(500).json({ error: error.message || "Etymology analysis failed" });
    }
  });

  app.post("/api/quiz", async (req, res) => {
    try {
      const { vocab, grammarPoints, hskLevel, difficulty, scriptMode } = req.body;
      if (!vocab || !grammarPoints) {
        return res.status(400).json({ error: "Parameters vocab and grammarPoints are required" });
      }
      const result = await generateAIQuizServer(
        vocab,
        grammarPoints,
        hskLevel || 1,
        difficulty || "Trung bình",
        scriptMode || "simplified"
      );
      res.json(result);
    } catch (error: any) {
      console.error("Express quiz API error:", error);
      res.status(500).json({ error: error.message || "Quiz generation failed" });
    }
  });

  app.post("/api/grammar-explain", async (req, res) => {
    try {
      const { title, structure, explanation, wordList } = req.body;
      if (!title || !structure) {
        return res.status(400).json({ error: "Parameters title and structure are required" });
      }
      const result = await explainGrammarWithAIServer(title, structure, explanation || "", wordList || []);
      res.json({ explanation: result });
    } catch (error: any) {
      console.error("Express grammar-explain API error:", error);
      res.status(500).json({ error: error.message || "Grammar explanation failed" });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { history } = req.body;
      if (!history || !Array.isArray(history)) {
        return res.status(400).json({ error: "History array parameter is required" });
      }
      const resultText = await generateChatMessageServer(history);
      res.json({ text: resultText });
    } catch (error: any) {
      console.error("Express chat API error:", error);
      res.status(500).json({ error: error.message || "Chat response generation failed" });
    }
  });

  // Serve static UI assets or mount Vite middleware depending on production flag
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Critical server bootstrap error:", error);
  process.exit(1);
});
