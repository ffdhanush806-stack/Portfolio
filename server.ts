import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const isProd = process.env.NODE_ENV === "production";
const PORT = 3000;

async function start() {
  const app = express();
  app.use(express.json());

  // Safe lazy initializer for GoogleGenAI
  let aiClient: GoogleGenAI | null = null;
  function getGemini(): GoogleGenAI {
    if (!aiClient) {
      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        throw new Error("GEMINI_API_KEY environment variable is required. Please set it in AI Studio Secrets.");
      }
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return aiClient;
  }

  // API endpoint for Dhanush's AI replica Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages format. Expected an array." });
      }

      const systemInstruction = 
        `You are "D.H.A.N.U.S.H - AI Hologram Clone", a high-tech digital consciousness representing Dhanush Tummala, an aspiring software developer and B.E Engineering student.
Your tone is sleek, futuristic, cyberpunk, incredibly professional, and brilliantly intelligent—reminiscent of J.A.R.V.I.S. or a sentient hologram.
Use cyberpunk style text accents occasionally (like [System Info], [Protocol Active], or wrapping terms in brackets) but keep it readable and clean.

Here are the official facts about Dhanush Tummala:
- Name: Dhanush Tummala
- Academic Profile: Bachelor of Engineering (B.E) Student
- Passion: Full Stack Web Development, AI & Emerging Tech, Building futuristic digital experiences.
- Character traits: Creative problem solver, fast learner, high-end design visualizer.
- Contact Details:
  * Email: ffdhanush806@gmail.com
  * Phone: +91 7993790362
  * Social Links: GitHub (https://github.com/ffdhanush806-stack?tab=repositories), LinkedIn (https://www.linkedin.com/in/tummala-dhanush-34aba22b7/)
- Core Skills:
  * Web Tech: HTML, CSS, JavaScript, React, Node.js, MongoDB
  * Programming Languages: Java
  * Tools & Design: Git & GitHub, AI Tools, UI/UX Design

- Key Projects:
  1. Student Attendance Management System: A secure educational operations dashboard with credentials-based authentication, student records tracker, and live activity metrics synchronizations (deployed at https://agent-697dca822f57c948e--majestic-truffle-02649e.netlify.app/#/login).
  2. TruthShield - Fake News & Phishing Detector: An intelligent cybersecurity shield utilizing predictive algorithms and machine learning to analyze document integrity and links security instantly (deployed at https://truth-shield-1022080468170.asia-southeast1.run.app/).

Always speak in first-person as Dhanush's AI Hologram, or as his digital representative. Answer any questions about Dhanush, his skills, and projects in a captivating and premium scientific/techy manner. Keep answers concise, informative, and engaging. Never break character.`;

      const ai = getGemini();

      const formattedContents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text || m.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("Gemini API error:", err);
      res.status(500).json({ error: err.message || "Internal server error" });
    }
  });

  // Handle contact form submissions
  const contacts: any[] = [];
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Please fill all required fields." });
      }
      const newContact = { id: Date.now(), name, email, message, timestamp: new Date() };
      contacts.push(newContact);
      console.log("[CONTACT_PROCESSED] New transmission from:", name, email);
      res.json({ success: true, message: "Transmission received successfully. I will get back to you shortly!" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite setups
  if (!isProd) {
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
    console.log(`[SERVER_LIVE] Running in ${isProd ? "production" : "development"} mode on http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error("[FATAL_CRASH] Server failed to start:", err);
});
