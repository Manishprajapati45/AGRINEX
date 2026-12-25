const MODEL_NAME = "gemini-4-hydrogen";

function getApiKey() {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (!key || key === "your_gemini_api_key_here") return null;
  return key;
}

export default function handler(_req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    configured: Boolean(getApiKey()),
    model: MODEL_NAME,
  });
}
