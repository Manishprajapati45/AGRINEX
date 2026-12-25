import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 8080;
const MODEL_NAME = "gemini-4-hydrogen";
const MODEL_FALLBACKS = ["gemini-4-hydrogen", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BASE64_LENGTH = 7 * 1024 * 1024; // ~5 MB binary

const app = express();
app.use(express.json({ limit: "10mb" }));

// Disable caching for local development so UI updates always appear immediately
app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  next();
});

// Simple per-IP rate limiter (20 AI scans / minute)
const rateMap = new Map();
function checkRateLimit(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const maxReqs = 20;
  const hits = (rateMap.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (hits.length >= maxReqs) return false;
  hits.push(now);
  rateMap.set(ip, hits);
  return true;
}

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

// Simple in-memory weather cache (5 min) to avoid Open-Meteo rate limits
const weatherCache = new Map();

app.get("/api/weather", async (req, res) => {
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    return res.status(400).json({ error: "Invalid latitude or longitude." });
  }

  const cacheKey = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  const cached = weatherCache.get(cacheKey);
  if (cached && Date.now() - cached.at < 5 * 60_000) {
    return res.json(cached.data);
  }

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&hourly=temperature_2m,precipitation_probability,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,et0_fao_evapotranspiration` +
      `&timezone=auto&forecast_days=7`;
    const upstream = await fetch(url);
    if (!upstream.ok) {
      const text = await upstream.text().catch(() => "");
      console.error("Open-Meteo forecast error:", upstream.status, text.slice(0, 200));
      return res.status(502).json({ error: `Weather upstream returned ${upstream.status}.` });
    }
    const data = await upstream.json();
    weatherCache.set(cacheKey, { at: Date.now(), data });
    return res.json(data);
  } catch (err) {
    console.error("Weather proxy error:", err?.message || err);
    return res.status(502).json({ error: "Could not reach weather service." });
  }
});

app.get("/api/geocode", async (req, res) => {
  const q = String(req.query.q || "").trim().slice(0, 80);
  if (!q) return res.status(400).json({ error: "Missing city name." });
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&format=json`;
    const upstream = await fetch(url);
    if (!upstream.ok) {
      return res.status(502).json({ error: `Geocoding returned ${upstream.status}.` });
    }
    const data = await upstream.json();
    return res.json(data);
  } catch (err) {
    console.error("Geocode proxy error:", err?.message || err);
    return res.status(502).json({ error: "Could not search location." });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    configured: Boolean(getApiKey()),
    model: MODEL_NAME,
  });
});

app.post("/api/analyze", async (req, res) => {
  const apiKey = getApiKey();
  if (!apiKey) {
    return res.status(503).json({
      error: "GEMINI_API_KEY is not configured yet. Create a .env file from .env.example, add your key, and restart the server.",
    });
  }

  if (!checkRateLimit(req.ip || "local")) {
    return res.status(429).json({
      error: "Too many scan requests. Please wait a minute and try again.",
    });
  }

  const { imageBase64, mimeType, cropHint = "", language = "English" } = req.body || {};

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

    return res.json({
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
        : "AI analysis failed. Please verify your GEMINI_API_KEY in .env and try again.",
    });
  }
});

// Serve static AGRINEX app files
app.use(express.static(__dirname));

app.listen(PORT, () => {
  const status = getApiKey() ? "READY (GEMINI_API_KEY loaded)" : "WAITING FOR GEMINI_API_KEY in .env";
  console.log(`AGRINEX server running at http://localhost:${PORT} — AI status: ${status}`);
});
