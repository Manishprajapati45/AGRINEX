import { GoogleGenAI } from "@google/genai";

const MODEL_NAME = "gemini-4-hydrogen";
const MODEL_FALLBACKS = ["gemini-4-hydrogen", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BASE64_LENGTH = 7 * 1024 * 1024;

function getApiKey() {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (!key || key === "your_gemini_api_key_here") return null;
  return key;
}

function extractJsonObject(rawText) {
  if (!rawText || typeof rawText !== "string") return null;
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Model did not return valid JSON");
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    return res.status(503).json({
      error: "GEMINI_API_KEY is not configured in Vercel Environment Variables.",
    });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const { imageBase64, mimeType, cropHint = "", language = "English" } = body;

  if (!imageBase64 || typeof imageBase64 !== "string") {
    return res.status(400).json({ error: "Missing image data." });
  }
  if (!ALLOWED_MIME.has(mimeType)) {
    return res.status(400).json({ error: "Unsupported image format. Please upload JPG, PNG, or WebP." });
  }
  if (imageBase64.length > MAX_BASE64_LENGTH) {
    return res.status(413).json({ error: "Image is too large. Please keep uploads under 5 MB." });
  }

  const langInstruction =
    language === "Hindi"
      ? "Write all text values in clear, simple Hindi (Devanagari script)."
      : language === "Hinglish"
        ? "Write all text values in simple, friendly Hinglish (Hindi written in English letters)."
        : "Write all text values in clear, simple English.";

  const prompt = `You are an expert agronomist and plant pathologist helping a farmer inside the AGRINEX smart farming app.
Analyze this uploaded photo of a crop, leaf, stem, fruit, or soil.${cropHint ? ` The farmer notes the crop/subject is: ${String(cropHint).slice(0, 80)}.` : ""}
If the image is NOT related to farming/plants/soil, set "isPlantRelated": false and explain briefly in "symptoms".

${langInstruction}

Return ONLY a valid JSON object (no markdown fences, no extra prose) with these exact keys:
{
  "isPlantRelated": true,
  "condition": "Short clear diagnosis name (e.g. Early Blight, Nitrogen Deficiency, Dry Soil, Healthy Leaf)",
  "severity": "None" | "Low" | "Moderate" | "High",
  "confidence": 85,
  "symptoms": "Concise 1-2 sentence description of what is visible in the photo.",
  "cause": "Likely root cause in 1 short sentence.",
  "solution": [
    "Practical step 1",
    "Practical step 2",
    "Practical step 3"
  ],
  "irrigationAdvice": "1 crisp sentence on how to adjust watering right now.",
  "prevention": "1 crisp sentence on preventing this in the future."
}`;

  try {
    const client = new GoogleGenAI({ apiKey });
    let interaction = null;
    let usedModel = MODEL_NAME;
    let lastErr = null;

    for (const candidate of MODEL_FALLBACKS) {
      try {
        interaction = await client.interactions.create({
          model: candidate,
          input: [
            { type: "text", text: prompt },
            { type: "image", data: imageBase64, mime_type: mimeType },
          ],
        });
        usedModel = candidate;
        break;
      } catch (err) {
        lastErr = err;
        const msg = String(err?.message || "");
        const isTransient = msg.includes("503") || msg.includes("429") || msg.toLowerCase().includes("high demand") || msg.toLowerCase().includes("unavailable");
        console.warn(`Model ${candidate} failed:`, msg.slice(0, 140));
        if (!isTransient) throw err;
      }
    }

    if (!interaction) throw lastErr || new Error("All AI models temporarily unavailable");

    const parsed = extractJsonObject(interaction.output_text);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Empty analysis response");
    }

    return res.status(200).json({
      model: usedModel,
      result: {
        isPlantRelated: parsed.isPlantRelated !== false,
        condition: String(parsed.condition || "Unknown Condition"),
        severity: ["None", "Low", "Moderate", "High"].includes(parsed.severity) ? parsed.severity : "Low",
        confidence: Math.min(99, Math.max(10, Number(parsed.confidence) || 75)),
        symptoms: String(parsed.symptoms || ""),
        cause: String(parsed.cause || ""),
        solution: Array.isArray(parsed.solution) ? parsed.solution.map(String).slice(0, 5) : [],
        irrigationAdvice: String(parsed.irrigationAdvice || ""),
        prevention: String(parsed.prevention || ""),
      },
    });
  } catch (err) {
    const msg = String(err?.message || err);
    console.error("Gemini analyze error:", msg);
    const isOverload = msg.includes("503") || msg.toLowerCase().includes("high demand") || msg.toLowerCase().includes("unavailable");
    return res.status(isOverload ? 503 : 502).json({
      error: isOverload
        ? "Gemini AI is temporarily busy (high demand). Please try again in a few seconds."
        : "AI analysis failed. Please verify your GEMINI_API_KEY in Vercel Environment Variables.",
    });
  }
}
