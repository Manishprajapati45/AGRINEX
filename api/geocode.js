export default async function handler(req, res) {
  const q = String(req.query?.q || "").trim().slice(0, 80);
  if (!q) {
    return res.status(400).json({ error: "Missing city name." });
  }

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&format=json`;
    const upstream = await fetch(url);
    if (!upstream.ok) {
      return res.status(502).json({ error: `Geocoding returned ${upstream.status}.` });
    }
    const data = await upstream.json();
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json(data);
  } catch (err) {
    console.error("Geocode proxy error:", err?.message || err);
    return res.status(502).json({ error: "Could not search location." });
  }
}
