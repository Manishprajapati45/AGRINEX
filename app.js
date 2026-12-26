/* ==========================================================================
   AgriFlow — Farming & Irrigation App Template Logic
   State persists in localStorage. Replace DEFAULT_STATE / simulation tick
   with your backend API, MQTT broker, or IoT sensor feed.
   ========================================================================== */

(() => {
  const STORAGE_KEY = "agriflow_template_v1";
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const DEFAULT_STATE = {
    settings: {
      userName: "Farmer",
      farmName: "Green Valley Farm",
      location: "Nashik, India",
      lat: 19.9975,
      lon: 73.7898,
      tempUnit: "C",      // "C" | "F"
      volumeUnit: "L",    // "L" | "gal"
      areaUnit: "ha",     // "ha" | "ac"
      dailyBudgetL: 4500,
      autoMode: true,
      theme: "light",     // "light" | "dark"
      lang: "en"          // "en" | "hi" | "hinglish"
    },
    zones: [
      {
        id: "z-wheat",
        name: "North Wheat Field",
        crop: "Winter Wheat",
        type: "Sprinkler",
        areaHa: 2.4,
        moisture: 54,
        targetMoisture: 55,
        soilTempC: 19,
        flowRateLpm: 42,
        durationMin: 25,
        running: false,
        remainingSec: 0
      },
      {
        id: "z-orchard",
        name: "Drip Orchard Block A",
        crop: "Pomegranate",
        type: "Drip",
        areaHa: 1.6,
        moisture: 31,
        targetMoisture: 48,
        soilTempC: 23,
        flowRateLpm: 18,
        durationMin: 35,
        running: false,
        remainingSec: 0
      },
      {
        id: "z-greenhouse",
        name: "Greenhouse Tomatoes",
        crop: "Heirloom Tomato",
        type: "Micro-Drip",
        areaHa: 0.35,
        moisture: 68,
        targetMoisture: 65,
        soilTempC: 24,
        flowRateLpm: 12,
        durationMin: 15,
        running: false,
        remainingSec: 0
      },
      {
        id: "z-corn",
        name: "South Corn Plot",
        crop: "Sweet Corn",
        type: "Pivot",
        areaHa: 3.1,
        moisture: 39,
        targetMoisture: 52,
        soilTempC: 22,
        flowRateLpm: 55,
        durationMin: 30,
        running: false,
        remainingSec: 0
      }
    ],
    schedules: [
      {
        id: "s-1",
        zoneId: "z-orchard",
        time: "05:30",
        durationMin: 35,
        days: ["Mon", "Wed", "Fri", "Sun"],
        enabled: true
      },
      {
        id: "s-2",
        zoneId: "z-greenhouse",
        time: "06:15",
        durationMin: 15,
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        enabled: true
      },
      {
        id: "s-3",
        zoneId: "z-corn",
        time: "17:45",
        durationMin: 30,
        days: ["Tue", "Thu", "Sat"],
        enabled: true
      },
      {
        id: "s-4",
        zoneId: "z-wheat",
        time: "04:45",
        durationMin: 25,
        days: ["Mon", "Thu"],
        enabled: false
      }
    ],
    crops: [
      {
        id: "c-1",
        name: "Winter Wheat",
        field: "North Wheat Field",
        stage: "Tillering",
        soil: "Loamy Clay",
        areaHa: 2.4,
        idealMin: 45,
        idealMax: 65,
        planted: "2026-10-18",
        harvest: "2027-03-10",
        health: "Healthy",
        notes: "Nitrogen top-dressing completed."
      },
      {
        id: "c-2",
        name: "Pomegranate",
        field: "Drip Orchard Block A",
        stage: "Flowering",
        soil: "Sandy Loam",
        areaHa: 1.6,
        idealMin: 42,
        idealMax: 58,
        planted: "2024-06-12",
        harvest: "2027-01-25",
        health: "Needs Water",
        notes: "Below moisture threshold — schedule morning drip."
      },
      {
        id: "c-3",
        name: "Heirloom Tomato",
        field: "Greenhouse Tomatoes",
        stage: "Fruiting",
        soil: "Coco Coir Mix",
        areaHa: 0.35,
        idealMin: 58,
        idealMax: 74,
        planted: "2026-09-05",
        harvest: "2026-12-28",
        health: "Healthy",
        notes: "Ventilation set to 65% RH cap."
      },
      {
        id: "c-4",
        name: "Sweet Corn",
        field: "South Corn Plot",
        stage: "Vegetative",
        soil: "Silt Loam",
        areaHa: 3.1,
        idealMin: 48,
        idealMax: 66,
        planted: "2026-11-02",
        harvest: "2027-02-14",
        health: "Monitor",
        notes: "Watch ET0 loss during afternoon gusts."
      }
    ],
    weeklyWater: [
      { day: "Mon", usedL: 3420, rainMm: 0 },
      { day: "Tue", usedL: 2890, rainMm: 4 },
      { day: "Wed", usedL: 1650, rainMm: 12 },
      { day: "Thu", usedL: 3180, rainMm: 0 },
      { day: "Fri", usedL: 3560, rainMm: 0 },
      { day: "Sat", usedL: 2940, rainMm: 2 },
      { day: "Sun", usedL: 2410, rainMm: 0 }
    ],
    monthlyWater: [
      { month: "Jan", perHourL: 118, rainMm: 4 },
      { month: "Feb", perHourL: 126, rainMm: 0 },
      { month: "Mar", perHourL: 148, rainMm: 0 },
      { month: "Apr", perHourL: 172, rainMm: 0 },
      { month: "May", perHourL: 184, rainMm: 8 },
      { month: "Jun", perHourL: 132, rainMm: 62 },
      { month: "Jul", perHourL: 78, rainMm: 145 },
      { month: "Aug", perHourL: 86, rainMm: 120 },
      { month: "Sep", perHourL: 108, rainMm: 48 },
      { month: "Oct", perHourL: 138, rainMm: 14 },
      { month: "Nov", perHourL: 124, rainMm: 2 },
      { month: "Dec", perHourL: 119, rainMm: 0 }
    ],
    forecast: [
      { day: "Today", icon: "sun", highC: 28, lowC: 15, rainChance: 10 },
      { day: "Tue", icon: "partly", highC: 27, lowC: 15, rainChance: 20 },
      { day: "Wed", icon: "rain", highC: 23, lowC: 14, rainChance: 75 },
      { day: "Thu", icon: "rain", highC: 22, lowC: 13, rainChance: 60 },
      { day: "Fri", icon: "partly", highC: 25, lowC: 14, rainChance: 15 },
      { day: "Sat", icon: "sun", highC: 27, lowC: 15, rainChance: 5 },
      { day: "Sun", icon: "sun", highC: 29, lowC: 16, rainChance: 10 }
    ],
    alerts: [
      {
        id: "a-1",
        severity: "danger",
        title: "Low Soil Moisture — Drip Orchard Block A",
        detail: "Moisture dropped to 31%, well below the 48% target threshold.",
        time: "12 min ago",
        acknowledged: false
      },
      {
        id: "a-2",
        severity: "warn",
        title: "South Corn Plot Approaching Threshold",
        detail: "Current moisture is 39%. Evening pivot cycle is queued for 17:45.",
        time: "1 hr ago",
        acknowledged: false
      },
      {
        id: "a-3",
        severity: "info",
        title: "Rain Forecast Advisory (Wed–Thu)",
        detail: "Expected 14–18 mm rainfall. Auto-mode can skip non-greenhouse runs.",
        time: "3 hr ago",
        acknowledged: false
      }
    ]
  };

  let state = loadState();
  let currentView = "overview";
  let cropFilter = "All";
  let helpLang = "en"; // "en" | "hi" (Easy English / Simple Hinglish)

  // Live Weather State (Open-Meteo — Free, No API Key Required)
  let liveWeather = {
    isLive: false,
    loading: false,
    error: "",
    updatedAt: "",
    currentTempC: 27,
    humidity: 62,
    windKmh: 11,
    uvIndex: 6,
    et0Mm: 4.6,
    rainChance: 10,
    condLabel: "Clear & Sunny",
    icon: "sun",
    hourly: []
  };

  function mapWmoCode(code) {
    if (code === 0) return { label: "Clear Sky", icon: "sun" };
    if (code === 1 || code === 2) return { label: "Partly Cloudy", icon: "partly" };
    if (code === 3) return { label: "Overcast", icon: "partly" };
    if (code === 45 || code === 48) return { label: "Foggy", icon: "partly" };
    if (code >= 51 && code <= 57) return { label: "Light Drizzle", icon: "rain" };
    if (code >= 61 && code <= 67) return { label: "Rain", icon: "rain" };
    if (code >= 71 && code <= 77) return { label: "Snow / Cold", icon: "partly" };
    if (code >= 80 && code <= 82) return { label: "Rain Showers", icon: "rain" };
    if (code >= 95) return { label: "Thunderstorm", icon: "rain" };
    return { label: "Partly Cloudy", icon: "partly" };
  }

  async function fetchLiveWeather(lat = state.settings.lat, lon = state.settings.lon, locationLabel = "") {
    const nLat = Number(lat);
    const nLon = Number(lon);
    if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return;
    liveWeather.loading = true;
    liveWeather.error = "";
    if (currentView === "weather") render();

    try {
      // Proxy through our own backend first (zero CORS / ad-blocker issues + 5-min cache)
      const url = `/api/weather?lat=${encodeURIComponent(nLat)}&lon=${encodeURIComponent(nLon)}`;

      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Weather API error (${res.status})`);
      }
      const data = await res.json();

      if (locationLabel) {
        state.settings.location = locationLabel;
      }
      state.settings.lat = nLat;
      state.settings.lon = nLon;

      const cur = data.current || {};
      const daily = data.daily || {};
      const hr = data.hourly || {};
      const wmo = mapWmoCode(cur.weather_code ?? 0);

      // Update 7-day forecast in state
      if (Array.isArray(daily.time) && daily.time.length) {
        state.forecast = daily.time.slice(0, 7).map((isoDate, i) => {
          const dWmo = mapWmoCode(daily.weather_code?.[i] ?? 0);
          const dayName = i === 0
            ? "Today"
            : new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", { weekday: "short" });
          return {
            day: dayName,
            icon: dWmo.icon,
            highC: Math.round(daily.temperature_2m_max?.[i] ?? 28),
            lowC: Math.round(daily.temperature_2m_min?.[i] ?? 16),
            rainChance: Math.round(daily.precipitation_probability_max?.[i] ?? 0)
          };
        });
      }

      // Build next 12 hours starting from current hour
      const nowTime = cur.time ? cur.time.slice(0, 13) : "";
      let startIdx = 0;
      if (Array.isArray(hr.time) && nowTime) {
        const found = hr.time.findIndex((t) => t.slice(0, 13) === nowTime);
        if (found >= 0) startIdx = found;
      }
      const hourlyList = [];
      if (Array.isArray(hr.time)) {
        for (let i = 0; i < 12 && startIdx + i < hr.time.length; i++) {
          const idx = startIdx + i;
          const dt = new Date(hr.time[idx]);
          const hWmo = mapWmoCode(hr.weather_code?.[idx] ?? 0);
          hourlyList.push({
            time: i === 0 ? "Now" : dt.toLocaleTimeString("en-US", { hour: "numeric", hour12: true }),
            icon: hWmo.icon,
            tempC: Math.round(hr.temperature_2m?.[idx] ?? cur.temperature_2m ?? 26),
            rain: Math.round(hr.precipitation_probability?.[idx] ?? 0)
          });
        }
      }

      const et0Raw = Number(daily.et0_fao_evapotranspiration?.[0]);
      liveWeather = {
        isLive: true,
        loading: false,
        error: "",
        updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        currentTempC: Math.round(cur.temperature_2m ?? state.forecast[0]?.highC ?? 27),
        humidity: Math.round(cur.relative_humidity_2m ?? 60),
        windKmh: Math.round(cur.wind_speed_10m ?? 10),
        uvIndex: Number((daily.uv_index_max?.[0] ?? 5).toFixed(1)),
        et0Mm: Number.isFinite(et0Raw) ? Number(et0Raw.toFixed(1)) : 4.5,
        rainChance: Math.round(daily.precipitation_probability_max?.[0] ?? 0),
        condLabel: wmo.label,
        icon: wmo.icon,
        hourly: hourlyList
      };

      // Update rain advisory alert dynamically if upcoming rain >= 50%
      const rainDay = state.forecast.find((d, i) => i > 0 && d.rainChance >= 50);
      if (rainDay) {
        const existing = state.alerts.find((a) => a.id === "a-3");
        const title = `Rain Expected (${rainDay.day})`;
        const detail = `${rainDay.rainChance}% chance of rain in ${state.settings.location}. Auto-Mode can pause outdoor irrigation.`;
        if (existing) {
          existing.title = title;
          existing.detail = detail;
          existing.time = "Live forecast";
        }
      }

      saveState();
    } catch (err) {
      liveWeather.loading = false;
      liveWeather.error = err?.message || "Could not load live weather.";
    }

    if (currentView === "weather" || currentView === "overview") {
      render();
    }
  }

  async function searchWeatherCity(query) {
    const clean = String(query || "").trim();
    if (!clean) {
      showToast("Enter a city or village name");
      return;
    }
    liveWeather.loading = true;
    liveWeather.error = "";
    if (currentView === "weather") render();

    try {
      const geoUrl = `/api/geocode?q=${encodeURIComponent(clean)}`;
      const res = await fetch(geoUrl, { cache: "no-store" });
      if (!res.ok) throw new Error("Location lookup failed");
      const data = await res.json();
      const place = data.results?.[0];
      if (!place) {
        liveWeather.loading = false;
        liveWeather.error = `Location "${clean}" not found. Try a nearby city name.`;
        render();
        return;
      }
      const label = [place.name, place.admin1 || place.country].filter(Boolean).join(", ");
      await fetchLiveWeather(place.latitude, place.longitude, label);
      showToast(`Weather updated for ${place.name}`);
    } catch (err) {
      liveWeather.loading = false;
      liveWeather.error = err?.message || "Could not search location.";
      render();
    }
  }

  function useGpsLocation() {
    if (!navigator.geolocation) {
      showToast("GPS is not supported on this browser");
      return;
    }
    liveWeather.loading = true;
    liveWeather.error = "";
    if (currentView === "weather") render();

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        let label = `${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)}`;
        try {
          const rev = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`
          );
          if (rev.ok) {
            const info = await rev.json();
            const city = info.city || info.locality || info.principalSubdivision;
            if (city) label = [city, info.principalSubdivision && info.principalSubdivision !== city ? info.principalSubdivision : info.countryName].filter(Boolean).join(", ");
          }
        } catch {
          // Keep coordinate label fallback
        }
        await fetchLiveWeather(coords.latitude, coords.longitude, label);
        showToast(`GPS weather loaded (${label})`);
      },
      () => {
        liveWeather.loading = false;
        liveWeather.error = "Location permission denied. Search your city above instead.";
        render();
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }

  // Client-side demo auth state (replace with Firebase / Supabase Auth for production)
  const AUTH_STORAGE_KEY = "agrinex_auth_v1";
  let authMode = "signin"; // "signin" | "signup"

  function loadAuthSession() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveAuthSession(session, remember = true) {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      if (session) {
        const store = remember ? localStorage : sessionStorage;
        store.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
      }
    } catch {
      // Ignore storage failures
    }
  }

  let authSession = loadAuthSession();

  function syncThemeIcons() {
    const isDark = state.settings.theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    const sunSvg = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`;
    const moonSvg = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
    const authIcon = document.getElementById("authThemeIcon");
    if (authIcon) authIcon.innerHTML = isDark ? sunSvg : moonSvg;
  }

  function applyAuthVisibility() {
    const authScreen = document.getElementById("authScreen");
    const signedIn = Boolean(authSession);
    document.body.classList.toggle("auth-locked", !signedIn);
    if (authScreen) authScreen.hidden = signedIn;
    syncThemeIcons();
    if (!signedIn) startCropFieldAnimation();
    else stopCropFieldAnimation();
  }

  function setAuthMode(mode) {
    authMode = mode;
    document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
      const active = btn.dataset.authMode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const extra = document.getElementById("signupOnlyFields");
    const opts = document.getElementById("signinOptionsRow");
    const submitBtn = document.getElementById("authSubmitBtn");
    const err = document.getElementById("authError");
    if (extra) extra.hidden = mode !== "signup";
    if (opts) opts.hidden = mode !== "signin";
    if (submitBtn) submitBtn.textContent = mode === "signup" ? "Create Account" : "Sign In to AGRINEX";
    if (err) err.hidden = true;
  }

  function showAuthError(msg) {
    const err = document.getElementById("authError");
    if (!err) return;
    err.textContent = msg;
    err.hidden = false;
  }

  function signOut() {
    authSession = null;
    saveAuthSession(null);
    applyAuthVisibility();
    showToast("Signed out");
  }

  // AI Scan transient state (history is persisted in localStorage)
  const AI_HISTORY_KEY = "agrinex_ai_scans_v1";
  let aiStatus = { state: "checking", model: "gemini-4-hydrogen", message: "Checking AI..." };
  let aiSelectedImage = null; // { dataUrl, base64, mimeType, name }
  let aiCropHint = "";
  let aiLanguage = "English";
  let aiAnalyzing = false;
  let aiResult = null;
  let aiError = "";
  let aiHistory = loadAiHistory();

  function loadAiHistory() {
    try {
      const raw = localStorage.getItem(AI_HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveAiHistory() {
    try {
      localStorage.setItem(AI_HISTORY_KEY, JSON.stringify(aiHistory.slice(0, 8)));
    } catch {
      // Ignore storage quota overflow if thumbnails are large
    }
  }

  async function checkAiHealth() {
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (!res.ok) throw new Error("Offline");
      const data = await res.json();
      if (data.configured) {
        aiStatus = { state: "ready", model: data.model || "gemini-4-hydrogen", message: "AI Ready" };
      } else {
        aiStatus = { state: "missing", model: data.model || "gemini-4-hydrogen", message: "AI Unavailable" };
      }
    } catch {
      aiStatus = { state: "offline", model: "gemini-4-hydrogen", message: "Offline" };
    }
    if (currentView === "ai-scan") render();
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image file"));
        img.onload = () => {
          const maxDim = 1024;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
          const base64 = dataUrl.split(",")[1];
          // Tiny thumbnail for localStorage scan history
          const tScale = Math.min(1, 140 / Math.max(img.width, img.height));
          const tCanvas = document.createElement("canvas");
          tCanvas.width = Math.max(1, Math.round(img.width * tScale));
          tCanvas.height = Math.max(1, Math.round(img.height * tScale));
          tCanvas.getContext("2d").drawImage(img, 0, 0, tCanvas.width, tCanvas.height);
          const thumbUrl = tCanvas.toDataURL("image/jpeg", 0.7);
          resolve({ dataUrl, thumbUrl, base64, mimeType: "image/jpeg", name: file.name || "crop.jpg" });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function runAiScan() {
    if (!aiSelectedImage || aiAnalyzing) return;
    aiAnalyzing = true;
    aiError = "";
    render();
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: aiSelectedImage.base64,
          mimeType: aiSelectedImage.mimeType,
          cropHint: aiCropHint,
          language: aiLanguage,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Server error (${res.status})`);
      }
      aiResult = data.result;
      aiHistory.unshift({
        id: `scan-${Date.now()}`,
        at: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
        cropHint: aiCropHint,
        thumbUrl: aiSelectedImage.thumbUrl,
        result: data.result,
      });
      aiHistory = aiHistory.slice(0, 8);
      saveAiHistory();
      showToast("AI analysis complete");
    } catch (err) {
      aiError = err.message || "Could not analyze image.";
    } finally {
      aiAnalyzing = false;
      render();
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const mergedSettings = { ...clone(DEFAULT_STATE.settings), ...(parsed.settings || {}) };
      if (!mergedSettings.userName || /^manish(\s+(kumar|prajapati))?$/i.test(String(mergedSettings.userName).trim())) {
        mergedSettings.userName = "Farmer";
      }
      if (!["en", "hi", "hinglish"].includes(mergedSettings.lang)) {
        mergedSettings.lang = "en";
      }
      return {
        ...clone(DEFAULT_STATE),
        ...parsed,
        settings: mergedSettings,
        monthlyWater: Array.isArray(parsed.monthlyWater) && parsed.monthlyWater.length
          ? parsed.monthlyWater
          : clone(DEFAULT_STATE.monthlyWater)
      };
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }

  /* ------------------------------------------------------------------
     Internationalization (English / हिन्दी / Hinglish)
     ------------------------------------------------------------------ */
  const I18N = {
    en: {
      lang_btn: "हिं",
      lang_name: "English",
      default_farmer: "Farmer",
      // Auth
      auth_tagline: "Smart Farming, Weather & AI Crop Care",
      auth_signin: "Sign In",
      auth_signup: "Create Account",
      auth_full_name: "Full Name",
      auth_farm_name: "Farm Name",
      auth_contact: "Email or Phone Number",
      auth_password: "Password",
      auth_remember: "Keep me signed in",
      auth_forgot: "Forgot password?",
      auth_submit_in: "Sign In to AGRINEX",
      auth_submit_up: "Create Account",
      auth_or: "or",
      auth_demo: "Continue as Demo Farmer",
      // Nav & Dock
      nav_overview: "Overview",
      nav_weather: "Weather",
      nav_ai_scan: "AI Scan",
      nav_schedules: "Schedules",
      nav_crops: "Crops & Fields",
      nav_help: "Help",
      nav_profile: "Profile",
      dock_home: "Home",
      dock_weather: "Weather",
      dock_ai_scan: "AI Scan",
      dock_schedule: "Schedule",
      dock_profile: "Profile",
      // Header actions
      day: "Day",
      dark: "Dark",
      new_schedule: "New Schedule",
      clear_scan: "Clear Scan",
      add_zone: "Add Zone",
      add_crop: "Add Crop",
      clear_alerts: "Clear Alerts",
      reset_demo: "Reset Demo",
      open_ai_scan: "AI Scan",
      // Page Titles / Subtitles
      title_ai_scan: "AI Crop Scan",
      sub_ai_scan: "Upload crop, leaf, or soil photo for condition & solution",
      title_irrigation: "Irrigation Control",
      sub_irrigation: "Manage valves, moisture thresholds & watering timers",
      title_schedules: "Watering Schedules",
      sub_schedules: "Automated irrigation programs by day and zone",
      title_crops: "Crops & Fields",
      sub_crops: "Track planting dates, growth stages & moisture bands",
      title_weather: "Weather",
      sub_weather_live: "Live forecast",
      title_help: "Help & Guide",
      sub_help: "How to use AGRINEX in simple words",
      title_profile: "Profile",
      sub_profile: "Account, farm details, units & preferences",
      // Pump card
      pump_idle: "Main Pump Idle",
      pump_running_suffix: "Running",
      // Home / Overview
      weather_forecast: "Weather Forecast",
      soil_temperature: "Soil Temperature",
      seven_day_forecast: "7-Day Forecast",
      live_weather: "Live Weather",
      weather: "Weather",
      et0_loss: "ET0 Loss",
      budget: "Budget",
      rain: "rain",
      low: "Low",
      demand_high: "High crop demand",
      demand_low: "Low crop demand",
      demand_mod: "Moderate crop demand",
      field_hydration: "Field Hydration",
      avg_soil_moisture: "Avg. Soil Moisture",
      moisture: "Moisture",
      target_avg: "Target Avg",
      balanced: "Balanced",
      consumption_trend: "Consumption Trend",
      monthly_water_usage: "Monthly Water Usage",
      water_need: "Water Need",
      usage_hr: "Usage / hr",
      rainfall: "Rainfall",
      budget_hr: "Budget / hr",
      irrigation_guide: "Irrigation Guide",
      irrigation_zone: "Irrigation Zone",
      all_controls: "All Controls",
      no_water_needed: "No Water Needed",
      watering_active: "Watering Active",
      water_needed_now: "Water Needed Now",
      water_needed_soon: "Water Needed Soon",
      need_water_q: "Need Water?",
      when_q: "When?",
      duration: "Duration",
      yes: "Yes",
      no: "No",
      now: "Now",
      running: "Running",
      stop_watering: "Stop Watering",
      start_watering_2hr: "Start Watering (2 hr)",
      open_controls: "Open Controls",
      change_time: "Change Time",
      automation: "Automation",
      upcoming_schedules: "Upcoming Schedules",
      manage: "Manage",
      daily: "Daily",
      // Weather View
      search_city_ph: "Search city or village...",
      search: "Search",
      use_gps: "Use GPS",
      refresh: "Refresh",
      updating: "Updating...",
      live: "Live",
      sample_data: "Sample Data",
      humidity: "Humidity",
      wind: "Wind",
      rain_chance: "Rain Chance",
      uv_index: "UV Index",
      hourly_forecast: "Hourly Forecast",
      hourly_sub: "Temperature & rain probability for upcoming hours",
      weather_alerts: "Weather Alerts",
      alerts_sub: "Rain advisories and field threshold warnings",
      clear_acknowledged: "Clear Acknowledged",
      acknowledge: "Acknowledge",
      done: "Done",
      // AI Scan View
      upload_photo_title: "Upload Crop / Soil Photo",
      upload_photo_sub: "JPG, PNG, or WebP · Auto-compressed for fast upload",
      tap_to_upload: "Tap to take photo or upload",
      upload_hint: "Best results: close-up leaf, stem, fruit, or soil in daylight",
      crop_subject: "Crop / Subject (Optional)",
      crop_subject_ph: "e.g. Tomato leaf, Wheat",
      response_lang: "Response Language",
      change_photo: "Change Photo",
      choose_photo: "Choose Photo",
      analyze_ai: "Analyze with AI",
      analyzing: "Analyzing...",
      ai_diag_title: "AI Diagnosis & Solution",
      ai_diag_sub: "Instant analysis of condition, cause & practical steps",
      confidence: "Confidence",
      healthy: "Healthy",
      severity: "Severity",
      symptoms_obs: "Symptoms Observed",
      likely_cause: "Likely Cause",
      rec_solution: "Recommended Solution",
      irr_advice: "Irrigation Advice",
      prevention: "Prevention",
      ai_disclaimer: "Note: AI suggestions are guidance only. Confirm severe crop diseases or chemical treatments with a local agronomist.",
      upload_start: "Upload a photo to get started",
      upload_start_sub: "Select a clear crop, leaf, fruit, or soil photo for instant condition & solution suggestions.",
      ai_temp_unavail: "AI crop analysis is temporarily unavailable. Please try again shortly.",
      recent_scans: "Recent Scans",
      recent_scans_sub: "Saved locally on this device",
      clear_history: "Clear History",
      no_scans_yet: "No scans yet",
      no_scans_sub: "Completed photo analyses will appear here.",
      // Profile View
      profile_title: "Profile & Preferences",
      profile_sub: "Changes save automatically and update all readouts immediately.",
      app_language: "App Language",
      your_name: "Your Name (shown in header)",
      farm_name: "Farm Name",
      location_sector: "Location / Sector",
      temp_unit: "Temperature Unit",
      vol_unit: "Water Volume Unit",
      area_unit: "Field Area Unit",
      daily_budget: "Daily Water Budget (Liters)",
      auto_mode_title: "Auto-Mode (Rain Skip)",
      auto_mode_sub: "Pause outdoor irrigation schedules automatically during rain advisories.",
      sign_out: "Sign Out",
      reset_demo_data: "Reset Demo Data",
      save_profile: "Save Profile",
      help_quick_links: "Help & Quick Links",
      help_quick_sub: "Need help using AGRINEX? Open the simple guide or jump right into a section:",
      open_help_guide: "Open Help Guide",
      open_crops: "Open Crops & Fields",
      open_weather: "Open Weather",
      open_ai_scan: "Open AI Scan"
    },
    hi: {
      lang_btn: "EN",
      lang_name: "हिन्दी",
      default_farmer: "किसान",
      auth_tagline: "स्मार्ट खेती, मौसम और AI फसल देखभाल",
      auth_signin: "साइन इन",
      auth_signup: "नया खाता बनाएं",
      auth_full_name: "पूरा नाम",
      auth_farm_name: "खेत का नाम",
      auth_contact: "ईमेल या मोबाइल नंबर",
      auth_password: "पासवर्ड",
      auth_remember: "लॉग इन रखें",
      auth_forgot: "पासवर्ड भूल गए?",
      auth_submit_in: "AGRINEX में लॉग इन करें",
      auth_submit_up: "खाता बनाएं",
      auth_or: "या",
      auth_demo: "डेमो किसान के रूप में जारी रखें",
      nav_overview: "होम",
      nav_weather: "मौसम",
      nav_ai_scan: "AI स्कैन",
      nav_schedules: "शेड्यूल",
      nav_crops: "फसल व खेत",
      nav_help: "मदद",
      nav_profile: "प्रोफाइल",
      dock_home: "होम",
      dock_weather: "मौसम",
      dock_ai_scan: "AI स्कैन",
      dock_schedule: "शेड्यूल",
      dock_profile: "प्रोफाइल",
      day: "दिन",
      dark: "डार्क",
      new_schedule: "नया शेड्यूल",
      clear_scan: "स्कैन साफ करें",
      add_zone: "ज़ोन जोड़ें",
      add_crop: "फसल जोड़ें",
      clear_alerts: "अलर्ट हटाएं",
      reset_demo: "रीसेट",
      open_ai_scan: "AI स्कैन",
      title_ai_scan: "AI फसल स्कैन",
      sub_ai_scan: "फसल, पत्ती या मिट्टी की फोटो अपलोड करें",
      title_irrigation: "सिंचाई नियंत्रण",
      sub_irrigation: "वाल्व, नमी सीमा और टाइमर मैनेज करें",
      title_schedules: "सिंचाई शेड्यूल",
      sub_schedules: "दिन और ज़ोन के अनुसार ऑटो सिंचाई",
      title_crops: "फसल व खेत",
      sub_crops: "बुवाई तारीख, अवस्था और नमी की जानकारी",
      title_weather: "मौसम",
      sub_weather_live: "लाइव पूर्वानुमान",
      title_help: "मदद व गाइड",
      sub_help: "आसान शब्दों में AGRINEX इस्तेमाल करना सीखें",
      title_profile: "प्रोफाइल",
      sub_profile: "खाता, खेत का विवरण, यूनिट और भाषा",
      pump_idle: "मुख्य पंप बंद है",
      pump_running_suffix: "चालू",
      weather_forecast: "मौसम पूर्वानुमान",
      soil_temperature: "मिट्टी का तापमान",
      seven_day_forecast: "7-दिन का मौसम",
      live_weather: "लाइव मौसम",
      weather: "मौसम",
      et0_loss: "वाष्पीकरण (ET0)",
      budget: "जल बजट",
      rain: "बारिश",
      low: "न्यूनतम",
      demand_high: "पानी की अधिक मांग",
      demand_low: "पानी की कम मांग",
      demand_mod: "सामान्य मांग",
      field_hydration: "खेत की नमी",
      avg_soil_moisture: "औसत मिट्टी नमी",
      moisture: "नमी",
      target_avg: "लक्ष्य औसत",
      balanced: "संतुलित",
      consumption_trend: "जल उपयोग ट्रेंड",
      monthly_water_usage: "मासिक जल उपयोग",
      water_need: "पानी की जरूरत",
      usage_hr: "उपयोग / घंटा",
      rainfall: "वर्षा",
      budget_hr: "बजट / घंटा",
      irrigation_guide: "सिंचाई गाइड",
      irrigation_zone: "सिंचाई ज़ोन",
      all_controls: "सभी नियंत्रण",
      no_water_needed: "पानी की जरूरत नहीं",
      watering_active: "सिंचाई चालू है",
      water_needed_now: "अभी पानी दें",
      water_needed_soon: "जल्द पानी दें",
      need_water_q: "पानी चाहिए?",
      when_q: "कब दें?",
      duration: "समय",
      yes: "हाँ",
      no: "नहीं",
      now: "अभी",
      running: "चालू",
      stop_watering: "पानी बंद करें",
      start_watering_2hr: "पानी चालू करें (2 घंटे)",
      open_controls: "कंट्रोल खोलें",
      change_time: "समय बदलें",
      automation: "ऑटोमेशन",
      upcoming_schedules: "आगामी शेड्यूल",
      manage: "मैनेज करें",
      daily: "रोज़ाना",
      search_city_ph: "शहर या गाँव खोजें...",
      search: "खोजें",
      use_gps: "GPS लोकेशन",
      refresh: "रिफ्रेश",
      updating: "अपडेट हो रहा...",
      live: "लाइव",
      sample_data: "सैंपल डेटा",
      humidity: "नमी (Humidity)",
      wind: "हवा",
      rain_chance: "बारिश संभावना",
      uv_index: "UV इंडेक्स",
      hourly_forecast: "प्रति घंटा मौसम",
      hourly_sub: "आने वाले घंटों का तापमान और बारिश संभावना",
      weather_alerts: "मौसम अलर्ट",
      alerts_sub: "बारिश की चेतावनी और खेत के सुझाव",
      clear_acknowledged: "हटाएं",
      acknowledge: "ठीक है",
      done: "पूर्ण",
      upload_photo_title: "फसल / मिट्टी की फोटो अपलोड करें",
      upload_photo_sub: "JPG, PNG या WebP · तेज़ अपलोड के लिए ऑटो-कंप्रेस",
      tap_to_upload: "फोटो खींचें या अपलोड करें",
      upload_hint: "बेहतर परिणाम: दिन की रोशनी में पत्ती, फल या मिट्टी की साफ फोटो लें",
      crop_subject: "फसल का नाम (वैकल्पिक)",
      crop_subject_ph: "जैसे: टमाटर, गेहूँ",
      response_lang: "जवाब की भाषा",
      change_photo: "फोटो बदलें",
      choose_photo: "फोटो चुनें",
      analyze_ai: "AI से जांचें",
      analyzing: "जांच हो रही है...",
      ai_diag_title: "AI रिपोर्ट और उपाय",
      ai_diag_sub: "बीमारी, कारण और आसान समाधान की तुरंत जानकारी",
      confidence: "सटीकता",
      healthy: "स्वस्थ",
      severity: "गंभीरता",
      symptoms_obs: "दिखे गए लक्षण",
      likely_cause: "संभावित कारण",
      rec_solution: "सुझाया गया उपाय",
      irr_advice: "सिंचाई सलाह",
      prevention: "बचाव के उपाय",
      ai_disclaimer: "नोट: AI सुझाव केवल मार्गदर्शन के लिए हैं। गंभीर बीमारी या दवा के लिए स्थानीय कृषि विशेषज्ञ से सलाह लें।",
      upload_start: "शुरू करने के लिए फोटो अपलोड करें",
      upload_start_sub: "तुरंत रिपोर्ट और समाधान पाने के लिए फसल, पत्ती या मिट्टी की साफ फोटो चुनें।",
      ai_temp_unavail: "AI सेवा अभी अस्थायी रूप से उपलब्ध नहीं है। थोड़ी देर में पुनः प्रयास करें।",
      recent_scans: "पिछले स्कैन",
      recent_scans_sub: "इस डिवाइस पर सुरक्षित",
      clear_history: "इतिहास साफ करें",
      no_scans_yet: "अभी कोई स्कैन नहीं",
      no_scans_sub: "जांची गई फोटो यहाँ दिखाई देंगी।",
      profile_title: "प्रोफाइल और भाषा",
      profile_sub: "बदलाव अपने आप सेव हो जाते हैं।",
      app_language: "ऐप की भाषा (Language)",
      your_name: "आपका नाम (हेडर में दिखेगा)",
      farm_name: "खेत का नाम",
      location_sector: "स्थान / गाँव",
      temp_unit: "तापमान इकाई",
      vol_unit: "पानी की इकाई",
      area_unit: "क्षेत्रफल इकाई",
      daily_budget: "दैनिक जल बजट (लीटर)",
      auto_mode_title: "ऑटो-मोड (बारिश रोक)",
      auto_mode_sub: "बारिश की संभावना होने पर बाहरी सिंचाई शेड्यूल अपने आप रोकें।",
      sign_out: "लॉग आउट",
      reset_demo_data: "डेटा रीसेट करें",
      save_profile: "प्रोफाइल सेव करें",
      help_quick_links: "मदद और शॉर्टकट",
      help_quick_sub: "ऐप सीखने के लिए मदद गाइड खोलें या सीधे किसी सेक्शन पर जाएं:",
      open_help_guide: "मदद गाइड खोलें",
      open_crops: "फसल व खेत खोलें",
      open_weather: "मौसम खोलें",
      open_ai_scan: "AI स्कैन खोलें"
    },
    hinglish: {
      lang_btn: "HI-EN",
      lang_name: "Hinglish",
      default_farmer: "Farmer",
      auth_tagline: "Smart Kheti, Mausam aur AI Fasal Care",
      auth_signin: "Sign In",
      auth_signup: "Naya Account",
      auth_full_name: "Poora Naam",
      auth_farm_name: "Khet ka Naam",
      auth_contact: "Email ya Phone Number",
      auth_password: "Password",
      auth_remember: "Signed in rakho",
      auth_forgot: "Password bhool gaye?",
      auth_submit_in: "AGRINEX mein Sign In",
      auth_submit_up: "Account Banao",
      auth_or: "ya",
      auth_demo: "Demo Farmer se aage badho",
      nav_overview: "Home",
      nav_weather: "Mausam",
      nav_ai_scan: "AI Scan",
      nav_schedules: "Schedule",
      nav_crops: "Fasal & Khet",
      nav_help: "Help",
      nav_profile: "Profile",
      dock_home: "Home",
      dock_weather: "Mausam",
      dock_ai_scan: "AI Scan",
      dock_schedule: "Schedule",
      dock_profile: "Profile",
      day: "Day",
      dark: "Dark",
      new_schedule: "Naya Schedule",
      clear_scan: "Clear Scan",
      add_zone: "Add Zone",
      add_crop: "Fasal Jodo",
      clear_alerts: "Alerts Hatao",
      reset_demo: "Reset",
      open_ai_scan: "AI Scan",
      title_ai_scan: "AI Fasal Scan",
      sub_ai_scan: "Fasal, patti ya mitti ki photo upload karo",
      title_irrigation: "Sinchai Control",
      sub_irrigation: "Valves, nami aur timer manage karo",
      title_schedules: "Paani Schedule",
      sub_schedules: "Automatic sinchai time aur din set karo",
      title_crops: "Fasal & Khet",
      sub_crops: "Buvai date, stage aur nami info",
      title_weather: "Mausam",
      sub_weather_live: "Live forecast",
      title_help: "Help & Guide",
      sub_help: "Aasan shabdon mein AGRINEX seekho",
      title_profile: "Profile",
      sub_profile: "Naam, khet, units aur bhasha",
      pump_idle: "Main Pump Band",
      pump_running_suffix: "Chalu",
      weather_forecast: "Mausam Forecast",
      soil_temperature: "Mitti ka Taapman",
      seven_day_forecast: "7-Din ka Mausam",
      live_weather: "Live Mausam",
      weather: "Mausam",
      et0_loss: "ET0 Loss",
      budget: "Paani Budget",
      rain: "baarish",
      low: "Kam",
      demand_high: "Zyada paani demand",
      demand_low: "Kam paani demand",
      demand_mod: "Normal demand",
      field_hydration: "Khet ki Nami",
      avg_soil_moisture: "Avg. Soil Moisture",
      moisture: "Nami",
      target_avg: "Target Avg",
      balanced: "Sahi",
      consumption_trend: "Paani Trend",
      monthly_water_usage: "Monthly Water Usage",
      water_need: "Water Need",
      usage_hr: "Use / hr",
      rainfall: "Baarish",
      budget_hr: "Budget / hr",
      irrigation_guide: "Sinchai Guide",
      irrigation_zone: "Irrigation Zone",
      all_controls: "All Controls",
      no_water_needed: "Paani Ki Jarurat Nahi",
      watering_active: "Paani Chal Raha Hai",
      water_needed_now: "Abhi Paani Dalo",
      water_needed_soon: "Jald Paani Dalo",
      need_water_q: "Paani Chahiye?",
      when_q: "Kab Dalo?",
      duration: "Kitna Time?",
      yes: "Haan",
      no: "Nahi",
      now: "Abhi",
      running: "Chalu",
      stop_watering: "Paani Band Karo",
      start_watering_2hr: "Paani Chalu (2 hr)",
      open_controls: "Controls Kholo",
      change_time: "Time Badlo",
      automation: "Automation",
      upcoming_schedules: "Aane Wale Schedules",
      manage: "Manage",
      daily: "Daily",
      search_city_ph: "City ya gaon search karo...",
      search: "Search",
      use_gps: "Use GPS",
      refresh: "Refresh",
      updating: "Update ho raha...",
      live: "Live",
      sample_data: "Sample Data",
      humidity: "Nami (Humidity)",
      wind: "Hawa",
      rain_chance: "Baarish Chance",
      uv_index: "UV Index",
      hourly_forecast: "Hourly Forecast",
      hourly_sub: "Aane wale ghanton ka taapman aur baarish",
      weather_alerts: "Mausam Alerts",
      alerts_sub: "Baarish aur khet ke alerts",
      clear_acknowledged: "Clear",
      acknowledge: "Done",
      done: "Done",
      upload_photo_title: "Fasal / Mitti Photo Upload",
      upload_photo_sub: "JPG, PNG, ya WebP · Auto-compressed fast upload",
      tap_to_upload: "Photo khicho ya upload karo",
      upload_hint: "Best result: din ki roshni mein patti ya mitti ki saaf photo",
      crop_subject: "Fasal ka Naam (Optional)",
      crop_subject_ph: "jaise: Tomato, Gehu",
      response_lang: "Jawab ki Language",
      change_photo: "Photo Badlo",
      choose_photo: "Photo Chuno",
      analyze_ai: "AI Se Check Karo",
      analyzing: "Checking...",
      ai_diag_title: "AI Report aur Ilaj",
      ai_diag_sub: "Condition, karan aur aasan solution",
      confidence: "Confidence",
      healthy: "Healthy",
      severity: "Severity",
      symptoms_obs: "Dikhe hue Lakshan",
      likely_cause: "Karan",
      rec_solution: "Recommended Solution",
      irr_advice: "Paani ki Salah",
      prevention: "Bachav",
      ai_disclaimer: "Note: AI sujhav sirf madad ke liye hain. Gambhir bimari ke liye local krishi expert se zaroor milein.",
      upload_start: "Shuru karne ke liye photo upload karo",
      upload_start_sub: "Fasal, patti, phal ya mitti ki saaf photo select karo.",
      ai_temp_unavail: "AI service abhi available nahi hai. Thodi der mein try karo.",
      recent_scans: "Pichle Scans",
      recent_scans_sub: "Is phone/browser par saved",
      clear_history: "History Clear",
      no_scans_yet: "Abhi koi scan nahi",
      no_scans_sub: "Check ki hui photos yahan dikhengi.",
      profile_title: "Profile & Language",
      profile_sub: "Changes apne aap save ho jate hain.",
      app_language: "App Language (Bhasha)",
      your_name: "Aapka Naam (header mein)",
      farm_name: "Khet ka Naam",
      location_sector: "Location / Gaon",
      temp_unit: "Temp Unit",
      vol_unit: "Water Unit",
      area_unit: "Area Unit",
      daily_budget: "Daily Water Budget (L)",
      auto_mode_title: "Auto-Mode (Rain Skip)",
      auto_mode_sub: "Baarish alert mein outdoor sinchai auto pause karo.",
      sign_out: "Sign Out",
      reset_demo_data: "Reset Demo Data",
      save_profile: "Save Profile",
      help_quick_links: "Help & Shortcuts",
      help_quick_sub: "App samajhne ke liye guide kholo ya section par jao:",
      open_help_guide: "Help Guide Kholo",
      open_crops: "Fasal & Khet",
      open_weather: "Mausam",
      open_ai_scan: "AI Scan"
    }
  };

  function getLang() {
    return ["en", "hi", "hinglish"].includes(state.settings.lang) ? state.settings.lang : "en";
  }

  function t(key) {
    const lang = getLang();
    return I18N[lang]?.[key] ?? I18N.en[key] ?? key;
  }

  function displayUserName() {
    const name = (state.settings.userName || "Farmer").trim();
    if (name.toLowerCase() === "farmer" && getLang() === "hi") return t("default_farmer");
    return name;
  }

  function applyStaticTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (k) el.textContent = t(k);
    });
    const langLbl = document.getElementById("langBtnLabel");
    const authLangLbl = document.getElementById("authLangLabel");
    const btnText = t("lang_btn");
    if (langLbl) langLbl.textContent = btnText;
    if (authLangLbl) authLangLbl.textContent = lang === "hi" ? "हिं" : lang === "hinglish" ? "HI-EN" : "EN";
    const submitBtn = document.getElementById("authSubmitBtn");
    if (submitBtn) submitBtn.textContent = authMode === "signup" ? t("auth_submit_up") : t("auth_submit_in");
  }

  function setAppLanguage(newLang) {
    if (!["en", "hi", "hinglish"].includes(newLang)) return;
    state.settings.lang = newLang;
    // Also sync Help guide language & AI Scan default response language
    helpLang = newLang === "en" ? "en" : "hi";
    aiLanguage = newLang === "hi" ? "Hindi" : newLang === "hinglish" ? "Hinglish" : "English";
    saveState();
    applyStaticTranslations();
    render();
    showToast(newLang === "hi" ? "भाषा: हिन्दी" : newLang === "hinglish" ? "Language: Hinglish" : "Language: English");
  }

  function cycleAppLanguage() {
    const order = ["en", "hi", "hinglish"];
    const next = order[(order.indexOf(getLang()) + 1) % order.length];
    setAppLanguage(next);
  }

  /* ------------------------------------------------------------------
     Formatting Helpers (Unit-aware)
     ------------------------------------------------------------------ */
  function fmtTemp(c) {
    if (state.settings.tempUnit === "F") {
      return `${Math.round((c * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(c)}°C`;
  }

  function fmtVol(liters) {
    if (state.settings.volumeUnit === "gal") {
      return `${Math.round(liters * 0.264172).toLocaleString()} gal`;
    }
    return `${Math.round(liters).toLocaleString()} L`;
  }

  function fmtFlow(lpm) {
    if (state.settings.volumeUnit === "gal") {
      return `${(lpm * 0.264172).toFixed(1)} gpm`;
    }
    return `${lpm} L/min`;
  }

  function fmtFlowHr(lph) {
    if (state.settings.volumeUnit === "gal") {
      return `${Math.round(lph * 0.264172).toLocaleString()} gal/hr`;
    }
    return `${Math.round(lph).toLocaleString()} L/hr`;
  }

  function fmtArea(ha) {
    if (state.settings.areaUnit === "ac") {
      return `${(ha * 2.47105).toFixed(1)} ac`;
    }
    return `${ha.toFixed(2).replace(/\.00$/, "")} ha`;
  }

  function fmtCountdown(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function moistureStatus(z) {
    if (z.running) return { label: "Irrigating", cls: "badge-water", bar: "wet" };
    if (z.moisture < z.targetMoisture - 12) return { label: "Critical", cls: "badge-danger", bar: "critical" };
    if (z.moisture < z.targetMoisture - 4) return { label: "Needs Water", cls: "badge-warn", bar: "low" };
    return { label: "Optimal", cls: "badge-ok", bar: "good" };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function weatherSvg(type) {
    if (type === "rain") {
      return `<svg class="forecast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#0e7490"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`;
    }
    if (type === "partly") {
      return `<svg class="forecast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#b45309"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg>`;
    }
    return `<svg class="forecast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#d97706"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
  }

  /* ------------------------------------------------------------------
     Toast & Modal
     ------------------------------------------------------------------ */
  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function openModal(title, htmlContent) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = htmlContent;
    document.getElementById("modalBackdrop").hidden = false;
  }

  function closeModal() {
    document.getElementById("modalBackdrop").hidden = true;
    document.getElementById("modalBody").innerHTML = "";
  }

  /* ------------------------------------------------------------------
     Shell / Header Sync
     ------------------------------------------------------------------ */
  const VIEW_META = {
    overview: {
      title: () => displayUserName(),
      subtitle: () => "",
      actionLabel: () => t("new_schedule")
    },
    "ai-scan": {
      title: () => t("title_ai_scan"),
      subtitle: () => t("sub_ai_scan"),
      actionLabel: () => t("clear_scan")
    },
    irrigation: {
      title: () => t("title_irrigation"),
      subtitle: () => t("sub_irrigation"),
      actionLabel: () => t("add_zone")
    },
    schedules: {
      title: () => t("title_schedules"),
      subtitle: () => t("sub_schedules"),
      actionLabel: () => t("new_schedule")
    },
    crops: {
      title: () => t("title_crops"),
      subtitle: () => t("sub_crops"),
      actionLabel: () => t("add_crop")
    },
    weather: {
      title: () => t("title_weather"),
      subtitle: () => `${state.settings.location} · ${t("sub_weather_live")}`,
      actionLabel: () => t("clear_alerts")
    },
    help: {
      title: () => t("title_help"),
      subtitle: () => t("sub_help"),
      actionLabel: () => t("open_ai_scan")
    },
    settings: {
      title: () => t("title_profile"),
      subtitle: () => t("sub_profile"),
      actionLabel: () => t("reset_demo")
    }
  };

  function updateChrome() {
    applyStaticTranslations();
    const meta = VIEW_META[currentView];
    document.getElementById("pageTitle").textContent = meta.title();
    const subText = meta.subtitle();
    const subEl = document.getElementById("pageSubtitle");
    subEl.textContent = subText;
    subEl.hidden = !subText;
    document.getElementById("quickActionLabel").textContent = meta.actionLabel();
    document.getElementById("sidebarFarmName").textContent = state.settings.farmName;
    const isDark = state.settings.theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    const themeLabel = document.getElementById("themeBtnLabel");
    const themeIcon = document.getElementById("themeIcon");
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeLabel) themeLabel.textContent = isDark ? t("day") : t("dark");
    if (themeBtn) themeBtn.setAttribute("aria-label", isDark ? "Switch to Day mode" : "Switch to Dark mode");
    if (themeIcon) {
      themeIcon.innerHTML = isDark
        ? `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`
        : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
    }

    // Nav active states
    document.querySelectorAll("[data-view]").forEach((btn) => {
      if (btn.classList.contains("nav-item") || btn.classList.contains("bottom-nav-item")) {
        btn.classList.toggle("active", btn.dataset.view === currentView);
      }
    });

    // Badges
    const activeValves = state.zones.filter((z) => z.running).length;
    const valvesBadge = document.getElementById("activeValvesBadge");
    if (valvesBadge) {
      valvesBadge.textContent = activeValves;
      valvesBadge.hidden = activeValves === 0;
    }

    const openAlerts = state.alerts.filter((a) => !a.acknowledged).length;
    const alertsBadge = document.getElementById("alertsBadge");
    if (alertsBadge) {
      alertsBadge.textContent = openAlerts;
      alertsBadge.hidden = openAlerts === 0;
    }

    // Sidebar pump status card
    const dot = document.getElementById("pumpDot");
    const pTitle = document.getElementById("pumpTitle");
    const pSub = document.getElementById("pumpSub");
    if (activeValves > 0) {
      const flow = state.zones.filter((z) => z.running).reduce((s, z) => s + z.flowRateLpm, 0);
      dot.classList.add("running");
      pTitle.textContent = `${activeValves} Zone${activeValves > 1 ? "s" : ""} ${t("pump_running_suffix")}`;
      pSub.textContent = `${fmtFlow(flow)} total flow`;
    } else {
      dot.classList.remove("running");
      pTitle.textContent = t("pump_idle");
      pSub.textContent = `${state.zones.length} zones connected`;
    }
  }

  /* ------------------------------------------------------------------
     Charts (Clean responsive SVG)
     ------------------------------------------------------------------ */
  function smoothSplinePath(pts) {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? i : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return d;
  }

  function buildWaterChartSvg() {
    const data = state.monthlyWater;
    const budgetPerHr = state.settings.dailyBudgetL / 24;
    const rawMax = Math.max(...data.map((d) => d.perHourL), budgetPerHr);
    const maxVal = Math.ceil((rawMax * 1.18) / 20) * 20;
    const minVal = 0;
    const width = 660;
    const height = 240;
    const padL = 46;
    const padR = 20;
    const padT = 26;
    const padB = 36;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;
    const baseLineY = padT + chartH;

    const isDark = state.settings.theme === "dark";
    const gridColor = isDark ? "rgba(125, 211, 252, 0.12)" : "rgba(7, 89, 133, 0.11)";
    const tickColor = isDark ? "#7fa9c4" : "#5c7d92";
    const monthColor = isDark ? "#a9cce2" : "#3a5a6e";
    const lineStart = isDark ? "#38bdf8" : "#0284c7";
    const lineMid = isDark ? "#22d3ee" : "#0891b2";
    const lineEnd = isDark ? "#34d399" : "#10b981";
    const rainAccent = isDark ? "#38bdf8" : "#0284c7";
    const budgetColor = isDark ? "#fbbf24" : "#d97706";
    const dotBg = isDark ? "#0a2030" : "#ffffff";

    const pts = data.map((d, idx) => {
      const x = padL + (chartW / Math.max(1, data.length - 1)) * idx;
      const ratio = (d.perHourL - minVal) / Math.max(1, maxVal - minVal);
      const y = baseLineY - ratio * chartH;
      return { ...d, idx, x, y };
    });

    const linePath = smoothSplinePath(pts);
    const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(2)} ${baseLineY.toFixed(2)} L ${pts[0].x.toFixed(2)} ${baseLineY.toFixed(2)} Z`;

    // Horizontal hairline gridlines
    let grid = "";
    for (let i = 0; i <= 4; i++) {
      const y = padT + (chartH / 4) * i;
      const val = Math.round(maxVal - (maxVal / 4) * i);
      const label = state.settings.volumeUnit === "gal"
        ? `${Math.round(val * 0.264172)}`
        : `${val}`;
      grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${gridColor}" stroke-width="1" stroke-dasharray="${i === 4 ? "none" : "3 4"}" />`;
      grid += `<text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="${tickColor}" font-family="JetBrains Mono, monospace">${label}</text>`;
    }

    // Subtle rain bars along bottom baseline
    const rainBars = pts.filter((p) => p.rainMm > 0).map((p) => {
      const h = Math.min(34, Math.max(5, p.rainMm * 0.24));
      return `<rect x="${(p.x - 5).toFixed(1)}" y="${(baseLineY - h).toFixed(1)}" width="10" height="${h.toFixed(1)}" rx="5" fill="${rainAccent}" opacity="${isDark ? "0.24" : "0.18"}" />`;
    }).join("");

    // Dashed budget reference pill
    const budgetY = baseLineY - ((budgetPerHr - minVal) / Math.max(1, maxVal - minVal)) * chartH;
    const budgetLabel = `Budget ${fmtFlowHr(budgetPerHr)}`;
    const pillW = Math.max(108, budgetLabel.length * 7.2 + 18);
    const budgetLine = `
      <line x1="${padL}" y1="${budgetY.toFixed(1)}" x2="${width - padR}" y2="${budgetY.toFixed(1)}" stroke="${budgetColor}" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.95" />
      <g transform="translate(${(width - padR - pillW).toFixed(1)}, ${(budgetY - 23).toFixed(1)})">
        <rect width="${pillW.toFixed(1)}" height="21" rx="10.5" fill="${isDark ? "rgba(251,191,36,0.28)" : "rgba(217,119,6,0.16)"}" stroke="${budgetColor}" stroke-width="1.1" />
        <text x="${(pillW / 2).toFixed(1)}" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="${isDark ? "#fef3c7" : "#92400e"}" font-family="JetBrains Mono, monospace">${budgetLabel}</text>
      </g>`;

    // Peak point highlight (max usage month)
    const peakPt = pts.reduce((best, cur) => (cur.perHourL > best.perHourL ? cur : best), pts[0]);
    const nodes = pts.map((p) => {
      const isPeak = p.idx === peakPt.idx;
      const isRain = p.rainMm >= 20;
      const strokeC = isRain ? "#22d3ee" : isPeak ? "#10b981" : lineStart;
      return `
        <g class="chart-node ${isPeak ? "is-peak" : ""}" data-node-idx="${p.idx}">
          ${isPeak ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="11" fill="${strokeC}" opacity="0.18" class="peak-pulse" />` : ""}
          ${isRain ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="7.5" fill="${strokeC}" opacity="0.16" />` : ""}
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isPeak ? "5" : "3.6"}" fill="${dotBg}" stroke="${strokeC}" stroke-width="${isPeak ? "2.6" : "2"}" />
          <text x="${p.x.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" font-weight="${isPeak ? "800" : "600"}" fill="${isPeak ? (isDark ? "#e0f2fe" : "#075985") : monthColor}">${p.month}</text>
        </g>`;
    }).join("");

    // Invisible wide hit columns for smooth hover/tap tooltip
    const colW = chartW / Math.max(1, pts.length - 1);
    const hitZones = pts.map((p) => {
      const x = Math.max(padL - colW / 2, p.x - colW / 2);
      return `<rect class="chart-hit" x="${x.toFixed(1)}" y="${padT}" width="${colW.toFixed(1)}" height="${chartH + 18}" fill="transparent"
        data-idx="${p.idx}"
        data-x="${p.x.toFixed(1)}"
        data-y="${p.y.toFixed(1)}"
        data-month="${p.month}"
        data-val="${escapeHtml(fmtFlowHr(p.perHourL))}"
        data-rain="${p.rainMm}" />`;
    }).join("");

    return `
      <div class="premium-chart-box" id="waterChartBox">
        <svg viewBox="0 0 ${width} ${height}" class="chart-wrap premium-svg" role="img" aria-label="Monthly irrigation water usage per hour spline chart">
          <defs>
            <linearGradient id="waterLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="${lineStart}" />
              <stop offset="55%" stop-color="${lineMid}" />
              <stop offset="100%" stop-color="${lineEnd}" />
            </linearGradient>
            <linearGradient id="waterAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${lineStart}" stop-opacity="${isDark ? "0.42" : "0.3"}" />
              <stop offset="55%" stop-color="${lineMid}" stop-opacity="${isDark ? "0.14" : "0.1"}" />
              <stop offset="100%" stop-color="${lineEnd}" stop-opacity="0" />
            </linearGradient>
            <filter id="waterGlow" x="-10%" y="-25%" width="120%" height="160%">
              <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="${lineStart}" flood-opacity="${isDark ? "0.42" : "0.26"}" />
            </filter>
          </defs>

          ${grid}
          ${rainBars}
          <path d="${areaPath}" fill="url(#waterAreaGrad)" />
          <path d="${linePath}" fill="none" stroke="url(#waterLineGrad)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#waterGlow)" class="chart-spline-line" />
          ${budgetLine}

          <!-- Dynamic Hover Crosshair -->
          <g class="chart-crosshair" id="chartCrosshair" opacity="0">
            <line id="crosshairLine" x1="0" y1="${padT}" x2="0" y2="${baseLineY}" stroke="${isDark ? "rgba(125,211,252,0.5)" : "rgba(2,132,199,0.45)"}" stroke-width="1.3" stroke-dasharray="3 3" />
            <circle id="crosshairHalo" cx="0" cy="0" r="10" fill="${lineStart}" opacity="0.22" />
            <circle id="crosshairDot" cx="0" cy="0" r="5" fill="${lineStart}" stroke="${dotBg}" stroke-width="2.4" />
          </g>

          ${nodes}
          ${hitZones}
        </svg>

        <div class="chart-tooltip" id="chartTooltip" hidden></div>
      </div>`;
  }

  function buildMoistureRingSvg(pct, barCls, size = 84, stroke = 8, subLabel = "") {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - clamped / 100);
    const fontSize = size >= 110 ? "1.65rem" : "1.1rem";

    return `
      <div class="ring-wrap" style="width:${size}px;height:${size}px;" aria-label="${clamped}% soil moisture">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" />
          <circle
            class="ring-progress ${barCls}"
            cx="${size / 2}"
            cy="${size / 2}"
            r="${r}"
            stroke-width="${stroke}"
            stroke-dasharray="${circ.toFixed(1)}"
            stroke-dashoffset="${offset.toFixed(1)}"
          />
        </svg>
        <div class="ring-center">
          <span class="ring-value mono" style="font-size:${fontSize};">${clamped}%</span>
          ${subLabel ? `<span class="ring-unit">${escapeHtml(subLabel)}</span>` : ""}
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------
     Views
     ------------------------------------------------------------------ */
  function renderOverview() {
    const avgMoisture = Math.round(
      state.zones.reduce((s, z) => s + z.moisture, 0) / Math.max(1, state.zones.length)
    );
    const avgTarget = Math.round(
      state.zones.reduce((s, z) => s + z.targetMoisture, 0) / Math.max(1, state.zones.length)
    );
    const todayWater = state.weeklyWater[state.weeklyWater.length - 1].usedL;
    const monthlyWaterPerHr = state.monthlyWater.length
      ? state.monthlyWater.reduce((s, d) => s + d.perHourL, 0) / state.monthlyWater.length
      : 0;
    const budgetPct = Math.round((todayWater / Math.max(1, state.settings.dailyBudgetL)) * 100);
    const lowZones = state.zones.filter((z) => z.moisture < z.targetMoisture - 4);
    const runningZones = state.zones.filter((z) => z.running);
    const nextSchedule = state.schedules.filter((s) => s.enabled).sort((a, b) => a.time.localeCompare(b.time))[0];
    const nextZone = nextSchedule ? state.zones.find((z) => z.id === nextSchedule.zoneId) : null;
    const todayWx = state.forecast[0];
    const heroTempC = liveWeather.isLive ? liveWeather.currentTempC : todayWx.highC;
    const heroRain = liveWeather.isLive ? liveWeather.rainChance : todayWx.rainChance;
    const et0Value = liveWeather.isLive ? String(liveWeather.et0Mm) : "4.6";
    const et0Note = liveWeather.et0Mm >= 5.5 ? t("demand_high") : liveWeather.et0Mm <= 3 ? t("demand_low") : t("demand_mod");

    const avgRingCls = runningZones.length
      ? "wet"
      : avgMoisture < avgTarget - 12
        ? "critical"
        : avgMoisture < avgTarget - 4
          ? "low"
          : "good";
    const avgStatusLabel = lowZones.length ? `${lowZones.length} ${t("low")}` : t("balanced");
    const avgBadgeCls = lowZones.length ? "badge-warn" : "badge-ok";

    return `
      <section class="bento-grid">
        <!-- Full-Width Hero Bento Tile with Live Weather, ET0 & Water Budget -->
        <article class="advisory-banner card-theme-weather bento-span-12">
          <div class="advisory-main">
            <span class="advisory-kicker">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
              ${t("weather_forecast")}
            </span>
            <div class="advisory-actions">
              <button class="btn btn-ghost-light btn-sm" data-action="open-soil-temp-modal" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>
                ${t("soil_temperature")}
              </button>
              <button class="btn btn-ghost-light btn-sm" data-view="weather" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                ${t("seven_day_forecast")}
              </button>
            </div>
          </div>

          <div class="hero-telemetry" aria-label="At-a-glance weather, ET0, and water budget">
            <div class="hero-stat hero-stat-clickable" data-view="weather" role="button" tabindex="0" title="${t("open_weather")}" aria-label="${t("open_weather")}">
              <span class="hero-stat-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>
                ${liveWeather.isLive ? t("live_weather") : t("weather")}
                <svg class="hero-stat-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
              </span>
              <strong class="hero-stat-value mono">${fmtTemp(heroTempC)}</strong>
              <span class="hero-stat-sub">${t("low")} ${fmtTemp(todayWx.lowC)} · ${heroRain}% ${t("rain")}</span>
            </div>

            <div class="hero-stat">
              <span class="hero-stat-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
                ${t("et0_loss")}
              </span>
              <strong class="hero-stat-value mono">${et0Value} <span style="font-size:var(--fs-xs);font-weight:600;opacity:0.85;">mm/d</span></strong>
              <span class="hero-stat-sub">${et0Note}</span>
            </div>

            <div class="hero-stat">
              <span class="hero-stat-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                ${t("budget")}
              </span>
              <strong class="hero-stat-value mono">${budgetPct}%</strong>
              <div class="hero-budget-track">
                <div class="hero-budget-fill ${budgetPct > 100 ? "over" : ""}" style="width:${Math.min(100, budgetPct)}%"></div>
              </div>
              <span class="hero-stat-sub mono">${fmtVol(todayWater)} / ${fmtVol(state.settings.dailyBudgetL)}</span>
            </div>
          </div>
        </article>

        <!-- Row 2 Left: Big Average Soil Moisture Gauge Ring -->
        <article class="bento-tile card-theme-soil bento-span-5">
          <div class="bento-tile-header">
            <div>
              <span class="bento-eyebrow">${t("field_hydration")}</span>
              <h2 class="card-title">${t("avg_soil_moisture")}</h2>
            </div>
            <span class="badge ${avgBadgeCls}">${avgStatusLabel}</span>
          </div>

          <div class="moisture-hero-body">
            ${buildMoistureRingSvg(avgMoisture, avgRingCls, 134, 12, t("moisture"))}
            <div class="moisture-hero-meta">
              <div class="meta-pill meta-pill-wide">
                <div class="meta-pill-label">${t("target_avg")}</div>
                <div class="meta-pill-value mono">${avgTarget}%</div>
              </div>
            </div>
          </div>
        </article>

        <!-- Row 2 Right: Monthly Water Usage Chart (Per Hour) -->
        <article class="bento-tile card-theme-water bento-span-7">
          <div class="bento-tile-header">
            <div style="min-width:0;">
              <span class="bento-eyebrow">${t("consumption_trend")}</span>
              <h2 class="card-title">${t("monthly_water_usage")}</h2>
            </div>
            <div class="chart-header-stats">
              <div class="inline-kpi">
                <span>${t("water_need")}</span>
                <strong class="mono">2 hr</strong>
              </div>
            </div>
          </div>
          ${buildWaterChartSvg()}
          <div class="chart-legend" style="margin-top:10px;">
            <span><i class="legend-dot" style="background:linear-gradient(90deg,#0284c7,#10b981);border-radius:999px;width:14px;height:4px;"></i>${t("usage_hr")}</span>
            <span><i class="legend-dot" style="background:#0891b2;opacity:0.45;"></i>${t("rainfall")}</span>
            <span><i class="legend-dot" style="background:#d97706;height:3px;width:12px;"></i>${t("budget_hr")}</span>
          </div>
        </article>

        <!-- Row 3 Left: Single Irrigation Decision Card -->
        <article class="bento-tile card-theme-irrigation bento-span-8">
          <div class="bento-tile-header">
            <div>
              <span class="bento-eyebrow">${t("irrigation_guide")}</span>
              <h2 class="card-title">${t("irrigation_zone")}</h2>
            </div>
            <button class="btn btn-secondary btn-sm" data-view="irrigation" type="button">${t("all_controls")}</button>
          </div>
          ${(() => {
            const isRunning = runningZones.length > 0;
            const criticalZone = state.zones.find((z) => z.moisture < z.targetMoisture - 12);
            const needsWater = lowZones.length > 0;

            let ringCls = "good";
            let ringSub = t("no");
            let headline = t("no_water_needed");
            let headlineCls = "ok";
            let answerText = t("no");
            let whenText = nextSchedule ? `${nextSchedule.time}` : "06:00";
            let durationText = "0 hr";

            if (isRunning) {
              ringCls = "wet";
              ringSub = t("live");
              headline = t("watering_active");
              headlineCls = "water";
              answerText = t("running");
              whenText = t("now");
              durationText = "2 hr";
            } else if (criticalZone) {
              ringCls = "critical";
              ringSub = t("yes");
              headline = t("water_needed_now");
              headlineCls = "danger";
              answerText = t("yes");
              whenText = t("now");
              durationText = "2 hr";
            } else if (needsWater) {
              ringCls = "low";
              ringSub = t("yes");
              headline = t("water_needed_soon");
              headlineCls = "warn";
              answerText = t("yes");
              whenText = nextSchedule ? `${nextSchedule.time}` : "17:30";
              durationText = "2 hr";
            }

            return `
              <div class="irrigation-decision-card ${ringCls}">
                <div class="decision-ring-col">
                  ${buildMoistureRingSvg(avgMoisture, ringCls, 128, 11, ringSub)}
                </div>

                <div class="decision-body">
                  <div class="decision-head">
                    <h3 class="decision-title ${headlineCls}">${headline}</h3>
                  </div>

                  <div class="decision-metrics">
                    <div class="meta-pill">
                      <div class="meta-pill-label">${t("need_water_q")}</div>
                      <div class="meta-pill-value">${answerText}</div>
                    </div>
                    <div class="meta-pill">
                      <div class="meta-pill-label">${t("when_q")}</div>
                      <div class="meta-pill-value mono">${escapeHtml(whenText)}</div>
                    </div>
                    <div class="meta-pill">
                      <div class="meta-pill-label">${t("duration")}</div>
                      <div class="meta-pill-value mono">${durationText}</div>
                    </div>
                  </div>

                  <div class="decision-actions">
                    ${isRunning
                      ? `<button class="btn btn-danger-soft btn-sm" data-action="stop-all" type="button">${t("stop_watering")}</button>`
                      : needsWater
                        ? `<button class="btn btn-primary btn-sm" data-action="irrigate-low" type="button">${t("start_watering_2hr")}</button>`
                        : `<button class="btn btn-secondary btn-sm" data-view="irrigation" type="button">${t("open_controls")}</button>`}
                    <button class="btn btn-secondary btn-sm" data-view="schedules" type="button">${t("change_time")}</button>
                  </div>
                </div>
              </div>`;
          })()}
        </article>

        <!-- Row 3 Right: Upcoming Schedules -->
        <article class="bento-tile card-theme-schedule bento-span-4">
          <div class="bento-tile-header">
            <div>
              <span class="bento-eyebrow">${t("automation")}</span>
              <h2 class="card-title">${t("upcoming_schedules")}</h2>
            </div>
            <button class="btn btn-secondary btn-sm" data-view="schedules" type="button">${t("manage")}</button>
          </div>
          <div class="row-list">
            ${state.schedules.length ? state.schedules.slice(0, 3).map((s) => {
              const z = state.zones.find((item) => item.id === s.zoneId);
              return `
                <div class="list-row">
                  <div class="list-row-main">
                    <div class="list-row-title">${escapeHtml(z ? z.name : "Removed Zone")}</div>
                    <div class="list-row-sub mono">${s.time} · ${s.durationMin}m · ${s.days.length === 7 ? t("daily") : s.days.join(", ")}</div>
                  </div>
                  <label class="switch" title="Toggle schedule">
                    <input type="checkbox" data-toggle-schedule="${s.id}" ${s.enabled ? "checked" : ""} />
                    <span class="slider"></span>
                  </label>
                </div>`;
            }).join("") : `<div class="empty-state" style="padding:20px 10px;"><strong>No schedules yet</strong>Tap New Schedule to automate watering.</div>`}
          </div>
        </article>
      </section>
    `;
  }

  function renderZoneCardCompact(z) {
    const st = moistureStatus(z);
    return `
      <div class="bento-zone-card ${z.running ? "irrigating" : ""}">
        <div class="bento-zone-top">
          ${buildMoistureRingSvg(z.moisture, st.bar, 82, 8)}
          <div class="bento-zone-info">
            <h3 class="zone-name">${escapeHtml(z.name)}</h3>
            <div class="zone-meta">${escapeHtml(z.crop)} · ${escapeHtml(z.type)}</div>
            <div class="zone-meta mono">Target ${z.targetMoisture}% · ${fmtArea(z.areaHa)}</div>
            <span class="badge ${st.cls}">${z.running ? `Live ${fmtCountdown(z.remainingSec)}` : st.label}</span>
          </div>
        </div>

        <div class="bento-zone-footer">
          <span class="mini-stat-label">Flow: <strong class="mono" style="color:var(--text)">${fmtFlow(z.flowRateLpm)}</strong></span>
          <button class="btn btn-sm ${z.running ? "btn-danger-soft" : "btn-primary"}" data-toggle-zone="${z.id}" type="button">
            ${z.running ? "Stop Valve" : `Start (${z.durationMin}m)`}
          </button>
        </div>
      </div>`;
  }

  function renderAiScan() {
    const sevBadge = (sev) => {
      if (sev === "High") return "badge-danger";
      if (sev === "Moderate") return "badge-warn";
      if (sev === "Low") return "badge-water";
      return "badge-ok";
    };

    return `
      <section class="ai-scan-grid">
        <article class="card" style="display:flex;flex-direction:column;gap:14px;">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <h2 class="card-title">${t("upload_photo_title")}</h2>
              <p class="card-caption">${t("upload_photo_sub")}</p>
            </div>
            <span class="ai-status-pill ${aiStatus.state}">
              <span class="ai-status-dot"></span>
              ${escapeHtml(aiStatus.message)}
            </span>
          </div>

          <input id="aiFileInput" type="file" accept="image/*" capture="environment" hidden />

          <div class="ai-dropzone ${aiSelectedImage ? "has-image" : ""}" id="aiDropzone" role="button" tabindex="0" aria-label="Upload crop image">
            ${aiSelectedImage
              ? `<img class="ai-preview-img" src="${aiSelectedImage.dataUrl}" alt="Uploaded crop preview" />
                 ${aiAnalyzing ? `<div class="ai-scan-laser"></div><div class="ai-scan-overlay"><span>${t("analyzing")}</span></div>` : ""}`
              : `<div class="ai-dropzone-icon">
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                 </div>
                 <strong style="font-size:0.96rem;">${t("tap_to_upload")}</strong>
                 <span style="font-size:0.8rem;color:var(--text-muted);">${t("upload_hint")}</span>`}
          </div>

          <div class="form-grid">
            <div class="form-field">
              <label for="aiCropHint">${t("crop_subject")}</label>
              <input id="aiCropHint" type="text" placeholder="${t("crop_subject_ph")}" value="${escapeHtml(aiCropHint)}" />
            </div>
            <div class="form-field">
              <label for="aiLanguage">${t("response_lang")}</label>
              <select id="aiLanguage">
                <option value="English" ${aiLanguage === "English" ? "selected" : ""}>English</option>
                <option value="Hinglish" ${aiLanguage === "Hinglish" ? "selected" : ""}>Hinglish</option>
                <option value="Hindi" ${aiLanguage === "Hindi" ? "selected" : ""}>हिन्दी (Hindi)</option>
              </select>
            </div>
          </div>

          ${aiError ? `<div class="alert-item danger" style="margin:0;"><div><div class="list-row-title">Scan could not run</div><div class="list-row-sub" style="color:var(--text-secondary);">${escapeHtml(aiError)}</div></div></div>` : ""}

          <div class="action-bar">
            <button class="btn btn-secondary btn-sm" id="aiChooseBtn" type="button" ${aiAnalyzing ? "disabled" : ""}>
              ${aiSelectedImage ? t("change_photo") : t("choose_photo")}
            </button>
            <button class="btn btn-primary" id="aiAnalyzeBtn" type="button" ${!aiSelectedImage?.base64 || aiAnalyzing ? "disabled" : ""}>
              ${aiAnalyzing ? t("analyzing") : t("analyze_ai")}
            </button>
          </div>
        </article>

        <article class="card" style="display:flex;flex-direction:column;gap:14px;">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <h2 class="card-title">${t("ai_diag_title")}</h2>
              <p class="card-caption">${t("ai_diag_sub")}</p>
            </div>
          </div>

          ${aiResult ? `
            <div class="ai-result-card">
              <div class="ai-result-head">
                <div>
                  <h3 class="ai-condition-title">${escapeHtml(aiResult.condition)}</h3>
                  <div class="list-row-sub">${t("confidence")}: <strong class="mono">${aiResult.confidence}%</strong></div>
                </div>
                <span class="badge ${sevBadge(aiResult.severity)}">${aiResult.severity === "None" ? t("healthy") : `${aiResult.severity} ${t("severity")}`}</span>
              </div>

              <div class="ai-confidence-track">
                <div class="ai-confidence-fill" style="width:${aiResult.confidence}%"></div>
              </div>

              <div>
                <div class="bento-eyebrow" style="margin-bottom:4px;">${t("symptoms_obs")}</div>
                <div style="font-size:0.88rem;color:var(--text-secondary);">${escapeHtml(aiResult.symptoms)}</div>
              </div>

              ${aiResult.cause ? `
                <div>
                  <div class="bento-eyebrow" style="margin-bottom:4px;">${t("likely_cause")}</div>
                  <div style="font-size:0.88rem;color:var(--text-secondary);">${escapeHtml(aiResult.cause)}</div>
                </div>` : ""}

              ${aiResult.solution?.length ? `
                <div>
                  <div class="bento-eyebrow" style="margin-bottom:6px;">${t("rec_solution")}</div>
                  <ol class="ai-solution-list">
                    ${aiResult.solution.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
                  </ol>
                </div>` : ""}

              ${aiResult.irrigationAdvice ? `
                <div class="ai-callout">
                  <strong>${t("irr_advice")}</strong>
                  ${escapeHtml(aiResult.irrigationAdvice)}
                </div>` : ""}

              ${aiResult.prevention ? `
                <div class="ai-callout prevent">
                  <strong>${t("prevention")}</strong>
                  ${escapeHtml(aiResult.prevention)}
                </div>` : ""}

              <div class="ai-disclaimer">
                ${t("ai_disclaimer")}
              </div>
            </div>
          ` : `
            <div class="empty-state" style="flex:1;display:flex;flex-direction:column;justify-content:center;">
              <strong>${t("upload_start")}</strong>
              <span>${aiStatus.state === "ready" ? t("upload_start_sub") : t("ai_temp_unavail")}</span>
            </div>
          `}
        </article>
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${t("recent_scans")}</h2>
            <p class="card-caption">${t("recent_scans_sub")}</p>
          </div>
          ${aiHistory.length ? `<button class="btn btn-secondary btn-sm" data-action="clear-ai-history" type="button">${t("clear_history")}</button>` : ""}
        </div>
        ${aiHistory.length ? `
          <div class="ai-history-list">
            ${aiHistory.map((h) => `
              <button class="ai-history-item" type="button" data-open-scan="${h.id}">
                <img class="ai-history-thumb" src="${h.thumbUrl}" alt="${escapeHtml(h.result.condition)}" />
                <div style="min-width:0;flex:1;">
                  <div class="list-row-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(h.result.condition)}</div>
                  <div class="list-row-sub">${escapeHtml(h.at)}${h.cropHint ? ` · ${escapeHtml(h.cropHint)}` : ""}</div>
                </div>
                <span class="badge ${sevBadge(h.result.severity)}">${h.result.severity === "None" ? t("healthy") : h.result.severity}</span>
              </button>
            `).join("")}
          </div>
        ` : `<div class="empty-state" style="padding:20px 10px;"><strong>${t("no_scans_yet")}</strong>${t("no_scans_sub")}</div>`}
      </section>
    `;
  }

  function renderIrrigation() {
    const runningCount = state.zones.filter((z) => z.running).length;
    const totalArea = state.zones.reduce((s, z) => s + z.areaHa, 0);

    return `
      <section class="card">
        <div class="action-bar">
          <div>
            <h2 class="card-title">Valve Operations</h2>
            <p class="card-caption">${runningCount} running · ${state.zones.length} total zones covering ${fmtArea(totalArea)}</p>
          </div>
          <div class="action-group">
            <button class="btn btn-primary btn-sm" data-action="irrigate-low" type="button">Irrigate Low Zones</button>
            <button class="btn btn-danger-soft btn-sm" data-action="stop-all" type="button">Emergency Stop All</button>
          </div>
        </div>
      </section>

      <section class="zone-grid">
        ${state.zones.map((z) => {
          const st = moistureStatus(z);
          return `
            <div class="zone-card ${z.running ? "irrigating" : ""}">
              <div class="zone-card-head">
                <div>
                  <h3 class="zone-name">${escapeHtml(z.name)}</h3>
                  <div class="zone-meta">${escapeHtml(z.crop)} · ${escapeHtml(z.type)}</div>
                </div>
                <span class="badge ${st.cls}">${z.running ? `Live ${fmtCountdown(z.remainingSec)}` : st.label}</span>
              </div>

              <div class="moisture-block">
                <div class="moisture-row">
                  <span>Current Soil Moisture</span>
                  <strong class="mono">${Math.round(z.moisture)}%</strong>
                </div>
                <div class="progress-track">
                  <div class="progress-fill ${st.bar}" style="width:${Math.min(100, Math.max(4, z.moisture))}%"></div>
                </div>
              </div>

              <div class="zone-stats">
                <div>
                  <div class="mini-stat-label">Soil Temp</div>
                  <div class="mini-stat-val mono">${fmtTemp(z.soilTempC)}</div>
                </div>
                <div>
                  <div class="mini-stat-label">Flow Rate</div>
                  <div class="mini-stat-val mono">${fmtFlow(z.flowRateLpm)}</div>
                </div>
                <div>
                  <div class="mini-stat-label">Area</div>
                  <div class="mini-stat-val mono">${fmtArea(z.areaHa)}</div>
                </div>
              </div>

              <div class="threshold-control">
                <div style="display:flex;justify-content:space-between;">
                  <span>Target Moisture Threshold</span>
                  <strong class="mono" id="th-val-${z.id}">${z.targetMoisture}%</strong>
                </div>
                <input type="range" min="25" max="80" value="${z.targetMoisture}" data-threshold-zone="${z.id}" aria-label="Target moisture for ${escapeHtml(z.name)}" />
              </div>

              <div class="zone-controls">
                <div class="duration-group">
                  <label for="dur-${z.id}">Timer</label>
                  <select id="dur-${z.id}" data-duration-zone="${z.id}">
                    ${[10, 15, 20, 25, 30, 35, 45, 60].map((m) => `<option value="${m}" ${z.durationMin === m ? "selected" : ""}>${m} min</option>`).join("")}
                  </select>
                </div>
                <button class="btn btn-sm ${z.running ? "btn-danger-soft" : "btn-primary"}" data-toggle-zone="${z.id}" type="button">
                  ${z.running ? "Stop Valve" : "Start Irrigation"}
                </button>
              </div>
            </div>`;
        }).join("")}
      </section>
    `;
  }

  function renderSchedules() {
    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Automated Schedules</h2>
            <p class="card-caption">When Auto-Mode is enabled, rain advisories can pause scheduled outdoor cycles.</p>
          </div>
          <button class="btn btn-primary btn-sm" data-action="open-schedule-modal" type="button">+ Add Schedule</button>
        </div>

        <div class="row-list">
          ${state.schedules.length ? state.schedules.map((s) => {
            const z = state.zones.find((item) => item.id === s.zoneId);
            const estL = z ? z.flowRateLpm * s.durationMin : 0;
            return `
              <div class="list-row">
                <div class="list-row-main">
                  <div class="list-row-title">${escapeHtml(z ? z.name : "Removed Zone")} <span class="badge badge-neutral mono">${s.time}</span></div>
                  <div class="list-row-sub">${s.durationMin} min run · Est. ${fmtVol(estL)} per cycle</div>
                  <div class="day-pills">
                    ${DAYS.map((d) => `<span class="day-pill ${s.days.includes(d) ? "on" : ""}">${d}</span>`).join("")}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <label class="switch" aria-label="Toggle schedule">
                    <input type="checkbox" data-toggle-schedule="${s.id}" ${s.enabled ? "checked" : ""} />
                    <span class="slider"></span>
                  </label>
                  <button class="icon-btn" data-delete-schedule="${s.id}" type="button" aria-label="Delete schedule">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
                  </button>
                </div>
              </div>`;
          }).join("") : `<div class="empty-state"><strong>No watering schedules configured</strong>Create a schedule to automate your irrigation valves.</div>`}
        </div>
      </section>
    `;
  }

  function renderCrops() {
    const filters = ["All", "Healthy", "Monitor", "Needs Water"];
    const visible = cropFilter === "All"
      ? state.crops
      : state.crops.filter((c) => c.health === cropFilter);

    return `
      <div class="action-bar">
        <div class="filter-row" role="tablist" aria-label="Filter crops by health">
          ${filters.map((f) => `<button class="chip ${cropFilter === f ? "active" : ""}" data-crop-filter="${f}" type="button">${f}</button>`).join("")}
        </div>
        <button class="btn btn-primary btn-sm" data-action="open-crop-modal" type="button">+ Add Crop</button>
      </div>

      <section class="crop-grid">
        ${visible.length ? visible.map((c) => {
          const badgeCls = c.health === "Healthy" ? "badge-ok" : c.health === "Monitor" ? "badge-warn" : "badge-danger";
          return `
            <article class="card" style="display:flex;flex-direction:column;gap:12px;">
              <div class="zone-card-head">
                <div>
                  <h3 class="zone-name">${escapeHtml(c.name)}</h3>
                  <div class="zone-meta">${escapeHtml(c.field)}</div>
                </div>
                <span class="badge ${badgeCls}">${escapeHtml(c.health)}</span>
              </div>

              <div class="zone-stats">
                <div>
                  <div class="mini-stat-label">Stage</div>
                  <div class="mini-stat-val">${escapeHtml(c.stage)}</div>
                </div>
                <div>
                  <div class="mini-stat-label">Soil</div>
                  <div class="mini-stat-val">${escapeHtml(c.soil)}</div>
                </div>
                <div>
                  <div class="mini-stat-label">Area</div>
                  <div class="mini-stat-val mono">${fmtArea(c.areaHa)}</div>
                </div>
              </div>

              <div style="font-size:0.82rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:4px;">
                <div><strong>Ideal Moisture:</strong> <span class="mono">${c.idealMin}% – ${c.idealMax}%</span></div>
                <div><strong>Planted:</strong> ${escapeHtml(c.planted)} · <strong>Harvest:</strong> ${escapeHtml(c.harvest)}</div>
                ${c.notes ? `<div style="margin-top:4px;color:var(--text-muted);">${escapeHtml(c.notes)}</div>` : ""}
              </div>

              <div style="display:flex;justify-content:flex-end;border-top:1px solid var(--border);padding-top:10px;margin-top:auto;">
                <button class="btn btn-secondary btn-sm" data-delete-crop="${c.id}" type="button">Remove</button>
              </div>
            </article>`;
        }).join("") : `<div class="card empty-state" style="grid-column:1/-1;"><strong>No crops match "${escapeHtml(cropFilter)}"</strong>Try another filter or add a new crop record.</div>`}
      </section>
    `;
  }

  function renderWeather() {
    const today = state.forecast[0] || { icon: "sun", highC: 28, lowC: 15, rainChance: 10 };
    const curTemp = liveWeather.isLive ? liveWeather.currentTempC : today.highC;
    const curIcon = liveWeather.isLive ? liveWeather.icon : today.icon;
    const condLabel = liveWeather.isLive
      ? liveWeather.condLabel
      : (today.icon === "rain" ? "Rain Likely" : today.icon === "partly" ? "Partly Sunny" : "Clear & Sunny");
    const rainNow = liveWeather.isLive ? liveWeather.rainChance : today.rainChance;
    const uvText = liveWeather.uvIndex >= 8 ? "Very High" : liveWeather.uvIndex >= 6 ? "Moderate-High" : liveWeather.uvIndex >= 3 ? "Moderate" : "Low";
    const humText = liveWeather.humidity >= 75 ? "Humid air" : liveWeather.humidity <= 35 ? "Dry air" : "Balanced air";
    const windText = liveWeather.windKmh >= 25 ? "Breezy" : liveWeather.windKmh >= 12 ? "Moderate breeze" : "Light breeze";

    const hourly = liveWeather.hourly.length
      ? liveWeather.hourly
      : [
          { time: "Now", icon: curIcon, tempC: curTemp, rain: rainNow },
          { time: "2 PM", icon: "sun", tempC: today.highC, rain: 10 },
          { time: "4 PM", icon: "partly", tempC: today.highC - 1, rain: 15 },
          { time: "6 PM", icon: "partly", tempC: today.highC - 4, rain: 20 },
          { time: "8 PM", icon: "partly", tempC: today.highC - 7, rain: 25 },
          { time: "10 PM", icon: "rain", tempC: today.lowC + 4, rain: 40 },
          { time: "12 AM", icon: "rain", tempC: today.lowC + 2, rain: 55 },
          { time: "2 AM", icon: "partly", tempC: today.lowC + 1, rain: 30 }
        ];

    return `
      <!-- Live Location Search & GPS Bar -->
      <section class="weather-toolbar card">
        <form id="weatherSearchForm" class="weather-search-form">
          <input id="weatherCityInput" type="text" placeholder="${t("search_city_ph")}" autocomplete="off" />
          <button class="btn btn-primary btn-sm" type="submit" ${liveWeather.loading ? "disabled" : ""}>${t("search")}</button>
        </form>
        <div class="weather-toolbar-actions">
          <button class="btn btn-secondary btn-sm" data-action="weather-gps" type="button" ${liveWeather.loading ? "disabled" : ""}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/></svg>
            ${t("use_gps")}
          </button>
          <button class="btn btn-secondary btn-sm" data-action="weather-refresh" type="button" ${liveWeather.loading ? "disabled" : ""}>
            ${liveWeather.loading ? t("updating") : t("refresh")}
          </button>
        </div>
      </section>

      ${liveWeather.error ? `<div class="alert-item warn" style="margin:0;"><div><div class="list-row-title">Weather notice</div><div class="list-row-sub" style="color:var(--text-secondary);">${escapeHtml(liveWeather.error)}</div></div></div>` : ""}

      <!-- Rich Sky-Blue Weather Hero Card -->
      <section class="weather-hero-card">
        <div class="weather-hero-top">
          <div class="weather-hero-main">
            <div class="weather-hero-icon">${weatherSvg(curIcon)}</div>
            <div>
              <div class="weather-hero-temp mono">${fmtTemp(curTemp)}</div>
              <div class="weather-hero-cond">${escapeHtml(condLabel)} · ${escapeHtml(state.settings.location)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="weather-hero-pill">${liveWeather.isLive ? `${t("live")} · ${liveWeather.updatedAt}` : t("sample_data")}</span>
            <span class="weather-hero-pill">H ${fmtTemp(today.highC)} · L ${fmtTemp(today.lowC)}</span>
          </div>
        </div>

        <div class="weather-stat-grid">
          <div class="hero-stat">
            <span class="hero-stat-label">${t("humidity")}</span>
            <strong class="hero-stat-value mono">${liveWeather.humidity}%</strong>
            <span class="hero-stat-sub">${humText}</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">${t("wind")}</span>
            <strong class="hero-stat-value mono">${liveWeather.windKmh} <span style="font-size:0.72rem;font-weight:600;opacity:0.85;">km/h</span></strong>
            <span class="hero-stat-sub">${windText}</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">${t("rain_chance")}</span>
            <strong class="hero-stat-value mono">${rainNow}%</strong>
            <span class="hero-stat-sub">ET0 ${liveWeather.et0Mm} mm/d</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">${t("uv_index")}</span>
            <strong class="hero-stat-value mono">${liveWeather.uvIndex}</strong>
            <span class="hero-stat-sub">${uvText}</span>
          </div>
        </div>
      </section>

      <!-- Hourly Forecast Scroll Strip -->
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${t("hourly_forecast")}</h2>
            <p class="card-caption">${t("hourly_sub")}</p>
          </div>
        </div>
        <div class="hourly-strip">
          ${hourly.map((h, i) => `
            <div class="hourly-item ${i === 0 ? "now" : ""}">
              <span class="hourly-time">${escapeHtml(h.time)}</span>
              ${weatherSvg(h.icon)}
              <strong class="hourly-temp mono">${fmtTemp(h.tempC)}</strong>
              <span class="forecast-rain">${h.rain}%</span>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- 7-Day Forecast -->
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${t("seven_day_forecast")}</h2>
            <p class="card-caption">${escapeHtml(state.settings.location)} · ${liveWeather.isLive ? t("live") : t("sample_data")}</p>
          </div>
          <span class="badge badge-water">ET0 ${liveWeather.et0Mm} mm/day</span>
        </div>
        <div class="forecast-strip">
          ${state.forecast.map((d, idx) => `
            <div class="forecast-day ${idx === 0 ? "today" : ""}">
              <div class="forecast-name">${d.day}</div>
              ${weatherSvg(d.icon)}
              <div class="forecast-temps mono">${fmtTemp(d.highC)} <span style="color:var(--text-muted);font-weight:500;">/ ${fmtTemp(d.lowC)}</span></div>
              <div class="forecast-rain">${d.rainChance}% ${t("rain")}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Weather Alerts & Advisories -->
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${t("weather_alerts")}</h2>
            <p class="card-caption">${t("alerts_sub")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" data-action="clear-alerts" type="button">${t("clear_acknowledged")}</button>
        </div>
        ${state.alerts.length ? state.alerts.map((a) => `
          <div class="alert-item ${a.severity} ${a.acknowledged ? "acknowledged" : ""}">
            <div>
              <div class="list-row-title">${escapeHtml(a.title)}</div>
              <div class="list-row-sub" style="color:var(--text-secondary);">${escapeHtml(a.detail)}</div>
              <div class="list-row-sub">${escapeHtml(a.time)}</div>
            </div>
            <button class="btn btn-secondary btn-sm" data-ack-alert="${a.id}" type="button">
              ${a.acknowledged ? "Done" : "Acknowledge"}
            </button>
          </div>
        `).join("") : `<div class="empty-state"><strong>All clear</strong>No active alerts right now.</div>`}
      </section>
    `;
  }

  function renderSettings() {
    const s = state.settings;
    return `
      <section class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">${t("profile_title")}</h2>
              <p class="card-caption">${t("profile_sub")}</p>
            </div>
          </div>
        <form id="settingsForm" class="form-grid">
          <div class="form-field full">
            <label for="setAppLang">${t("app_language")}</label>
            <select id="setAppLang" name="lang">
              <option value="en" ${getLang() === "en" ? "selected" : ""}>English</option>
              <option value="hi" ${getLang() === "hi" ? "selected" : ""}>हिन्दी (Hindi)</option>
              <option value="hinglish" ${getLang() === "hinglish" ? "selected" : ""}>Hinglish</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="setUserName">${t("your_name")}</label>
            <input id="setUserName" name="userName" type="text" value="${escapeHtml(s.userName || "Farmer")}" required />
          </div>
          <div class="form-field">
            <label for="setFarmName">${t("farm_name")}</label>
            <input id="setFarmName" name="farmName" type="text" value="${escapeHtml(s.farmName)}" required />
          </div>
          <div class="form-field">
            <label for="setLocation">${t("location_sector")}</label>
            <input id="setLocation" name="location" type="text" value="${escapeHtml(s.location)}" required />
          </div>
          <div class="form-field">
            <label for="setTempUnit">${t("temp_unit")}</label>
            <select id="setTempUnit" name="tempUnit">
              <option value="C" ${s.tempUnit === "C" ? "selected" : ""}>Celsius (°C)</option>
              <option value="F" ${s.tempUnit === "F" ? "selected" : ""}>Fahrenheit (°F)</option>
            </select>
          </div>
          <div class="form-field">
            <label for="setVolumeUnit">${t("vol_unit")}</label>
            <select id="setVolumeUnit" name="volumeUnit">
              <option value="L" ${s.volumeUnit === "L" ? "selected" : ""}>Liters (L / L/min)</option>
              <option value="gal" ${s.volumeUnit === "gal" ? "selected" : ""}>US Gallons (gal / gpm)</option>
            </select>
          </div>
          <div class="form-field">
            <label for="setAreaUnit">${t("area_unit")}</label>
            <select id="setAreaUnit" name="areaUnit">
              <option value="ha" ${s.areaUnit === "ha" ? "selected" : ""}>Hectares (ha)</option>
              <option value="ac" ${s.areaUnit === "ac" ? "selected" : ""}>Acres (ac)</option>
            </select>
          </div>
          <div class="form-field">
            <label for="setBudget">${t("daily_budget")}</label>
            <input id="setBudget" name="dailyBudgetL" type="number" min="500" step="100" value="${s.dailyBudgetL}" required />
          </div>
          <div class="form-field full" style="flex-direction:row;align-items:center;justify-content:space-between;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
            <div>
              <div style="font-size:0.86rem;font-weight:700;">${t("auto_mode_title")}</div>
              <div style="font-size:0.78rem;color:var(--text-muted);">${t("auto_mode_sub")}</div>
            </div>
            <label class="switch" aria-label="Toggle Auto-Mode">
              <input id="setAutoMode" name="autoMode" type="checkbox" ${s.autoMode ? "checked" : ""} />
              <span class="slider"></span>
            </label>
          </div>
          <div class="form-field full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:10px;padding-top:6px;flex-wrap:wrap;">
            <button class="btn btn-secondary" data-action="sign-out" type="button" style="margin-right:auto;">${t("sign_out")}</button>
            <button class="btn btn-danger-soft" data-action="reset-demo" type="button">${t("reset_demo_data")}</button>
            <button class="btn btn-primary" type="submit">${t("save_profile")}</button>
          </div>
        </form>
      </section>

      <section class="card">
        <h2 class="card-title">${t("help_quick_links")}</h2>
        <p class="card-caption" style="margin-bottom:12px;">${t("help_quick_sub")}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="btn btn-primary btn-sm" data-view="help" type="button">${t("open_help_guide")}</button>
          <button class="btn btn-secondary btn-sm" data-view="crops" type="button">${t("open_crops")}</button>
          <button class="btn btn-secondary btn-sm" data-view="weather" type="button">${t("open_weather")}</button>
          <button class="btn btn-secondary btn-sm" data-view="ai-scan" type="button">${t("open_ai_scan")}</button>
        </div>
      </section>
    `;
  }

  function renderHelp() {
    const isHi = helpLang === "hi";
    const steps = isHi
      ? [
          {
            num: "1",
            title: "Home Screen (Dashboard)",
            color: "green",
            desc: "Yahan ek nazar mein sab kuch dikhta hai — live weather, Soil Moisture ring, Monthly Water Usage graph, aur Irrigation Zone card jo batata hai paani dalna hai ya nahi, kab dalna hai, aur kitna time.",
            cta: "Go to Home",
            view: "overview"
          },
          {
            num: "2",
            title: "Weather (Live Mausam)",
            color: "water",
            desc: "Weather tab khol kar apna gaon ya city search karo, ya 'Use GPS' dabao. Real temperature, humidity, hawa (wind), baarish ka chance, aur aane wale 7 din ka forecast turant mil jayega.",
            cta: "Open Weather",
            view: "weather"
          },
          {
            num: "3",
            title: "AI Scan (Fasal Doctor)",
            color: "emerald",
            desc: "Apni fasal, patte (leaf), phal, ya mitti ki saaf photo upload karo ya camera se khicho. Language chuno (English, Hinglish, Hindi) aur 'Analyze with AI' dabao — AI bimari/condition aur aasan ilaj bata dega.",
            cta: "Try AI Scan",
            view: "ai-scan"
          },
          {
            num: "4",
            title: "Schedules (Auto Paani)",
            color: "amber",
            desc: "Apni marzi se watering ka time, din (Mon–Sun), aur duration set karo. Switch ON/OFF karke kabhi bhi automatic paani chalu ya band kar sakte ho.",
            cta: "Open Schedules",
            view: "schedules"
          },
          {
            num: "5",
            title: "Profile & Dark/Day Mode",
            color: "purple",
            desc: "Profile mein apna naam, farm ka naam, units (°C/°F, L/gal, ha/ac), aur daily water budget change karo. Upar header se kabhi bhi Day ya Dark mode switch kar sakte ho.",
            cta: "Open Profile",
            view: "settings"
          }
        ]
      : [
          {
            num: "1",
            title: "Home Screen (Overview)",
            color: "green",
            desc: "See everything at a glance — live weather, Soil Moisture ring, Monthly Water Usage chart, and the Irrigation Zone card that clearly tells you if water is needed, when to water, and for how long.",
            cta: "Go to Home",
            view: "overview"
          },
          {
            num: "2",
            title: "Weather (Live Forecast)",
            color: "water",
            desc: "Open the Weather tab, search your city or village, or tap 'Use GPS'. You immediately get live temperature, humidity, wind speed, rain chance, hourly updates, and a 7-day forecast.",
            cta: "Open Weather",
            view: "weather"
          },
          {
            num: "3",
            title: "AI Scan (Crop Doctor)",
            color: "emerald",
            desc: "Upload or take a clear photo of a leaf, crop, fruit, or soil in daylight. Choose English, Hinglish, or Hindi and tap 'Analyze with AI' to get the condition, cause, solution steps, and watering advice.",
            cta: "Try AI Scan",
            view: "ai-scan"
          },
          {
            num: "4",
            title: "Schedules (Auto Watering)",
            color: "amber",
            desc: "Set automatic watering times, repeat days, and duration for any zone. Flip the toggle switch on or off anytime.",
            cta: "Open Schedules",
            view: "schedules"
          },
          {
            num: "5",
            title: "Profile & Day / Dark Mode",
            color: "purple",
            desc: "Update your name, farm name, units (°C/°F, L/gal, ha/ac), and daily water budget inside Profile. Switch between Day and Dark mode using the Sun/Moon button in the header.",
            cta: "Open Profile",
            view: "settings"
          }
        ];

    const tips = isHi
      ? [
          "AI Scan ke liye din ki roshni mein close-up photo lo taaki sahi jawab mile.",
          "Photos apne aap compress ho jati hain, toh slow internet par bhi fast upload hota hai.",
          "Home screen ke 'Soil Temperature' button se har zone ki mitti ka temperature check kar sakte ho.",
          "Severe fasal bimari ya dawai ke liye hamesha local krishi expert se zaroor confirm karo."
        ]
      : [
          "Take AI Scan photos in bright daylight and close up for the most accurate results.",
          "Photos are automatically compressed in your browser so uploads stay fast on mobile data.",
          "Tap 'Soil Temperature' on Home to check root-zone warmth across all fields.",
          "Always confirm severe crop diseases or chemical treatments with a local agricultural expert."
        ];

    return `
      <section class="help-hero-card">
        <div>
          <span class="help-eyebrow">${isHi ? "Aasan Guide" : "Simple Guide"}</span>
          <h2 class="help-hero-title">${isHi ? "AGRINEX kaise use kare?" : "How to use AGRINEX"}</h2>
          <p class="help-hero-sub">${isHi ? "Bas 5 simple steps mein apna farm, weather aur AI crop scan smartly manage karo." : "Manage your farm, live weather, watering schedule, and AI crop checks in 5 simple steps."}</p>
        </div>
        <div class="help-lang-switch" role="tablist" aria-label="Help language">
          <button class="chip ${helpLang === "en" ? "active" : ""}" data-help-lang="en" type="button">Easy English</button>
          <button class="chip ${helpLang === "hi" ? "active" : ""}" data-help-lang="hi" type="button">Hinglish</button>
        </div>
      </section>

      <section class="help-steps-grid">
        ${steps.map((st) => `
          <article class="card help-step-card">
            <div class="help-step-top">
              <span class="help-step-num ${st.color}">${st.num}</span>
              <h3 class="help-step-title">${escapeHtml(st.title)}</h3>
            </div>
            <p class="help-step-desc">${escapeHtml(st.desc)}</p>
            <button class="btn btn-secondary btn-sm help-step-btn" data-view="${st.view}" type="button">${escapeHtml(st.cta)} →</button>
          </article>
        `).join("")}
      </section>

      <!-- Connect Soil Sensor Hardware (Bluetooth & Wi-Fi) -->
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${isHi ? "Sensor Device Kaise Connect Kare? (Bluetooth & Wi-Fi)" : "Connect Soil Sensor Device (Bluetooth & Wi-Fi)"}</h2>
            <p class="card-caption">${isHi ? "Mitti ki nami (moisture) aur temperature live dekhne ke liye device connect karein" : "Pair your AGRINEX sensor to view live soil moisture & soil temperature readings"}</p>
          </div>
        </div>

        <div class="help-connect-grid">
          <div class="help-connect-box bt">
            <div class="help-connect-head">
              <span class="help-connect-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/></svg>
              </span>
              <div>
                <h3>${isHi ? "Bluetooth Se Connect" : "Connect via Bluetooth"}</h3>
                <span>${isHi ? "Khet mein paas se quick setup" : "Quick nearby pairing in the field"}</span>
              </div>
            </div>
            <ol class="help-connect-steps">
              ${isHi ? `
                <li>Sensor device ko <strong>ON</strong> karein (blue light blink karegi).</li>
                <li>Apne phone ka <strong>Bluetooth ON</strong> karein aur device ke paas rahein.</li>
                <li>Phone settings ya app mein <strong>AGRINEX-Sensor</strong> choose karke pair karein.</li>
                <li>Connect hote hi <strong>Soil Moisture</strong> aur <strong>Soil Temperature</strong> app mein show hone lagenge.</li>
              ` : `
                <li>Turn <strong>ON</strong> your soil sensor device (the blue light will blink).</li>
                <li>Switch <strong>ON Bluetooth</strong> on your phone and stand close to the device.</li>
                <li>Select <strong>AGRINEX-Sensor</strong> to pair with the app.</li>
                <li>Once paired, live <strong>Soil Moisture</strong> and <strong>Soil Temperature</strong> appear automatically.</li>
              `}
            </ol>
          </div>

          <div class="help-connect-box wifi">
            <div class="help-connect-head">
              <span class="help-connect-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
              </span>
              <div>
                <h3>${isHi ? "Wi-Fi Se Connect" : "Connect via Wi-Fi"}</h3>
                <span>${isHi ? "Kahin se bhi 24×7 live reading" : "Remote 24/7 live readings anywhere"}</span>
              </div>
            </div>
            <ol class="help-connect-steps">
              ${isHi ? `
                <li>Device ko <strong>ON</strong> karein aur phone Wi-Fi mein <strong>AGRINEX-Setup</strong> se connect karein (ya Bluetooth se setup kholein).</li>
                <li>Screen par apna <strong>2.4 GHz farm/home Wi-Fi naam</strong> select karein.</li>
                <li>Apna Wi-Fi <strong>password</strong> daal kar <strong>Save &amp; Connect</strong> dabayein.</li>
                <li>Green light steady hote hi device online ho jayega — ab kahin se bhi live reading dekho!</li>
              ` : `
                <li>Power <strong>ON</strong> the device and join the <strong>AGRINEX-Setup</strong> Wi-Fi hotspot on your phone (or open setup via Bluetooth).</li>
                <li>Choose your <strong>2.4 GHz home or farm Wi-Fi network</strong>.</li>
                <li>Enter the Wi-Fi <strong>password</strong> and tap <strong>Save &amp; Connect</strong>.</li>
                <li>When the green light turns solid, your sensor is online — check live readings from anywhere!</li>
              `}
            </ol>
          </div>
        </div>

        <div class="help-led-row">
          <span class="help-led-pill"><i class="led blue"></i>${isHi ? "Blue Blinking = Pair karne ke liye ready" : "Blue Blinking = Ready to pair"}</span>
          <span class="help-led-pill"><i class="led green"></i>${isHi ? "Green Solid = Connected" : "Green Solid = Connected"}</span>
          <span class="help-led-pill"><i class="led amber"></i>${isHi ? "Amber Blinking = Weak Wi-Fi / Low Battery" : "Amber Blinking = Weak signal / Low battery"}</span>
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${isHi ? "Quick Tips (Zaroori Baatein)" : "Quick Tips"}</h2>
            <p class="card-caption">${isHi ? "Best result ke liye in baaton ka dhyan rakho" : "Helpful reminders for best results"}</p>
          </div>
        </div>
        <ul class="help-tips-list">
          ${tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     Modals
     ------------------------------------------------------------------ */
  function openScheduleModal() {
    if (!state.zones.length) {
      showToast("Add an irrigation zone first");
      return;
    }
    const selectedDays = new Set(["Mon", "Wed", "Fri"]);
    openModal(
      "New Watering Schedule",
      `
      <form id="scheduleForm" class="form-grid">
        <div class="form-field full">
          <label for="schZone">Irrigation Zone</label>
          <select id="schZone" name="zoneId" required>
            ${state.zones.map((z) => `<option value="${z.id}">${escapeHtml(z.name)} (${escapeHtml(z.crop)})</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label for="schTime">Start Time</label>
          <input id="schTime" name="time" type="time" value="06:00" required />
        </div>
        <div class="form-field">
          <label for="schDur">Duration (minutes)</label>
          <input id="schDur" name="durationMin" type="number" min="5" max="120" value="25" required />
        </div>
        <div class="form-field full">
          <label>Repeat Days</label>
          <div class="day-selector" id="modalDaySelector">
            ${DAYS.map((d) => `<button type="button" data-day="${d}" class="${selectedDays.has(d) ? "selected" : ""}">${d}</button>`).join("")}
          </div>
        </div>
        <div class="modal-footer full">
          <button class="btn btn-secondary" type="button" data-action="close-modal">Cancel</button>
          <button class="btn btn-primary" type="submit">Create Schedule</button>
        </div>
      </form>`
    );

    document.getElementById("modalDaySelector").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-day]");
      if (!btn) return;
      const d = btn.dataset.day;
      if (selectedDays.has(d)) selectedDays.delete(d);
      else selectedDays.add(d);
      btn.classList.toggle("selected");
    });

    document.getElementById("scheduleForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!selectedDays.size) {
        showToast("Pick at least one day");
        return;
      }
      const fd = new FormData(e.target);
      state.schedules.push({
        id: `s-${Date.now()}`,
        zoneId: fd.get("zoneId"),
        time: fd.get("time"),
        durationMin: Number(fd.get("durationMin")) || 20,
        days: DAYS.filter((d) => selectedDays.has(d)),
        enabled: true
      });
      saveState();
      closeModal();
      render();
      showToast("Schedule added");
    });
  }

  function openZoneModal() {
    openModal(
      "Add Irrigation Zone",
      `
      <form id="zoneForm" class="form-grid">
        <div class="form-field full">
          <label for="znName">Zone Name</label>
          <input id="znName" name="name" type="text" placeholder="e.g. East Berry Patch" required />
        </div>
        <div class="form-field">
          <label for="znCrop">Crop</label>
          <input id="znCrop" name="crop" type="text" placeholder="e.g. Blueberries" required />
        </div>
        <div class="form-field">
          <label for="znType">System Type</label>
          <select id="znType" name="type">
            <option>Drip</option>
            <option>Micro-Drip</option>
            <option>Sprinkler</option>
            <option>Pivot</option>
          </select>
        </div>
        <div class="form-field">
          <label for="znArea">Area (hectares)</label>
          <input id="znArea" name="areaHa" type="number" step="0.1" min="0.1" value="1.2" required />
        </div>
        <div class="form-field">
          <label for="znFlow">Flow Rate (L/min)</label>
          <input id="znFlow" name="flowRateLpm" type="number" min="2" value="24" required />
        </div>
        <div class="modal-footer full">
          <button class="btn btn-secondary" type="button" data-action="close-modal">Cancel</button>
          <button class="btn btn-primary" type="submit">Add Zone</button>
        </div>
      </form>`
    );

    document.getElementById("zoneForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.zones.push({
        id: `z-${Date.now()}`,
        name: String(fd.get("name")).trim(),
        crop: String(fd.get("crop")).trim(),
        type: String(fd.get("type")),
        areaHa: Number(fd.get("areaHa")) || 1.0,
        moisture: 48,
        targetMoisture: 55,
        soilTempC: 21,
        flowRateLpm: Number(fd.get("flowRateLpm")) || 20,
        durationMin: 20,
        running: false,
        remainingSec: 0
      });
      saveState();
      closeModal();
      render();
      showToast("Irrigation zone added");
    });
  }

  function openCropModal() {
    openModal(
      "Add Crop & Field",
      `
      <form id="cropForm" class="form-grid">
        <div class="form-field">
          <label for="crName">Crop Name</label>
          <input id="crName" name="name" type="text" placeholder="e.g. Bell Pepper" required />
        </div>
        <div class="form-field">
          <label for="crField">Field / Block</label>
          <input id="crField" name="field" type="text" placeholder="e.g. Shade House B" required />
        </div>
        <div class="form-field">
          <label for="crStage">Growth Stage</label>
          <select id="crStage" name="stage">
            <option>Seedling</option>
            <option>Vegetative</option>
            <option>Flowering</option>
            <option>Fruiting</option>
            <option>Harvest Ready</option>
          </select>
        </div>
        <div class="form-field">
          <label for="crSoil">Soil Type</label>
          <input id="crSoil" name="soil" type="text" value="Loam" required />
        </div>
        <div class="form-field">
          <label for="crArea">Area (hectares)</label>
          <input id="crArea" name="areaHa" type="number" step="0.1" min="0.1" value="0.8" required />
        </div>
        <div class="form-field">
          <label for="crHealth">Status</label>
          <select id="crHealth" name="health">
            <option>Healthy</option>
            <option>Monitor</option>
            <option>Needs Water</option>
          </select>
        </div>
        <div class="form-field full">
          <label for="crNotes">Notes</label>
          <textarea id="crNotes" name="notes" rows="2" placeholder="Optional agronomy notes..."></textarea>
        </div>
        <div class="modal-footer full">
          <button class="btn btn-secondary" type="button" data-action="close-modal">Cancel</button>
          <button class="btn btn-primary" type="submit">Save Crop</button>
        </div>
      </form>`
    );

    document.getElementById("cropForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.crops.push({
        id: `c-${Date.now()}`,
        name: String(fd.get("name")).trim(),
        field: String(fd.get("field")).trim(),
        stage: String(fd.get("stage")),
        soil: String(fd.get("soil")).trim(),
        areaHa: Number(fd.get("areaHa")) || 0.8,
        idealMin: 45,
        idealMax: 65,
        planted: new Date().toISOString().slice(0, 10),
        harvest: "TBD",
        health: String(fd.get("health")),
        notes: String(fd.get("notes")).trim()
      });
      saveState();
      closeModal();
      render();
      showToast("Crop record saved");
    });
  }

  /* ------------------------------------------------------------------
     Actions & Simulation Loop
     ------------------------------------------------------------------ */
  function toggleZone(zoneId) {
    const z = state.zones.find((item) => item.id === zoneId);
    if (!z) return;
    if (z.running) {
      z.running = false;
      z.remainingSec = 0;
      showToast(`Stopped ${z.name}`);
    } else {
      z.running = true;
      z.remainingSec = z.durationMin * 60;
      showToast(`Started ${z.name} for ${z.durationMin} min`);
    }
    saveState();
    render();
  }

  function irrigateLowZones() {
    let count = 0;
    state.zones.forEach((z) => {
      if (!z.running && z.moisture < z.targetMoisture - 4) {
        z.running = true;
        z.remainingSec = z.durationMin * 60;
        count++;
      }
    });
    if (count > 0) {
      saveState();
      render();
      showToast(`Started ${count} low-moisture zone${count > 1 ? "s" : ""}`);
    } else {
      showToast("No idle zones are below threshold");
    }
  }

  function stopAllZones() {
    let count = 0;
    state.zones.forEach((z) => {
      if (z.running) {
        z.running = false;
        z.remainingSec = 0;
        count++;
      }
    });
    saveState();
    render();
    showToast(count ? `Stopped ${count} active valve${count > 1 ? "s" : ""}` : "All valves are already idle");
  }

  function openSoilTempModal() {
    const temps = state.zones.map((z) => z.soilTempC);
    const avgC = temps.length ? temps.reduce((s, t) => s + t, 0) / temps.length : 0;
    const minC = temps.length ? Math.min(...temps) : 0;
    const maxC = temps.length ? Math.max(...temps) : 0;

    openModal(
      "Soil Temperature",
      `
      <div class="zone-stats" style="margin-bottom:4px;">
        <div>
          <div class="mini-stat-label">Average</div>
          <div class="mini-stat-val mono">${fmtTemp(avgC)}</div>
        </div>
        <div>
          <div class="mini-stat-label">Lowest</div>
          <div class="mini-stat-val mono">${fmtTemp(minC)}</div>
        </div>
        <div>
          <div class="mini-stat-label">Highest</div>
          <div class="mini-stat-val mono">${fmtTemp(maxC)}</div>
        </div>
      </div>
      <div class="row-list">
        ${state.zones.map((z) => {
          const status = z.soilTempC >= 26 ? { label: "Warm", cls: "badge-warn" }
            : z.soilTempC <= 15 ? { label: "Cool", cls: "badge-water" }
            : { label: "Ideal", cls: "badge-ok" };
          return `
            <div class="list-row">
              <div class="list-row-main">
                <div class="list-row-title">${escapeHtml(z.name)}</div>
                <div class="list-row-sub">${escapeHtml(z.crop)} · ${escapeHtml(z.type)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="badge ${status.cls}">${status.label}</span>
                <strong class="mono" style="font-size:1rem;">${fmtTemp(z.soilTempC)}</strong>
              </div>
            </div>`;
        }).join("")}
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" type="button" data-action="close-modal">Close</button>
      </div>`
    );
  }

  function resetDemoData() {
    state = clone(DEFAULT_STATE);
    saveState();
    render();
    showToast("Demo data restored");
  }

  // Live 1-second simulation tick for active valves
  setInterval(() => {
    let changed = false;
    state.zones.forEach((z) => {
      if (z.running) {
        changed = true;
        z.remainingSec = Math.max(0, z.remainingSec - 1);
        z.moisture = Math.min(92, z.moisture + 0.08);
        state.weeklyWater[state.weeklyWater.length - 1].usedL += z.flowRateLpm / 60;
        if (z.remainingSec === 0) {
          z.running = false;
          showToast(`${z.name} completed cycle`);
        }
      }
    });
    if (changed) {
      saveState();
      const active = document.activeElement;
      const interacting = active && (active.tagName === "INPUT" || active.tagName === "SELECT") && active.closest("#appContent");
      if (!interacting && (currentView === "overview" || currentView === "irrigation")) {
        render();
      } else {
        updateChrome();
      }
    }
  }, 1000);

  /* ------------------------------------------------------------------
     Render & Event Delegation
     ------------------------------------------------------------------ */
  function render() {
    updateChrome();
    const content = document.getElementById("appContent");
    switch (currentView) {
      case "overview": content.innerHTML = renderOverview(); break;
      case "ai-scan": content.innerHTML = renderAiScan(); break;
      case "irrigation": content.innerHTML = renderIrrigation(); break;
      case "schedules": content.innerHTML = renderSchedules(); break;
      case "crops": content.innerHTML = renderCrops(); break;
      case "weather": content.innerHTML = renderWeather(); break;
      case "help": content.innerHTML = renderHelp(); break;
      case "settings": content.innerHTML = renderSettings(); break;
    }

    if (currentView === "ai-scan") {
      const fileInput = document.getElementById("aiFileInput");
      const dropzone = document.getElementById("aiDropzone");
      const chooseBtn = document.getElementById("aiChooseBtn");
      const analyzeBtn = document.getElementById("aiAnalyzeBtn");
      const cropInput = document.getElementById("aiCropHint");
      const langSelect = document.getElementById("aiLanguage");

      const handleFile = async (file) => {
        if (!file || !file.type.startsWith("image/")) {
          showToast("Please select a valid image file");
          return;
        }
        try {
          aiSelectedImage = await compressImageFile(file);
          aiError = "";
          aiResult = null;
          render();
        } catch (err) {
          showToast(err.message || "Could not load image");
        }
      };

      if (dropzone && fileInput) {
        dropzone.addEventListener("click", () => { if (!aiAnalyzing) fileInput.click(); });
        dropzone.addEventListener("keydown", (ev) => {
          if ((ev.key === "Enter" || ev.key === " ") && !aiAnalyzing) {
            ev.preventDefault();
            fileInput.click();
          }
        });
        dropzone.addEventListener("dragover", (ev) => { ev.preventDefault(); dropzone.classList.add("dragover"); });
        dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
        dropzone.addEventListener("drop", (ev) => {
          ev.preventDefault();
          dropzone.classList.remove("dragover");
          handleFile(ev.dataTransfer?.files?.[0]);
        });
        fileInput.addEventListener("change", () => handleFile(fileInput.files?.[0]));
      }
      if (chooseBtn && fileInput) chooseBtn.addEventListener("click", () => fileInput.click());
      if (analyzeBtn) analyzeBtn.addEventListener("click", runAiScan);
      if (cropInput) cropInput.addEventListener("input", () => { aiCropHint = cropInput.value; });
      if (langSelect) langSelect.addEventListener("change", () => { aiLanguage = langSelect.value; });
    }

    const weatherSearchForm = document.getElementById("weatherSearchForm");
    if (weatherSearchForm) {
      weatherSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const city = document.getElementById("weatherCityInput")?.value || "";
        searchWeatherCity(city);
      });
    }

    const settingsForm = document.getElementById("settingsForm");
    if (settingsForm) {
      settingsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(settingsForm);
        state.settings.userName = String(fd.get("userName")).trim() || "Farmer";
        state.settings.farmName = String(fd.get("farmName")).trim() || "My Farm";
        state.settings.location = String(fd.get("location")).trim() || "Sector 1";
        state.settings.tempUnit = String(fd.get("tempUnit"));
        state.settings.volumeUnit = String(fd.get("volumeUnit"));
        state.settings.areaUnit = String(fd.get("areaUnit"));
        state.settings.dailyBudgetL = Math.max(500, Number(fd.get("dailyBudgetL")) || 4500);
        state.settings.autoMode = Boolean(settingsForm.querySelector("#setAutoMode")?.checked);
        const pickedLang = String(fd.get("lang") || state.settings.lang);
        if (["en", "hi", "hinglish"].includes(pickedLang)) {
          state.settings.lang = pickedLang;
          helpLang = pickedLang === "en" ? "en" : "hi";
          aiLanguage = pickedLang === "hi" ? "Hindi" : pickedLang === "hinglish" ? "Hinglish" : "English";
        }
        saveState();
        render();
        showToast(getLang() === "hi" ? "प्रोफाइल सेव हो गई" : "Profile saved");
      });
    }
  }

  document.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) {
      currentView = viewBtn.dataset.view;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const zoneToggle = e.target.closest("[data-toggle-zone]");
    if (zoneToggle) {
      toggleZone(zoneToggle.dataset.toggleZone);
      return;
    }

    const delSchedule = e.target.closest("[data-delete-schedule]");
    if (delSchedule) {
      state.schedules = state.schedules.filter((s) => s.id !== delSchedule.dataset.deleteSchedule);
      saveState();
      render();
      showToast("Schedule deleted");
      return;
    }

    const delCrop = e.target.closest("[data-delete-crop]");
    if (delCrop) {
      state.crops = state.crops.filter((c) => c.id !== delCrop.dataset.deleteCrop);
      saveState();
      render();
      showToast("Crop removed");
      return;
    }

    const cropFilterBtn = e.target.closest("[data-crop-filter]");
    if (cropFilterBtn) {
      cropFilter = cropFilterBtn.dataset.cropFilter;
      render();
      return;
    }

    const helpLangBtn = e.target.closest("[data-help-lang]");
    if (helpLangBtn) {
      helpLang = helpLangBtn.dataset.helpLang;
      render();
      return;
    }

    const ackBtn = e.target.closest("[data-ack-alert]");
    if (ackBtn) {
      const a = state.alerts.find((item) => item.id === ackBtn.dataset.ackAlert);
      if (a) {
        a.acknowledged = !a.acknowledged;
        saveState();
        render();
      }
      return;
    }

    const scanHistBtn = e.target.closest("[data-open-scan]");
    if (scanHistBtn) {
      const item = aiHistory.find((h) => h.id === scanHistBtn.dataset.openScan);
      if (item) {
        aiResult = item.result;
        aiSelectedImage = { dataUrl: item.thumbUrl, thumbUrl: item.thumbUrl, base64: "", mimeType: "image/jpeg", name: "scan.jpg" };
        aiCropHint = item.cropHint || "";
        aiError = "";
        render();
        showToast("Loaded saved scan");
      }
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === "irrigate-low") irrigateLowZones();
      else if (action === "stop-all") stopAllZones();
      else if (action === "open-schedule-modal") openScheduleModal();
      else if (action === "open-crop-modal") openCropModal();
      else if (action === "open-soil-temp-modal") openSoilTempModal();
      else if (action === "close-modal") closeModal();
      else if (action === "sign-out") signOut();
      else if (action === "weather-gps") useGpsLocation();
      else if (action === "weather-refresh") {
        fetchLiveWeather();
        showToast("Refreshing live weather...");
      }
      else if (action === "reset-demo") resetDemoData();
      else if (action === "clear-ai-history") {
        aiHistory = [];
        saveAiHistory();
        render();
        showToast("Scan history cleared");
      }
      else if (action === "clear-alerts") {
        state.alerts = state.alerts.filter((a) => !a.acknowledged);
        saveState();
        render();
        showToast("Cleared acknowledged alerts");
      }
    }
  });

  document.addEventListener("change", (e) => {
    const schToggle = e.target.closest("[data-toggle-schedule]");
    if (schToggle) {
      const s = state.schedules.find((item) => item.id === schToggle.dataset.toggleSchedule);
      if (s) {
        s.enabled = schToggle.checked;
        saveState();
        showToast(s.enabled ? "Schedule enabled" : "Schedule paused");
      }
      return;
    }

    const durSel = e.target.closest("[data-duration-zone]");
    if (durSel) {
      const z = state.zones.find((item) => item.id === durSel.dataset.durationZone);
      if (z) {
        z.durationMin = Number(durSel.value);
        saveState();
      }
    }
  });

  document.addEventListener("input", (e) => {
    const thInput = e.target.closest("[data-threshold-zone]");
    if (thInput) {
      const id = thInput.dataset.thresholdZone;
      const z = state.zones.find((item) => item.id === id);
      if (z) {
        z.targetMoisture = Number(thInput.value);
        const label = document.getElementById(`th-val-${id}`);
        if (label) label.textContent = `${z.targetMoisture}%`;
        saveState();
      }
    }
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const next = state.settings.theme === "dark" ? "light" : "dark";
    state.settings.theme = next;
    saveState();
    render();
    showToast(next === "dark" ? "Dark mode enabled" : "Day mode enabled");
  });

  document.getElementById("quickActionBtn").addEventListener("click", () => {
    if (currentView === "irrigation") openZoneModal();
    else if (currentView === "ai-scan") {
      aiSelectedImage = null;
      aiResult = null;
      aiError = "";
      aiCropHint = "";
      render();
      showToast("Scan cleared");
    }
    else if (currentView === "crops") openCropModal();
    else if (currentView === "weather") {
      state.alerts = state.alerts.filter((a) => !a.acknowledged);
      saveState();
      render();
      showToast("Cleared acknowledged alerts");
    } else if (currentView === "help") {
      currentView = "ai-scan";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (currentView === "settings") {
      resetDemoData();
    } else {
      openScheduleModal();
    }
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches('[role="button"][data-view]')) {
      e.preventDefault();
      currentView = e.target.dataset.view;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Interactive crosshair + floating glass tooltip for Monthly Water spline chart
  function updateChartHover(hit) {
    const box = document.getElementById("waterChartBox");
    const crosshair = document.getElementById("chartCrosshair");
    const line = document.getElementById("crosshairLine");
    const halo = document.getElementById("crosshairHalo");
    const dot = document.getElementById("crosshairDot");
    const tip = document.getElementById("chartTooltip");
    if (!box || !crosshair || !tip) return;

    const x = Number(hit.dataset.x);
    const y = Number(hit.dataset.y);
    const month = hit.dataset.month;
    const val = hit.dataset.val;
    const rain = Number(hit.dataset.rain);

    line.setAttribute("x1", x);
    line.setAttribute("x2", x);
    halo.setAttribute("cx", x);
    halo.setAttribute("cy", y);
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", y);
    crosshair.setAttribute("opacity", "1");

    tip.innerHTML = `
      <div class="tip-month">${escapeHtml(month)}</div>
      <div class="tip-val mono">${escapeHtml(val)}</div>
      ${rain > 0 ? `<div class="tip-rain">Rain · ${rain} mm</div>` : `<div class="tip-rain">Dry month</div>`}
    `;
    tip.hidden = false;

    const pctX = (x / 660) * 100;
    const pctY = (y / 240) * 100;
    tip.style.left = `${Math.min(86, Math.max(14, pctX))}%`;
    tip.style.top = `${Math.max(10, pctY - 8)}%`;
  }

  function hideChartHover() {
    const crosshair = document.getElementById("chartCrosshair");
    const tip = document.getElementById("chartTooltip");
    if (crosshair) crosshair.setAttribute("opacity", "0");
    if (tip) tip.hidden = true;
  }

  document.addEventListener("pointermove", (e) => {
    const hit = e.target.closest?.(".chart-hit");
    if (hit) updateChartHover(hit);
    else if (!e.target.closest?.("#waterChartBox")) hideChartHover();
  });

  document.addEventListener("pointerleave", (e) => {
    if (e.target.id === "waterChartBox") hideChartHover();
  }, true);

  document.addEventListener("pointerdown", (e) => {
    const hit = e.target.closest?.(".chart-hit");
    if (hit) updateChartHover(hit);
  });

  // Auth screen wiring
  document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setAuthMode(btn.dataset.authMode));
  });

  const langToggleBtn = document.getElementById("langToggleBtn");
  if (langToggleBtn) langToggleBtn.addEventListener("click", cycleAppLanguage);

  const authLangBtn = document.getElementById("authLangBtn");
  if (authLangBtn) authLangBtn.addEventListener("click", cycleAppLanguage);

  const authThemeBtn = document.getElementById("authThemeBtn");
  if (authThemeBtn) {
    authThemeBtn.addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      saveState();
      syncThemeIcons();
      updateChrome();
    });
  }

  const pwToggleBtn = document.getElementById("pwToggleBtn");
  const pwInput = document.getElementById("authPassword");
  const pwEyeIcon = document.getElementById("pwEyeIcon");
  if (pwToggleBtn && pwInput && pwEyeIcon) {
    pwToggleBtn.addEventListener("click", () => {
      const showing = pwInput.type === "text";
      pwInput.type = showing ? "password" : "text";
      pwToggleBtn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      pwToggleBtn.setAttribute("aria-pressed", String(!showing));
      pwEyeIcon.innerHTML = showing
        ? `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`
        : `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>`;
    });
  }

  const forgotPwBtn = document.getElementById("forgotPwBtn");
  if (forgotPwBtn) {
    forgotPwBtn.addEventListener("click", () => {
      showToast("Demo mode: use any password (6+ chars) or Demo Farmer");
    });
  }

  const authDemoBtn = document.getElementById("authDemoBtn");
  if (authDemoBtn) {
    authDemoBtn.addEventListener("click", () => {
      state.settings.userName = "Farmer";
      saveState();
      authSession = {
        name: "Farmer",
        contact: "demo@agrinex.app",
        demo: true,
        at: new Date().toISOString()
      };
      saveAuthSession(authSession, true);
      currentView = "overview";
      applyAuthVisibility();
      render();
      checkAiHealth();
      showToast(`Welcome, ${displayUserName()}!`);
    });
  }

  const authForm = document.getElementById("authForm");
  if (authForm) {
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const contact = String(document.getElementById("authContact")?.value || "").trim();
      const password = String(document.getElementById("authPassword")?.value || "");
      const remember = Boolean(document.getElementById("authRemember")?.checked);

      if (!contact) {
        showAuthError("Please enter your email or phone number.");
        return;
      }
      if (password.length < 6) {
        showAuthError("Password must be at least 6 characters.");
        return;
      }

      if (authMode === "signup") {
        const fullName = String(document.getElementById("authFullName")?.value || "").trim();
        const farmName = String(document.getElementById("authFarmName")?.value || "").trim();
        if (!fullName) {
          showAuthError("Please enter your full name.");
          return;
        }
        state.settings.userName = fullName;
        if (farmName) state.settings.farmName = farmName;
        saveState();
      } else if (!state.settings.userName && contact.includes("@")) {
        state.settings.userName = contact.split("@")[0];
        saveState();
      }

      // Do not store raw passwords in localStorage even for demo auth
      authSession = {
        name: state.settings.userName || "Farmer",
        contact,
        demo: false,
        at: new Date().toISOString()
      };
      saveAuthSession(authSession, remember);
      currentView = "overview";
      applyAuthVisibility();
      render();
      checkAiHealth();
      showToast(authMode === "signup" ? `Welcome to AGRINEX, ${authSession.name}!` : `Welcome back, ${authSession.name}!`);
    });
  }

  /* ------------------------------------------------------------------
     Interactive Living Crop Field Canvas (Antigravity Cursor Sway)
     ------------------------------------------------------------------ */
  let cropRafId = null;
  let cropResizeHandler = null;
  let cropPointerMoveHandler = null;
  let cropPointerLeaveHandler = null;

  function startCropFieldAnimation() {
    if (cropRafId) return;
    const canvas = document.getElementById("cropFieldCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let W = 0;
    let H = 0;
    let stalks = [];
    let motes = [];
    let clouds = [];
    let stars = [];
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false, lastX: 0, lastY: 0 };

    function buildField() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Soft drifting clouds (Day mode)
      clouds = Array.from({ length: 6 }, (_, i) => ({
        x: (i / 6) * W + Math.random() * 140,
        y: H * (0.1 + Math.random() * 0.24),
        rx: 120 + Math.random() * 150,
        ry: 28 + Math.random() * 28,
        speed: 6 + Math.random() * 10,
        alpha: 0.16 + Math.random() * 0.18
      }));

      // Subtle twinkling stars (Dark mode)
      stars = Array.from({ length: Math.min(90, Math.round(W / 14)) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.56,
        r: 0.5 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 2.2
      }));

      // 5 rich parallax botanical crop layers (distant mist → crisp foreground stalks)
      stalks = [];
      const layers = [
        { step: 6.5, baseY: 0.67, hMin: 0.13, hMax: 0.21, thick: 2.2, depth: 0, earProb: 0.25, leafProb: 0.1 },
        { step: 7.5, baseY: 0.76, hMin: 0.18, hMax: 0.29, thick: 3.1, depth: 1, earProb: 0.55, leafProb: 0.45 },
        { step: 8.5, baseY: 0.86, hMin: 0.25, hMax: 0.39, thick: 4.1, depth: 2, earProb: 0.72, leafProb: 0.72 },
        { step: 10,  baseY: 0.96, hMin: 0.33, hMax: 0.49, thick: 5.2, depth: 3, earProb: 0.78, leafProb: 0.85 },
        { step: 14,  baseY: 1.05, hMin: 0.40, hMax: 0.58, thick: 6.6, depth: 4, earProb: 0.82, leafProb: 0.92 }
      ];

      layers.forEach((L) => {
        const count = Math.ceil(W / L.step) + 4;
        for (let i = 0; i < count; i++) {
          const x = (i - 2) * L.step + (Math.random() - 0.5) * L.step * 1.25;
          const hillOffset = Math.sin(x * 0.0042 + L.depth * 0.7) * 14 + Math.cos(x * 0.009) * 6;
          const y = H * L.baseY + hillOffset + (Math.random() - 0.5) * 20;
          const height = H * (L.hMin + Math.random() * (L.hMax - L.hMin));
          stalks.push({
            x,
            y,
            height,
            thick: L.thick * (0.78 + Math.random() * 0.42),
            depth: L.depth,
            phase: Math.random() * Math.PI * 2,
            lean: (Math.random() - 0.5) * 0.14,
            hasEar: Math.random() < L.earProb,
            earKernels: L.depth >= 3 ? 6 : L.depth >= 2 ? 5 : 3,
            earSize: 0.85 + Math.random() * 0.35,
            leafA: Math.random() < L.leafProb ? (Math.random() > 0.5 ? 1 : -1) : 0,
            leafB: Math.random() < L.leafProb * 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0,
            leafPosA: 0.3 + Math.random() * 0.24,
            leafPosB: 0.52 + Math.random() * 0.2,
            shade: Math.random(),
            hueShift: (Math.random() - 0.5) * 0.12,
            sway: 0,
            vel: 0
          });
        }
      });

      // Backlit golden pollen / moonlight fireflies
      motes = Array.from({ length: Math.min(54, Math.max(24, Math.round(W / 24))) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.9,
        r: 1.0 + Math.random() * 2.6,
        vx: 0.12 + Math.random() * 0.25,
        vy: -0.08 - Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + Math.random() * 0.55
      }));
    }

    buildField();

    cropResizeHandler = () => buildField();
    cropPointerMoveHandler = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (pointer.active) {
        pointer.vx = Math.max(-34, Math.min(34, x - pointer.lastX));
        pointer.vy = Math.max(-34, Math.min(34, y - pointer.lastY));
      }
      pointer.lastX = x;
      pointer.lastY = y;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    };
    cropPointerLeaveHandler = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", cropResizeHandler);
    window.addEventListener("pointermove", cropPointerMoveHandler, { passive: true });
    window.addEventListener("pointerdown", cropPointerMoveHandler, { passive: true });
    window.addEventListener("pointerleave", cropPointerLeaveHandler);

    // Rich botanical depth palettes (base shadow → mid blade → sunlit tip)
    const dayPal = [
      ["#6d9f6f", "#92bd83", "#bdd49c"],
      ["#457c49", "#6ba15d", "#a5c879"],
      ["#2c6334", "#4d8d4a", "#93bc62"],
      ["#1b4d27", "#36783a", "#7da94d"],
      ["#10371b", "#245d2a", "#608f3d"]
    ];
    const nightPal = [
      ["#0a281c", "#14422f", "#24644a"],
      ["#092d1f", "#134d34", "#277b56"],
      ["#083222", "#125a3c", "#2d9266"],
      ["#06271a", "#0e4d33", "#2d8e65"],
      ["#041c13", "#0a3c27", "#237855"]
    ];

    function qPoint(x0, y0, cx, cy, x1, y1, u) {
      const m = 1 - u;
      return {
        x: m * m * x0 + 2 * m * u * cx + u * u * x1,
        y: m * m * y0 + 2 * m * u * cy + u * u * y1
      };
    }

    function drawTaperedBlade(x0, y0, cx, cy, x1, y1, wBase, fill) {
      const nx = y0 - cy;
      const ny = cx - x0;
      const nl = Math.hypot(nx, ny) || 1;
      const ux = (nx / nl) * (wBase * 0.5);
      const uy = (ny / nl) * (wBase * 0.5);
      const mx = cx + (ux * 0.42);
      const my = cy + (uy * 0.42);
      const mx2 = cx - (ux * 0.42);
      const my2 = cy - (uy * 0.42);

      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(x0 - ux, y0 - uy);
      ctx.quadraticCurveTo(mx2, my2, x1, y1);
      ctx.quadraticCurveTo(mx, my, x0 + ux, y0 + uy);
      ctx.closePath();
      ctx.fill();
    }

    function drawEarHead(tipX, tipY, ctrlX, ctrlY, s, isDark, lightBoost) {
      const angle = Math.atan2(tipY - ctrlY, tipX - ctrlX);
      const sz = s.thick * 0.68 * s.earSize;
      const kCount = s.earKernels;
      ctx.save();
      ctx.translate(tipX, tipY);
      ctx.rotate(angle + Math.PI / 2);

      // Delicate sunlit awns (whiskers)
      if (s.depth >= 2) {
        ctx.strokeStyle = isDark
          ? `rgba(167, 243, 208, ${(0.22 + lightBoost * 0.2).toFixed(2)})`
          : `rgba(254, 243, 199, ${(0.38 + lightBoost * 0.35).toFixed(2)})`;
        ctx.lineWidth = Math.max(0.5, sz * 0.16);
        for (let a = -1; a <= 1; a++) {
          ctx.beginPath();
          ctx.moveTo(a * sz * 0.5, -sz * kCount * 0.9);
          ctx.lineTo(a * sz * 2.1, -sz * (kCount * 0.9 + 5.2));
          ctx.stroke();
        }
      }

      // Overlapping individual wheat/paddy spikelet kernels
      for (let k = 0; k < kCount; k++) {
        const ky = -k * sz * 1.15;
        const taper = 1 - Math.abs((k - kCount * 0.35) / kCount) * 0.45;
        const rx = sz * 0.72 * taper;
        const ry = sz * 1.38 * taper;

        for (const side of [-1, 1]) {
          ctx.save();
          ctx.translate(side * sz * 0.62 * taper, ky);
          ctx.rotate(side * 0.44);
          if (isDark) {
            ctx.fillStyle = side === 1
              ? `rgba(134, 239, 172, ${(0.38 + lightBoost * 0.32).toFixed(2)})`
              : `rgba(30, 102, 70, ${(0.72 + lightBoost * 0.18).toFixed(2)})`;
          } else {
            ctx.fillStyle = side === 1
              ? `rgba(248, 224, 134, ${(0.82 + lightBoost * 0.16).toFixed(2)})`
              : `rgba(176, 166, 78, ${(0.78 + lightBoost * 0.15).toFixed(2)})`;
          }
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.restore();
    }

    const startTime = performance.now();

    function draw(now) {
      const t = (now - startTime) * 0.001;
      const isDark = state.settings.theme === "dark";
      const pal = isDark ? nightPal : dayPal;

      // 1. Realistic Sky Gradient (Golden Morning vs Deep Moonlight Night)
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      if (isDark) {
        sky.addColorStop(0, "#02070c");
        sky.addColorStop(0.32, "#051418");
        sky.addColorStop(0.62, "#09251e");
        sky.addColorStop(1, "#051a11");
      } else {
        sky.addColorStop(0, "#7bb5d9");
        sky.addColorStop(0.32, "#c6e2e4");
        sky.addColorStop(0.58, "#f7eccc");
        sky.addColorStop(0.76, "#b8d69c");
        sky.addColorStop(1, "#356638");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // 2. Stars (Dark) or Soft Drifting Clouds (Day)
      if (isDark) {
        for (let i = 0; i < stars.length; i++) {
          const st = stars[i];
          const tw = 0.35 + 0.65 * Math.sin(t * st.speed + st.phase);
          ctx.fillStyle = `rgba(220, 245, 238, ${(tw * 0.72).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
        // Soft glowing moon
        const mx = W * 0.76;
        const my = H * 0.18;
        const moonHalo = ctx.createRadialGradient(mx, my, 8, mx, my, 210);
        moonHalo.addColorStop(0, "rgba(215, 248, 240, 0.42)");
        moonHalo.addColorStop(0.28, "rgba(110, 231, 183, 0.14)");
        moonHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = moonHalo;
        ctx.fillRect(mx - 220, my - 220, 440, 440);
        ctx.fillStyle = "rgba(235, 252, 248, 0.9)";
        ctx.beginPath();
        ctx.arc(mx, my, 24, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Warm rising sun glow
        const sx = W * 0.72;
        const sy = H * 0.30;
        const sunGlow = ctx.createRadialGradient(sx, sy, 12, sx, sy, Math.max(W, H) * 0.55);
        sunGlow.addColorStop(0, "rgba(255, 250, 210, 0.92)");
        sunGlow.addColorStop(0.16, "rgba(255, 232, 160, 0.45)");
        sunGlow.addColorStop(0.5, "rgba(255, 238, 185, 0.12)");
        sunGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = sunGlow;
        ctx.fillRect(0, 0, W, H);

        // Soft volumetric god-rays fanning gently across the crop field
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (let r = 0; r < 5; r++) {
          const rayAngle = 0.25 + r * 0.24 + Math.sin(t * 0.18 + r) * 0.03;
          ctx.fillStyle = `rgba(255, 245, 200, ${(0.055 + 0.02 * Math.sin(t * 0.4 + r)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - Math.cos(rayAngle) * H * 1.4, sy + Math.sin(rayAngle) * H * 1.4);
          ctx.lineTo(sx - Math.cos(rayAngle + 0.11) * H * 1.4, sy + Math.sin(rayAngle + 0.11) * H * 1.4);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Layered sunlit clouds
        clouds.forEach((c) => {
          if (!reducedMotion) {
            c.x += c.speed * 0.016;
            if (c.x - c.rx > W + 80) c.x = -c.rx - 80;
          }
          const cg = ctx.createRadialGradient(c.x, c.y - c.ry * 0.2, 8, c.x, c.y, c.rx);
          cg.addColorStop(0, `rgba(255, 252, 240, ${c.alpha})`);
          cg.addColorStop(1, "rgba(255, 252, 240, 0)");
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, c.rx, c.ry, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 3. Layered Rolling Farmland Ridges (atmospheric aerial depth)
      const ridges = isDark
        ? [
            { y: 0.54, amp: 20, freq: 0.0032, speed: 0.04, col: "#0c2b22" },
            { y: 0.60, amp: 16, freq: 0.0046, speed: 0.06, col: "#0a2a1e" },
            { y: 0.68, amp: 14, freq: 0.0058, speed: 0.08, col: "#072116" }
          ]
        : [
            { y: 0.54, amp: 22, freq: 0.0032, speed: 0.04, col: "#9ab98c" },
            { y: 0.60, amp: 18, freq: 0.0046, speed: 0.06, col: "#76a265" },
            { y: 0.67, amp: 14, freq: 0.0058, speed: 0.08, col: "#4f8346" }
          ];
      ridges.forEach((rg, idx) => {
        ctx.fillStyle = rg.col;
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 36) {
          const y = H * rg.y + Math.sin(x * rg.freq + idx * 1.4 + t * rg.speed) * rg.amp + Math.cos(x * rg.freq * 2.1) * 7;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
      });

      // Soft horizon mist separating background hills from swaying stalks
      const mist = ctx.createLinearGradient(0, H * 0.48, 0, H * 0.72);
      mist.addColorStop(0, "rgba(0,0,0,0)");
      mist.addColorStop(0.5, isDark ? "rgba(16, 62, 46, 0.24)" : "rgba(250, 244, 214, 0.28)");
      mist.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, H * 0.48, W, H * 0.24);

      const radius = Math.min(280, Math.max(155, W * 0.24));
      const rSq = radius * radius;
      let lastDepth = -1;

      // 4. Layered Tapered Botanical Crop Stalks with Traveling Wind Gusts
      for (let i = 0; i < stalks.length; i++) {
        const s = stalks[i];

        // Traveling diagonal gust wave sweeping smoothly across the field
        const gustWave = reducedMotion
          ? 0
          : Math.sin(s.x * 0.0042 - t * 1.35 + s.depth * 0.45) * 0.5 + 0.5;
        const localWind = reducedMotion
          ? 0
          : (Math.sin(t * 1.05 + s.x * 0.0068 + s.phase) * 0.55 + gustWave * 1.15) * (9 + s.depth * 4.2)
            + Math.sin(t * 2.25 + s.phase * 1.7) * (1.8 + s.depth * 0.9);

        // Antigravity cursor parting + directional breeze wake
        let push = 0;
        let lift = 0;
        if (pointer.active) {
          const tipApproxX = s.x + s.sway * 0.8;
          const tipApproxY = s.y - s.height * 0.62;
          const dx = tipApproxX - pointer.x;
          const dy = tipApproxY - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < rSq) {
            const dist = Math.sqrt(distSq) || 1;
            const falloff = 1 - dist / radius;
            const smooth = falloff * falloff;
            const dir = dx >= 0 ? 1 : -1;
            push = dir * smooth * (66 + s.depth * 26) + pointer.vx * smooth * (2.6 + s.depth * 0.7);
            lift = Math.abs(push) * 0.22;
          }
        }

        const target = localWind + s.lean * s.height + push;
        const stiffness = 0.068 + s.depth * 0.012;
        const damping = 0.80;
        s.vel += (target - s.sway) * stiffness;
        s.vel *= damping;
        s.sway += s.vel;

        // Subtle atmospheric haze veil between far & near layers
        if (s.depth !== lastDepth) {
          lastDepth = s.depth;
          if (s.depth === 2 || s.depth === 3) {
            ctx.fillStyle = isDark ? "rgba(4, 20, 14, 0.14)" : "rgba(234, 245, 224, 0.12)";
            ctx.fillRect(0, H * 0.56, W, H * 0.44);
          }
        }

        const p = pal[s.depth];
        const tipX = s.x + s.sway;
        const tipY = s.y - s.height + Math.min(s.height * 0.28, Math.abs(s.sway) * 0.19 + lift * 0.2);
        const ctrlX = s.x + s.sway * 0.34;
        const ctrlY = s.y - s.height * 0.58;

        const g = ctx.createLinearGradient(s.x, s.y, tipX, tipY);
        g.addColorStop(0, p[0]);
        g.addColorStop(0.55, p[1]);
        g.addColorStop(1, p[2]);

        // Main tapered stalk blade
        drawTaperedBlade(s.x, s.y, ctrlX, ctrlY, tipX, tipY, s.thick, g);

        // Arching side leaves (tapered natural droop)
        if (s.leafA !== 0) {
          const lp = qPoint(s.x, s.y, ctrlX, ctrlY, tipX, tipY, s.leafPosA);
          const lLen = s.height * (0.24 + s.shade * 0.12);
          const lTipX = lp.x + s.leafA * lLen + s.sway * 0.32;
          const lTipY = lp.y + lLen * 0.16;
          const lCtrlX = lp.x + s.leafA * lLen * 0.58 + s.sway * 0.16;
          const lCtrlY = lp.y - lLen * 0.44;
          drawTaperedBlade(lp.x, lp.y, lCtrlX, lCtrlY, lTipX, lTipY, s.thick * 0.85, g);
        }
        if (s.leafB !== 0 && s.depth >= 2) {
          const lp = qPoint(s.x, s.y, ctrlX, ctrlY, tipX, tipY, s.leafPosB);
          const lLen = s.height * (0.2 + s.shade * 0.08);
          const lTipX = lp.x + s.leafB * lLen + s.sway * 0.35;
          const lTipY = lp.y + lLen * 0.1;
          const lCtrlX = lp.x + s.leafB * lLen * 0.55 + s.sway * 0.18;
          const lCtrlY = lp.y - lLen * 0.38;
          drawTaperedBlade(lp.x, lp.y, lCtrlX, lCtrlY, lTipX, lTipY, s.thick * 0.72, p[1]);
        }

        // Articulated wheat/paddy ear head shimmering with traveling gust light
        if (s.hasEar) {
          drawEarHead(tipX, tipY, ctrlX, ctrlY, s, isDark, gustWave);
        }
      }

      // 5. Backlit Floating Golden Pollen / Dew Fireflies reacting to cursor
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reducedMotion) {
          m.x += m.vx + Math.sin(t * 0.8 + m.phase) * 0.25;
          m.y += m.vy + Math.cos(t * 0.6 + m.phase) * 0.12;
        }
        if (pointer.active) {
          const dx = m.x - pointer.x;
          const dy = m.y - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 165) {
            const f = (1 - d / 165) * 1.9;
            m.x += (dx / d) * f + pointer.vx * 0.06;
            m.y += (dy / d) * f + pointer.vy * 0.06;
          }
        }
        if (m.y < -12) { m.y = H * 0.94; m.x = Math.random() * W; }
        if (m.x > W + 12) m.x = -12;
        if (m.x < -12) m.x = W + 12;

        const tw = 0.5 + 0.5 * Math.sin(t * 2.1 + m.phase);
        const halo = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.8);
        if (isDark) {
          halo.addColorStop(0, `rgba(187, 247, 208, ${(m.alpha * tw * 0.9).toFixed(2)})`);
          halo.addColorStop(1, "rgba(52, 211, 153, 0)");
        } else {
          halo.addColorStop(0, `rgba(255, 250, 210, ${(m.alpha * tw * 0.95).toFixed(2)})`);
          halo.addColorStop(1, "rgba(255, 232, 150, 0)");
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      cropRafId = requestAnimationFrame(draw);
    }

    cropRafId = requestAnimationFrame(draw);
  }

  function stopCropFieldAnimation() {
    if (cropRafId) {
      cancelAnimationFrame(cropRafId);
      cropRafId = null;
    }
    if (cropResizeHandler) {
      window.removeEventListener("resize", cropResizeHandler);
      cropResizeHandler = null;
    }
    if (cropPointerMoveHandler) {
      window.removeEventListener("pointermove", cropPointerMoveHandler);
      window.removeEventListener("pointerdown", cropPointerMoveHandler);
      cropPointerMoveHandler = null;
    }
    if (cropPointerLeaveHandler) {
      window.removeEventListener("pointerleave", cropPointerLeaveHandler);
      cropPointerLeaveHandler = null;
    }
  }

  // Initial render + auth gate + AI & Live Weather fetch
  applyAuthVisibility();
  render();
  fetchLiveWeather();
  if (authSession) checkAiHealth();
})();
