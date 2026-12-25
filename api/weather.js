export default async function handler(req, res) {
  const lat = Number(req.query?.lat);
  const lon = Number(req.query?.lon);

  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    return res.status(400).json({ error: "Invalid latitude or longitude." });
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
      return res.status(502).json({ error: `Weather upstream returned ${upstream.status}.` });
    }
    const data = await upstream.json();
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json(data);
  } catch (err) {
    console.error("Weather proxy error:", err?.message || err);
    return res.status(502).json({ error: "Could not reach weather service." });
  }
}
