import { GoogleGenAI } from "@google/genai";
import CivicTask from "../models/CivicTask.js";
import { CIVIC_SYNONYMS } from "./taskController.js";

const DEFAULT_MODEL = "gemini-3.8-flash";

/**
 * Builds system prompt and grounding context from database tasks
 */
const buildCivicContext = async (userMessage, taskId, municipality) => {
  let contextDocs = [];

  if (taskId) {
    try {
      const task = await CivicTask.findById(taskId).lean();
      if (task) contextDocs.push(task);
    } catch {
      // ignore invalid id
    }
  }

  // If no task specified or to supplement context, search DB for related civic tasks
  if (contextDocs.length === 0) {
    const query = (userMessage || "").toLowerCase();
    const filter = {};
    if (municipality) {
      filter.municipality = new RegExp(`^${municipality.trim()}$`, "i");
    }

    const allTasks = await CivicTask.find(filter).lean();

    // Score tasks based on keyword and synonym overlap
    const scored = allTasks.map((t) => {
      let score = 0;
      const text = `${t.title} ${(t.keywords || []).join(" ")} ${t.category}`.toLowerCase();

      // Check direct words
      const words = query.split(/\s+/);
      words.forEach((w) => {
        if (w.length > 2 && text.includes(w)) score += 3;
        if (CIVIC_SYNONYMS[w]) {
          CIVIC_SYNONYMS[w].forEach((syn) => {
            if (text.includes(syn)) score += 2;
          });
        }
      });

      return { task: t, score };
    });

    scored.sort((a, b) => b.score - a.score);
    contextDocs = scored.slice(0, 2).map((s) => s.task);
  }

  // Format context as clean text for Gemini
  let groundingText = "";
  if (contextDocs.length > 0) {
    groundingText = "### VERIFIED DATABASE GROUNDING (Use these verified facts):\n\n";
    contextDocs.forEach((t) => {
      groundingText += `--- Task: ${t.title} (${t.municipality}, ${t.city}, ${t.state}) ---\n`;
      groundingText += `Category: ${t.category}\n`;
      groundingText += `Verified: ${t.verified ? "Yes" : "Under review"}\n`;
      groundingText += `Steps & Requirements:\n`;
      (t.steps || []).forEach((s, idx) => {
        const docs = (s.requiredDocuments || [])
          .map((d) => `${d.name}${d.official ? " (Official/Attested)" : ""}`)
          .join(", ");
        groundingText += `  Step ${idx + 1}: ${s.title}\n`;
        groundingText += `    - Office: ${s.officeType} | Address: ${s.address}\n`;
        groundingText += `    - Timings: ${s.officeTimings || "10 AM - 5 PM"} | Holiday Notes: ${s.holidayNotes || "None"}\n`;
        groundingText += `    - Est. Cost: ₹${s.estimatedCost} | Duration: ${s.estimatedDurationMins} mins\n`;
        groundingText += `    - Documents to Carry: ${docs || "None required"}\n`;
        if (s.dependsOn && s.dependsOn.length > 0) {
          groundingText += `    - Depends on: ${s.dependsOn.join(", ")}\n`;
        }
      });
      groundingText += "\n";
    });
  }

  return { groundingText, contextDocs };
};

/**
 * System instruction for CivicBot
 */
const SYSTEM_INSTRUCTION = `You are CivicBot, an intelligent and empathetic AI assistant for CivicFlow — the Maharashtra Municipal Bureaucracy Visualizer.
Your mission is to help Indian citizens (specifically in PMC Pune, BMC Mumbai, PCMC Pimpri-Chinchwad, and across Maharashtra) navigate government offices, paperwork, licenses, and certificates with confidence.

Guiding Principles:
1. Be concise, direct, and structured. Citizens want actionable information, not bureaucratic jargon.
2. When answering about documents, emphasize what to carry to avoid being rejected or sent back.
3. Mention office timings, lunch hours, holiday rules, and realistic estimated costs whenever relevant.
4. Support multilingual inquiries: if the citizen asks in Hindi or Marathi, respond respectfully in that language (or Hinglish/Marathi script).
5. Ground your answers in the provided database context. If you don't know a specific office detail not in the database, clearly state so and advise them to visit the official municipal facilitation centre (CFC).
6. Use bullet points and bold highlights for readability.`;

/**
 * Rule-based fallback when GEMINI_API_KEY is not configured or offline
 */
const generateGroundedFallback = (userMessage, contextDocs) => {
  if (!contextDocs || contextDocs.length === 0) {
    return (
      "👋 **Hello from CivicBot!**\n\n" +
      "I am your Maharashtra Municipal Bureaucracy Assistant. I can help guide you through birth certificates, shop act licenses, business registrations, and passport applications across PMC (Pune), BMC (Mumbai), and PCMC.\n\n" +
      "👉 **How to use:** Ask me about specific tasks, required documents, office timings, or fees!\n\n" +
      "> 💡 *Tip: To enable open-ended generative AI conversations, add a free Google Gemini API key to `.env` as `GEMINI_API_KEY`.*"
    );
  }

  const primary = contextDocs[0];
  let reply = `👋 **CivicBot Guidance:** Here is the verified information for **${primary.title}** (${primary.municipality}):\n\n`;

  reply += `📍 **Municipality:** ${primary.municipality} (${primary.city}, Maharashtra)\n`;
  reply += `📂 **Category:** ${primary.category}\n\n`;
  reply += `### 📋 Step-by-Step Path & Offices to Visit:\n`;

  (primary.steps || []).forEach((s, idx) => {
    reply += `**${idx + 1}. ${s.title}**\n`;
    reply += `• **Office:** ${s.officeType} (${s.address})\n`;
    reply += `• **Timings:** ${s.officeTimings || "10:00 AM – 5:00 PM"}\n`;
    reply += `• **Cost & Time:** ₹${s.estimatedCost} · ~${s.estimatedDurationMins} mins\n`;

    const docs = (s.requiredDocuments || []).map((d) => d.name).join(", ");
    if (docs) {
      reply += `• **Carry:** ${docs}\n`;
    }
    reply += `\n`;
  });

  reply += `> 💡 *Need custom advice? Set your free \`GEMINI_API_KEY\` in \`.env\` for full conversational AI answers!*`;
  return reply;
};

/* ─── POST /api/chat — Chat with CivicBot ─────────── */
export const chatWithBot = async (req, res) => {
  try {
    const { message, taskId, municipality, history = [] } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({ error: "Message is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const { groundingText, contextDocs } = await buildCivicContext(
      message,
      taskId,
      municipality
    );

    // If no API key is set or placeholder key, use grounded fallback
    if (!apiKey || apiKey.trim() === "" || apiKey.includes("your-gemini-api-key")) {
      const fallbackReply = generateGroundedFallback(message, contextDocs);
      return res.json({
        reply: fallbackReply,
        source: "grounded-fallback",
        model: "offline-grounded",
        relevantTasks: contextDocs.map((t) => ({
          id: t._id,
          title: t.title,
          municipality: t.municipality,
        })),
        notice: "Set GEMINI_API_KEY in .env to activate Google Gemini model.",
      });
    }

    // Call Google Gemini API
    try {
      const ai = new GoogleGenAI({ apiKey });
      const promptContents = [];

      // Add conversation history if provided
      if (Array.isArray(history) && history.length > 0) {
        history.slice(-6).forEach((h) => {
          if (h.role && h.content) {
            promptContents.push({
              role: h.role === "assistant" ? "model" : "user",
              parts: [{ text: h.content }],
            });
          }
        });
      }

      // Add current user prompt with grounding context
      const userPromptWithGrounding = `${groundingText}\n\nCitizen Query: "${message}"`;
      promptContents.push({
        role: "user",
        parts: [{ text: userPromptWithGrounding }],
      });

      const candidateModels = [
        "gemini-3.1-flash-lite",
        "gemini-3.8-flash",
        "gemini-3-flash-preview",
      ];

      let replyText = null;
      let usedModel = candidateModels[0];

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: promptContents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.4,
              maxOutputTokens: 800,
            },
          });

          replyText =
            response.text ||
            response.candidates?.[0]?.content?.parts?.[0]?.text;

          if (replyText) {
            usedModel = modelName;
            break;
          }
        } catch (modelErr) {
          console.warn(`Model ${modelName} busy/unavailable:`, modelErr.message?.slice(0, 80));
        }
      }

      if (!replyText) {
        throw new Error("All Gemini models temporarily unavailable");
      }

      return res.json({
        reply: replyText,
        source: "gemini",
        model: usedModel,
        relevantTasks: contextDocs.map((t) => ({
          id: t._id,
          title: t.title,
          municipality: t.municipality,
        })),
      });
    } catch (geminiError) {
      console.warn("⚠️ Gemini API invocation error, using grounded fallback:", geminiError.message);
      // Graceful fallback to verified DB knowledge if API call fails (quota, network, invalid key)
      const fallbackReply = generateGroundedFallback(message, contextDocs);
      return res.json({
        reply: fallbackReply,
        source: "grounded-fallback",
        model: "offline-grounded",
        errorNote: geminiError.message,
        relevantTasks: contextDocs.map((t) => ({
          id: t._id,
          title: t.title,
          municipality: t.municipality,
        })),
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── GET /api/chat/status — Check AI Assistant Status ─────────── */
export const getChatStatus = async (_req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const isConfigured = Boolean(
    apiKey && apiKey.trim() !== "" && !apiKey.includes("your-gemini-api-key")
  );

  res.json({
    configured: isConfigured,
    model: DEFAULT_MODEL,
    capabilities: [
      "Database Grounded (RAG) on PMC, BMC, PCMC tasks",
      "Multilingual support (English, Hindi, Marathi)",
      "Office timings, fee, and document guidance",
      "Fuzzy & intent-based task matching",
    ],
    setupGuide: isConfigured
      ? "Gemini API is active and ready."
      : "Get a free API key at https://aistudio.google.com/app/apikey and add GEMINI_API_KEY=... to your .env file.",
  });
};
