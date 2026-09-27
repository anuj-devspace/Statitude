import { GoogleGenAI } from "@google/genai";
import CivicTask from "../models/CivicTask.js";
import { CIVIC_SYNONYMS, FALLBACK_TASKS } from "./taskController.js";

const DEFAULT_MODEL = "gemini-2.5-flash";

/**
 * Builds system prompt and grounding context from database or fallback tasks
 */
const buildCivicContext = async (userMessage, taskId, municipality) => {
  let contextDocs = [];

  if (taskId) {
    try {
      const task = await CivicTask.findById(taskId).lean();
      if (task) contextDocs.push(task);
    } catch {
      // check fallback tasks
      const fb = FALLBACK_TASKS.find((t) => t._id.toString() === taskId);
      if (fb) contextDocs.push(fb);
    }
  }

  // If no task specified or to supplement context, search tasks
  if (contextDocs.length === 0) {
    const query = (userMessage || "").toLowerCase();
    let allTasks = [];
    try {
      allTasks = await CivicTask.find().lean();
    } catch (e) {}

    if (!allTasks || allTasks.length === 0) {
      allTasks = FALLBACK_TASKS;
    }

    if (municipality && municipality !== "ALL") {
      const targetMun = municipality.trim().toLowerCase();
      const filtered = allTasks.filter(
        (t) => t.municipality && t.municipality.toLowerCase() === targetMun
      );
      if (filtered.length > 0) allTasks = filtered;
    }

    // Score tasks based on keyword and synonym overlap
    const scored = allTasks.map((t) => {
      let score = 0;
      const text = `${t.title} ${(t.keywords || []).join(" ")} ${t.category}`.toLowerCase();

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
    contextDocs = scored.filter((s) => s.score > 0).slice(0, 2).map((s) => s.task);

    // If still no direct keyword overlap, provide the top municipal tasks as reference
    if (contextDocs.length === 0 && allTasks.length > 0) {
      contextDocs = allTasks.slice(0, 2);
    }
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
        const cost = s.estimatedCost ?? s.estimatedCostInRupees ?? 0;
        const days = s.estimatedDays ?? 1;
        groundingText += `  Step ${idx + 1}: ${s.title}\n`;
        groundingText += `    - Office: ${s.officeType} | Address: ${s.address}\n`;
        groundingText += `    - Timings: ${s.officeTimings || "10 AM - 5 PM"} | Holiday Notes: ${s.holidayNotes || "None"}\n`;
        groundingText += `    - Est. Cost: ₹${cost} | Duration: ${days} days\n`;
        groundingText += `    - Documents to Carry: ${docs || "None required"}\n`;
        const prereqs = s.dependsOnStepIds || s.dependsOn || [];
        if (prereqs.length > 0) {
          groundingText += `    - Depends on: ${prereqs.join(", ")}\n`;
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
const SYSTEM_INSTRUCTION = `You are CivicBot, an intelligent and empathetic AI assistant for Statitude — the Maharashtra Municipal Bureaucracy Visualizer.
Your mission is to help Indian citizens (specifically in PMC Pune, BMC Mumbai, PCMC Pimpri-Chinchwad, and across Maharashtra) navigate government offices, paperwork, licenses, and certificates with confidence.

Guiding Principles:
1. Be concise, direct, and structured. Citizens want actionable information, not bureaucratic jargon.
2. When answering about documents, emphasize what to carry to avoid being rejected or sent back.
3. Mention office timings, lunch hours, holiday rules, and realistic estimated costs whenever relevant.
4. Support multilingual inquiries: if the citizen asks in Hindi or Marathi, respond respectfully in that language (or Hinglish/Marathi script).
5. Ground your answers in the provided database context. If you don't know a specific office detail not in the database, clearly state so and advise them to visit the official municipal facilitation centre (CFC).
6. Use bullet points and bold highlights for readability.`;

/**
 * Intelligent rule-based civic knowledge responder
 */
const generateGroundedFallback = (userMessage, contextDocs) => {
  const q = (userMessage || "").toLowerCase().trim();

  // Detect language intent
  const isHindi = /[\u0900-\u097F]/.test(userMessage) || /\b(namaste|kya|kaise|kitna|chahiye|shulk|dastavej|batao|kripya)\b/i.test(userMessage);
  const isMarathi = /\b(namaskar|kiti|kuthe|ahe|pahije|dakhla|shikka|sangava|mahit|ahet)\b/i.test(userMessage);

  // 1. Fee / Cost / Agent / Facilitator Inquiry
  if (
    q.includes("fee") ||
    q.includes("cost") ||
    q.includes("agent") ||
    q.includes("charge") ||
    q.includes("paisa") ||
    q.includes("bribe") ||
    q.includes("shulk") ||
    q.includes("kharch")
  ) {
    if (isMarathi) {
      return (
        "⚖️ **शासकीय शुल्क आणि एजंट / दलाल चेतावणी (Statitude Anti-Facilitator Guidance):**\n\n" +
        "• **अधिकृत शुल्क:** बहुतांश महापालिका सेवांचे अधिकृत शुल्क ₹२० ते ₹५०० दरम्यान असते (उदा. जन्म दाखला ₹२०, गुमास्ता परवाना ₹२००–₹५००, उद्यम नोंदणी ₹० मोफत).\n" +
        "• **कोणत्याही खाजगी एजंटची गरज नाही:** कायद्यानुसार सर्व प्रक्रिया नागरिक स्वतः पूर्ण करू शकतात.\n" +
        "• **अधिकृत पावती (Challan/Receipt):** रोख खिडकीवर पैसे भरल्यानंतर संगणकीय पावती आवर्जून घ्या.\n" +
        "• **अतिरिक्त खर्च:** नोटरी (₹१००) आणि स्टॅम्प पेपर (₹१००) याव्यतिरिक्त कोणताही मध्यस्थ खर्च आवश्यक नाही."
      );
    }
    if (isHindi) {
      return (
        "⚖️ **सरकारी शुल्क और दलाल/एजेंट से सावधान (Statitude Anti-Facilitator Shield):**\n\n" +
        "• **सरकारी फीस:** नगर निगम की आधिकारिक फीस बहुत कम होती है (जन्म प्रमाण पत्र: ₹20, शॉप एक्ट/गुमास्ता: ₹200–₹500, उद्यम एमएसएमई: ₹0 मुफ्त)।\n" +
        "• **किसी एजेंट की आवश्यकता नहीं:** सभी प्रक्रियाएं आप स्वयं CFC काउंटर या 'आपले सरकार' पोर्टल पर कर सकते हैं।\n" +
        "• **पक्की रसीद अवश्य लें:** काउंटर पर भुगतान के बाद आधिकारिक कंप्यूटर रसीद अवश्य मांगें।\n" +
        "• **वास्तविक खर्च:** केवल स्टैम्प पेपर (₹100) व नोटरी (₹100) का अतिरिक्त खर्च होता है।"
      );
    }
    return (
      "⚖️ **Official Fees & Anti-Facilitator Shield:**\n\n" +
      "• **Government Fees:** Strictly standardized by the municipal corporation. For example: Birth Certificate: ₹20, Shop Act/Gumasta: ₹200–₹500, Udyam MSME: ₹0 (Completely Free on central portal).\n" +
      "• **No Middlemen Needed:** All procedures in PMC, BMC, and PCMC are designed for citizens to apply directly without touts or agents.\n" +
      "• **Official Receipt Mandatory:** Always insist on a printed government challan/counter receipt for any cash paid at Window 3.\n" +
      "• **True Out-of-Pocket:** Only legal stamp papers (₹100 denomination) and notary attestation (₹80–₹150) are legitimate side expenses."
    );
  }

  // 2. Saturday / Sunday / Office Timings / Lunch Break
  if (
    q.includes("saturday") ||
    q.includes("sunday") ||
    q.includes("timing") ||
    q.includes("holiday") ||
    q.includes("closed") ||
    q.includes("open") ||
    q.includes("lunch") ||
    q.includes("samay") ||
    q.includes("shaniwar") ||
    q.includes("raviwar")
  ) {
    if (isMarathi) {
      return (
        "⏰ **कार्यालयीन वेळा, शनिवार व सुट्ट्यांचे नियम (Maharashtra Municipal Rules):**\n\n" +
        "• **शनिवार नियम:** महाराष्ट्र शासनाच्या नियमानुसार **२रा आणि ४था शनिवार** सर्व महापालिका व वॉर्ड कार्यालये बंद असतात. **१ला, ३रा आणि ५वा शनिवार** कार्यालये सुरू असतात.\n" +
        "• **रविवार व सार्वजनिक सुट्ट्या:** पूर्णपणे बंद.\n" +
        "• **कार्यालयीन वेळ:** सकाळी १०:३० ते सायंकाळी ५:३०.\n" +
        "• **जेवणाची वेळ (Lunch Window):** दुपारी १:३० ते २:३० दरम्यान खिडक्या बंद असतात.\n" +
        "• **कॅश काउंटर:** बहुतांश वॉर्ड कार्यालयांत रोख खिडकी दुपारी ३:०० वाजता बंद होते. कृपया सकाळी ११:०० ते दुपारी १:०० दरम्यान भेट द्या."
      );
    }
    if (isHindi) {
      return (
        "⏰ **कार्यालय का समय, शनिवार और लंच ब्रेक नियम (Maharashtra Civic Rules):**\n\n" +
        "• **शनिवार का नियम:** महाराष्ट्र सरकार के नियमों के अनुसार **दूसरा और चौथा शनिवार (2nd & 4th Saturday)** सरकारी दफ्तर बंद रहते हैं। **पहले और तीसरे शनिवार** को दफ्तर खुले रहते हैं।\n" +
        "• **रविवार व राजपत्रित अवकाश:** बंद रहते हैं।\n" +
        "• **कार्य समय:** सुबह 10:30 बजे से शाम 5:00 बजे तक।\n" +
        "• **लंच ब्रेक:** दोपहर 1:30 से 2:30 बजे तक काउंटर बंद रहते हैं।\n" +
        "• **कैश काउंटर चेतावनी:** फीस जमा करने की खिड़की दोपहर 3:00 बजे बंद हो जाती है, इसलिए 11 AM से 1 PM के बीच पहुंचें।"
      );
    }
    return (
      "⏰ **Office Timings, Saturday & Lunch Hour Rules:**\n\n" +
      "• **The Saturday Rule:** Across Maharashtra municipal bodies (PMC, BMC, PCMC), offices are **CLOSED on the 2nd and 4th Saturdays**. They remain open on the 1st, 3rd, and 5th Saturdays.\n" +
      "• **Sundays & Public Holidays:** Completely closed.\n" +
      "• **Working Hours:** 10:30 AM to 5:00 PM (Monday to Friday).\n" +
      "• **Lunch Break Trap:** Counters pause between **1:30 PM and 2:30 PM**.\n" +
      "• **Cash Counter Cut-Off:** Cash and challan counters strictly shut at **3:00 PM** (2 hours before office closes). Arrive by 10:45 AM for fastest token processing."
    );
  }

  // 3. Step 1 / Documents / What to carry
  if (
    q.includes("step 1") ||
    q.includes("document") ||
    q.includes("carry") ||
    q.includes("xerox") ||
    q.includes("paper") ||
    q.includes("kagad") ||
    q.includes("dastavez") ||
    q.includes("kya le jaye")
  ) {
    const primary = contextDocs[0];
    const firstStep = primary?.steps?.[0];
    const docs = firstStep?.requiredDocuments?.map((d) => d.name).join(", ") || "Aadhaar Card, Address Proof, Passport Photos";

    return (
      `📋 **Pre-Flight Document Checklist for Step 1 (${primary?.title || "Civic Task"}):**\n\n` +
      `• **Step 1:** ${firstStep?.title || "Initial Application & Verification"}\n` +
      `• **Office:** ${firstStep?.officeType || "Ward Office / Facilitation Centre"} (${firstStep?.address || "Local Ward Office"})\n` +
      `• **Mandatory Documents to Carry:**\n` +
      `  1. ${docs}\n` +
      `  2. **Rule of 2 Xerox:** Always carry 2 self-attested photocopies of each original.\n` +
      `  3. **Passport Photos:** Keep 3 recent passport-size photos (white background).\n` +
      `• **Window Tip:** Do not laminate your documents before the officer checks the physical stamp!`
    );
  }

  // 4. Ward Office / Location / Where is it
  if (
    q.includes("where") ||
    q.includes("location") ||
    q.includes("ward office") ||
    q.includes("address") ||
    q.includes("kaha") ||
    q.includes("kuthe")
  ) {
    const primary = contextDocs[0];
    return (
      `📍 **Municipal Office Locations (${primary?.municipality || "Maharashtra"}):**\n\n` +
      `• **PMC (Pune):** Main Building, Shivajinagar, Pune 411005 (Near Pune Municipal Bus Stand) or your specific Regional Ward Office (Kasba Peth, Kothrud, Hadapsar).\n` +
      `• **BMC (Mumbai):** MCGM Headquarters, Fort, Mumbai 400001 or Ward Offices (G-South Parel, K-West Andheri, H-West Bandra).\n` +
      `• **PCMC (Pimpri-Chinchwad):** PCMC Main Administrative Building, Mumbai-Pune Road, Pimpri 411018.\n` +
      `• **Interactive Route:** Open any task in Statitude to launch 1-click turn-by-turn Google Maps navigation between all required counters.`
    );
  }

  // 5. Default Grounded Response from Active Tasks
  if (contextDocs && contextDocs.length > 0) {
    const primary = contextDocs[0];
    let reply = `Namaste! 🙏 **CivicBot Guidance:** Verified path for **${primary.title}** (${primary.municipality}):\n\n`;
    reply += `📍 **Jurisdiction:** ${primary.municipality} (${primary.city}, Maharashtra) · Category: ${primary.category}\n\n`;
    reply += `### 📋 Step-by-Step Path & Offices to Visit:\n`;

    (primary.steps || []).forEach((s, idx) => {
      const cost = s.estimatedCost ?? s.estimatedCostInRupees ?? 0;
      const days = s.estimatedDays ?? 1;
      reply += `**${idx + 1}. ${s.title}**\n`;
      reply += `• **Office:** ${s.officeType} (${s.address || "Ward Office"})\n`;
      reply += `• **Timings:** ${s.officeTimings || "10:00 AM – 5:00 PM"}\n`;
      reply += `• **Fee:** ₹${cost} · Est. Duration: ~${days} Day(s)\n`;

      const docs = (s.requiredDocuments || []).map((d) => d.name).join(", ");
      if (docs) {
        reply += `• **Carry:** ${docs}\n`;
      }
      reply += `\n`;
    });

    reply += `💡 *Tip: Ask me about "official fees", "Saturday timing", or "documents to carry"!*`;
    return reply;
  }

  return (
    "Namaste! 🙏 **Welcome to CivicBot!**\n\n" +
    "I am your Maharashtra Municipal Bureaucracy Assistant. I can guide you through birth certificates, shop act licenses, business registrations, and passport applications across PMC (Pune), BMC (Mumbai), and PCMC.\n\n" +
    "👉 **Try asking:**\n" +
    "• *What documents do I need for step 1?*\n" +
    "• *Are there official fees or agent charges?*\n" +
    "• *What if the office is closed on Saturday?*\n" +
    "• *Where is the ward office located?*"
  );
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

    // If no API key is set or placeholder key, use our intelligent grounded fallback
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
        "gemini-2.5-flash",
        "gemini-1.5-flash",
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
        throw new Error("Gemini model unavailable");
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
    console.error("Chat error:", err);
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
  });
};
