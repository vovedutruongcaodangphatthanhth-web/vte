import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { generateProjectIdeas, generateSofiaResponse } from "./services/geminiService";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser middleware
  app.use(express.json());

  // API Routes
  app.post("/api/gemini/generate-ideas", async (req, res) => {
    try {
      const { interest, field, level, language } = req.body;
      const ideas = await generateProjectIdeas(interest, field, level, language);
      return res.json(ideas);
    } catch (error: any) {
      console.error("Server error generating ideas:", error);
      return res.status(500).json({ error: error.message || "Failed to generate ideas" });
    }
  });

  app.post("/api/gemini/chat-sofia", async (req, res) => {
    try {
      const { message, history, language } = req.body;
      const responseText = await generateSofiaResponse(message, history || [], language || "vi");
      return res.json({ text: responseText });
    } catch (error: any) {
      console.error("Server error chatting with Sofia:", error);
      return res.status(500).json({ error: error.message || "Failed to chat with Sofia" });
    }
  });

  // Serve static assets / Handle SPA route in Production vs Dev middleware in Dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
