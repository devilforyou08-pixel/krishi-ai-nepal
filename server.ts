import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON with standard limit for image uploads (20MB)
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// Initialize Gemini Client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY_MISSING");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Krishi AI Nepal API" });
});

// Map WMO Weather Codes (Open-Meteo standard) to Nepali descriptions & icons
function getWmoWeatherDescription(code: number): { textNp: string; isRainy: boolean } {
  switch (code) {
    case 0:
      return { textNp: "सफा आकाश / घाम", isRainy: false };
    case 1:
    case 2:
      return { textNp: "आंशिक बदली / घाम-छायाँ", isRainy: false };
    case 3:
      return { textNp: "पूर्ण बदली / आकाश ढाकिएको", isRainy: false };
    case 45:
    case 48:
      return { textNp: "कुहिरो / हुस्सु", isRainy: false };
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return { textNp: "हल्का सिमसिमे पानी", isRainy: true };
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
      return { textNp: "वर्षा / पानी परिरहेको", isRainy: true };
    case 71:
    case 73:
    case 75:
    case 77:
      return { textNp: "हिमपात", isRainy: true };
    case 80:
    case 81:
    case 82:
      return { textNp: "झरी / बाछिटा", isRainy: true };
    case 95:
    case 96:
    case 99:
      return { textNp: "चट्याङ / गर्जनसहित पानी", isRainy: true };
    default:
      return { textNp: "साधारण मौसम", isRainy: false };
  }
}

// REAL LIVE Weather API endpoint via Open-Meteo
app.get("/api/real-weather", async (req, res) => {
  try {
    const lat = parseFloat((req.query.lat as string) || "27.68");
    const lon = parseFloat((req.query.lon as string) || "84.43");
    const locationName = (req.query.locationName as string) || "चितवन (Chitwan)";
    const source = (req.query.source as string) || "District";

    const openMeteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum&timezone=Asia%2FKathmandu`;

    const response = await fetch(openMeteoUrl);
    if (!response.ok) {
      throw new Error(`Open-Meteo returned status ${response.status}`);
    }

    const data = await response.json();
    const current = data.current || {};
    const daily = data.daily || {};

    const conditionObj = getWmoWeatherDescription(current.weather_code ?? 0);

    // Build 5-day forecast
    const forecast = [];
    if (daily.time && Array.isArray(daily.time)) {
      const daysCount = Math.min(5, daily.time.length);
      for (let i = 0; i < daysCount; i++) {
        const dateStr = daily.time[i];
        const dateObj = new Date(dateStr);
        const dayNamesNp = ["आइतबार", "सोमबार", "मङ्गलबार", "बुधबार", "बिहिबार", "शुक्रबार", "शनिबार"];
        const dayName = dayNamesNp[dateObj.getDay()] || dateStr;
        const dayCondition = getWmoWeatherDescription(daily.weather_code?.[i] ?? 0);

        forecast.push({
          date: dateStr,
          dayNameNp: i === 0 ? "आज (Today)" : i === 1 ? "भोलि (Tomorrow)" : dayName,
          tempMax: `${Math.round(daily.temperature_2m_max?.[i] ?? 0)}°C`,
          tempMin: `${Math.round(daily.temperature_2m_min?.[i] ?? 0)}°C`,
          condition: dayCondition.textNp,
          rainChance: `${Math.round(daily.precipitation_probability_max?.[i] ?? 0)}%`
        });
      }
    }

    return res.json({
      success: true,
      data: {
        locationName,
        source,
        temp: `${Math.round(current.temperature_2m ?? 0)}°C`,
        condition: conditionObj.textNp,
        humidity: `${Math.round(current.relative_humidity_2m ?? 0)}%`,
        windSpeed: `${Math.round(current.wind_speed_10m ?? 0)} km/h`,
        precipitation: `${current.precipitation ?? 0} mm`,
        rainChance: `${daily?.precipitation_probability_max?.[0] ?? 0}%`,
        isRealData: true,
        forecast,
        fetchedAt: new Date().toLocaleTimeString("ne-NP")
      }
    });

  } catch (err: any) {
    console.error("Real weather fetch error:", err);
    return res.status(500).json({
      success: false,
      error: "वास्तविक मौसम डाटा प्राप्त गर्न सकिएन। कृपया इन्टरनेट जाँच गरी पुनः प्रयास गर्नुहोस्।"
    });
  }
});

// Legacy backward compatibility endpoint
app.get("/api/weather", (req, res) => {
  const lat = req.query.lat || "27.68";
  const lon = req.query.lon || "84.43";
  const region = (req.query.region as string) || "चितवन (Chitwan)";
  res.redirect(`/api/real-weather?lat=${lat}&lon=${lon}&locationName=${encodeURIComponent(region)}&source=District`);
});

// AI Agricultural Advice endpoint based on real weather data & crop stage
app.post("/api/agri-weather-advice", async (req, res) => {
  try {
    const { weather, crop, stage } = req.body;

    if (!weather) {
      return res.status(400).json({ success: false, error: "Weather data required" });
    }

    const ai = getGeminiClient();

    const systemPrompt = `You are "Krishi AI Nepal" (कृषि AI नेपाल), an expert agricultural extension advisor.
Given REAL current weather conditions, a specific crop, and its growth stage, provide practical, simple, safe agricultural advice in NEPALI language.

SAFETY RULES:
1. DO NOT recommend specific dangerous pesticide chemicals or toxic dosages. Focus on agronomic decisions (irrigation, drainage, mulching, weeding, organic sprays).
2. Keep explanations simple for Nepali farmers.
3. Structure response into 3 short bullet points in Nepali.`;

    const userPrompt = `स्थान: ${weather.locationName}
मौसम: तापक्रम ${weather.temp}, अवस्था: ${weather.condition}, चिस्यान: ${weather.humidity}, हावाको गति: ${weather.windSpeed}, वर्षा सम्भावना: ${weather.rainChance}
बाली: ${crop || "सामान्य बाली"}
बालीको अवस्था (Growth Stage): ${stage || "सामान्य वृद्धि अवस्था"}

कृपया यो वास्तविक मौसम अनुसार किसानलाई अहिले के-के गर्ने/नगर्ने ३ वटा मुख्य कृषि सल्लाह दिनुहोस्।`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            adviceTitle: { type: Type.STRING },
            adviceList: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            irrigationRecommendation: { type: Type.STRING }
          },
          required: ["adviceTitle", "adviceList", "irrigationRecommendation"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({ success: true, data: parsed });

  } catch (err: any) {
    console.error("Agri advice error:", err);
    return res.status(500).json({
      success: false,
      error: "मौसम अनुसार कृषि सल्लाह तयार गर्न सकिएन।"
    });
  }
});

// Crop Analysis Endpoint using Gemini Vision
app.post("/api/analyze-crop", async (req, res) => {
  try {
    const { image, mimeType = "image/jpeg", userNotes } = req.body;

    if (!image) {
      return res.status(400).json({
        success: false,
        error: "कृपया विश्लेषणका लागि फोटो पठाउनुहोस्।"
      });
    }

    let base64Data = image;
    let imageMimeType = mimeType || "image/jpeg";

    if (typeof image === "string" && image.startsWith("data:")) {
      const commaIndex = image.indexOf(",");
      if (commaIndex !== -1) {
        const header = image.substring(0, commaIndex);
        const payload = image.substring(commaIndex + 1);

        if (header.includes("image/png")) imageMimeType = "image/png";
        else if (header.includes("image/webp")) imageMimeType = "image/webp";
        else imageMimeType = "image/jpeg";

        if (header.includes("base64")) {
          base64Data = payload;
        } else {
          // UTF-8 encoded string (e.g. SVG sample crops)
          const decoded = decodeURIComponent(payload);
          base64Data = Buffer.from(decoded).toString("base64");
        }
      }
    }

    const ai = getGeminiClient();

    const systemPrompt = `You are "Krishi AI Nepal" (कृषि AI नेपाल), an expert, empathetic, and highly safe agricultural assistant for smallholder farmers in Nepal.
Your task is to analyze the provided image of a crop, plant, leaf, fruit, or pest and return a structured JSON evaluation ONLY in simple, clear NEPALI language (नेपाली भाषा).

SAFETY AND MEDICAL/CHEMICAL GUIDELINES:
1. NEVER recommend dangerous, highly toxic, prohibited, or specific high-dose chemical pesticides/medicines.
2. DO NOT claim 100% identification accuracy. Always speak in probabilities or possibilities.
3. Offer safe agronomic advice: physical weed/pest removal, organic neem spray, proper spacing, drainage improvement, balanced bio-fertilizers, or crop rotation.
4. Provide practical, non-empty arrays for:
   - whatToDoNow (🌿 तुरुन्तै के गर्ने - immediate steps)
   - whatNotToDo (🚫 के नगर्ने - actions to avoid)
   - preventionAndCare (🌱 सामान्य रोकथाम र जैविक हेरचाह)
   - whenToConsultExpert (👨‍🌾 कृषि प्राविधिकसँग परामर्श लिने अवस्था)
5. Always include the standard mandatory disclaimer in Nepali: "यो AI द्वारा गरिएको प्रारम्भिक विश्लेषण हो। निश्चित उपचारका लागि कृषि प्राविधिकसँग पुष्टि गर्नुहोस्।"
6. Write all response field contents in clean, easy-to-read Nepali script (Devanagari).`;

    const textPart = {
      text: `कृपया यो बालीको फोटो विश्लेषण गरी रोग वा समस्या पहिचान गर्नुहोस्। ${
        userNotes ? `किसानको अतिरिक्त टिप्पणी: ${userNotes}` : ""
      }`
    };

    const imagePart = {
      inlineData: {
        mimeType: imageMimeType,
        data: base64Data
      }
    };

    const cropSchemaConfig = {
      systemInstruction: systemPrompt,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          cropName: { type: Type.STRING },
          diseaseOrProblem: { type: Type.STRING },
          confidenceScore: { type: Type.STRING },
          symptoms: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          causes: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          whatToDoNow: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          whatNotToDo: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          preventionAndCare: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          whenToConsultExpert: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          urgencyLevel: { type: Type.STRING },
          disclaimer: { type: Type.STRING }
        },
        required: [
          "cropName",
          "diseaseOrProblem",
          "symptoms",
          "causes",
          "whatToDoNow",
          "whatNotToDo",
          "preventionAndCare",
          "whenToConsultExpert",
          "disclaimer"
        ]
      }
    };

    let response;
    try {
      response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: { parts: [imagePart, textPart] },
        config: cropSchemaConfig
      });
    } catch (primaryErr: any) {
      console.warn("Primary model gemini-3.6-flash failed or hit rate limit. Trying fallback gemini-3.5-flash...", primaryErr?.message || primaryErr);
      // Fallback to gemini-3.5-flash if primary hits rate limit
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: [imagePart, textPart] },
        config: cropSchemaConfig
      });
    }

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response generated from AI model");
    }

    const parsedResult = JSON.parse(resultText);

    const safeResult = {
      cropName: parsedResult.cropName || "अज्ञात बाली",
      diseaseOrProblem: parsedResult.diseaseOrProblem || "समस्या पहिचान हुन सकेन",
      confidenceScore: parsedResult.confidenceScore || "सामान्य",
      symptoms: Array.isArray(parsedResult.symptoms) ? parsedResult.symptoms : [],
      causes: Array.isArray(parsedResult.causes) ? parsedResult.causes : [],
      whatToDoNow: Array.isArray(parsedResult.whatToDoNow) ? parsedResult.whatToDoNow : [],
      whatNotToDo: Array.isArray(parsedResult.whatNotToDo) ? parsedResult.whatNotToDo : [],
      preventionAndCare: Array.isArray(parsedResult.preventionAndCare) ? parsedResult.preventionAndCare : [],
      whenToConsultExpert: Array.isArray(parsedResult.whenToConsultExpert) ? parsedResult.whenToConsultExpert : [],
      urgencyLevel: parsedResult.urgencyLevel || "सामान्य",
      disclaimer: parsedResult.disclaimer || "यो AI द्वारा गरिएको प्रारम्भिक विश्लेषण हो। निश्चित उपचारका लागि कृषि प्राविधिकसँग पुष्टि गर्नुहोस्।"
    };

    return res.json({
      success: true,
      data: safeResult
    });

  } catch (err: any) {
    console.error("Error analyzing crop image:", err);

    let friendlyError = "तस्बिर विश्लेषण गर्न सकिएन। कृपया स्पष्ट फोटो खिचेर पुनः प्रयास गर्नुहोस्।";
    if (err.message === "GEMINI_API_KEY_MISSING") {
      friendlyError = "AI सेवा जोडिएको छैन। कृपया Gemini API key मिलाउनुहोस्।";
    } else if (err.status === 429 || err.message?.includes("429") || err.message?.includes("quota") || err.message?.includes("RESOURCE_EXHAUSTED")) {
      friendlyError = "AI सेवामा उच्च माग भएकाले कोटा समाप्त भएको छ। कृपया ४०-६० सेकेन्ड पर्खेर पुनः प्रयास गर्नुहोस्।";
    }

    return res.status(500).json({
      success: false,
      error: friendlyError,
      details: process.env.NODE_ENV !== "production" ? err.message : undefined
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌾 Krishi AI Nepal Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
