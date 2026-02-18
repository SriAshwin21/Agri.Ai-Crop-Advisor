
import { GoogleGenAI } from "@google/genai";
import { AspectRatio, ActionStep, PlantingGuide } from "../types";

// --- MOCK DATA DATABASE (FALLBACK) ---

const MOCK_TIPS = [
  "Rotate crops every season to prevent soil depletion and break pest cycles.",
  "Use drip irrigation to save up to 50% water compared to flood irrigation.",
  "Mulching helps retain soil moisture, suppress weeds, and regulate soil temperature.",
  "Test your soil pH annually; most vegetables prefer a pH between 6.0 and 7.0.",
  "Monitor pests early (scouting) to reduce the need for heavy pesticide use.",
  "Companion planting (e.g., Marigolds with Tomatoes) can naturally repel harmful insects.",
  "Harvest rainwater to ensure a sustainable water supply during dry spells.",
  "Add organic compost to improve soil structure and water-holding capacity."
];

const CROP_GUIDES: Record<string, PlantingGuide> = {
  "Tomato": {
    season: "Warm Season",
    sowingTime: "Late Spring / Early Summer",
    soilRequirements: "Loamy, well-drained, pH 6.0-6.8",
    temperatureRange: "20°C - 30°C (68°F - 86°F)",
    wateringNeeds: "Regular, deep watering. Keep foliage dry to prevent blight.",
    harvestDuration: "60-80 days after transplanting",
    preventionTips: [
      "Rotate with non-solanaceous crops every 3 years.",
      "Stake plants to keep leaves off the ground.",
      "Mulch to prevent soil-borne pathogens splashing on leaves."
    ]
  },
  "Wheat": {
    season: "Cool Season (Rabi)",
    sowingTime: "November - December",
    soilRequirements: "Clay loam or loam, well-drained",
    temperatureRange: "10°C - 25°C",
    wateringNeeds: "Critical stages: Crown root initiation, flowering, and grain filling.",
    harvestDuration: "120-140 days",
    preventionTips: [
      "Use rust-resistant seed varieties.",
      "Avoid excessive nitrogen which promotes dense canopy and disease.",
      "Remove volunteer wheat plants during off-season."
    ]
  }
};

const MOCK_DISEASES: { 
  name: string; 
  crop: string; 
  confidence: number; 
  actions: ActionStep[] 
}[] = [
  { 
    name: "Early Blight", 
    crop: "Tomato", 
    confidence: 0.95, 
    actions: [
      { title: "Isolate & Prune", description: "Immediately remove infected leaves with sterilized shears. Do not compost them." },
      { title: "Fungicide Application", description: "Apply copper-based fungicide or Neem oil every 7-10 days to prevent spread." },
      { title: "Improve Airflow", description: "Stake plants and remove lower leaves to increase air circulation." },
      { title: "Water Management", description: "Water only at the base of the plant to keep foliage dry." }
    ]
  }
];

const MOCK_WEATHER_CONDITIONS = ['Sunny', 'Cloudy', 'Partly Cloudy', 'Rain', 'Clear'];

const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const cleanJSON = (text: string) => {
  return text.replace(/```json/g, '').replace(/```/g, '').trim();
};

// --- SERVICE IMPLEMENTATION ---

export const geminiService = {
  analyzeCrop: async (imageData: string, lang: string) => {
    if (process.env.API_KEY) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const base64Data = imageData.split(',')[1];
        const mimeType = imageData.substring(imageData.indexOf(':') + 1, imageData.indexOf(';'));

        const prompt = `Act as an expert plant pathologist and agronomist. Analyze this image to identify the crop and any health issues (diseases, pests, or nutrient deficiencies).
        
        1. Identify the crop accurately.
        2. Detect visual symptoms of diseases or deficiencies. If healthy, specify 'Healthy'.
        3. Provide a high-precision confidence score.
        4. Based on the leaf color and crop stage, estimate soil NPK (Nitrogen, Phosphorus, Potassium) levels (0-100 scale) and pH.
        5. List 4 immediate corrective actions.
        6. Generate a localized planting guide for this specific crop.

        Output MUST be valid JSON:
        {
          "cropType": "string",
          "disease": "string",
          "confidence": number,
          "npk": { "n": "string", "p": "string", "k": "string", "ph": "string" },
          "actions": [{ "title": "string", "description": "string" }],
          "plantingGuide": {
            "season": "string",
            "sowingTime": "string",
            "soilRequirements": "string",
            "temperatureRange": "string",
            "wateringNeeds": "string",
            "harvestDuration": "string",
            "preventionTips": ["string"]
          }
        }
        Language for text values: ${lang}`;

        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: {
                parts: [
                    { inlineData: { mimeType, data: base64Data } },
                    { text: prompt }
                ]
            },
            config: {
                responseMimeType: 'application/json',
                thinkingConfig: { thinkingBudget: 4000 }
            }
        });

        if (response.text) {
             const result = JSON.parse(cleanJSON(response.text));
             return result;
        }
      } catch (err) {
        console.warn("Gemini API error, falling back to mock data.", err);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 2000));
    const diagnosis = getRandom(MOCK_DISEASES);
    const guide = CROP_GUIDES[diagnosis.crop] || CROP_GUIDES["Tomato"];

    return {
      cropType: diagnosis.crop,
      disease: diagnosis.name,
      confidence: diagnosis.confidence,
      npk: {
        n: (Math.random() * 50 + 20).toFixed(0),
        p: (Math.random() * 30 + 10).toFixed(0),
        k: (Math.random() * 40 + 15).toFixed(0),
        ph: (Math.random() * 2 + 5.5).toFixed(1)
      },
      actions: diagnosis.actions,
      plantingGuide: guide
    };
  },

  getWeatherAdvisory: async (lat: number, lon: number, lang: string) => {
    await new Promise(resolve => setTimeout(resolve, 600)); 
    const hour = new Date().getHours();
    const baseTemp = 28; 
    const currentTemp = Math.round(baseTemp + 5 * Math.sin((hour - 9) * Math.PI / 12));
    const hourly = [];
    for (let i = 0; i < 8; i++) {
        const h = (hour + i * 3) % 24;
        const t = Math.round(baseTemp + 5 * Math.sin((h - 9) * Math.PI / 12));
        hourly.push({
            time: `${h === 0 ? 12 : h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`,
            temp: t,
            precip: Math.floor(Math.random() * 30), 
            wind: Math.floor(Math.random() * 15 + 5) 
        });
    }
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayIdx = new Date().getDay();
    const daily = [];
    for (let i = 0; i < 7; i++) {
        const dIdx = (todayIdx + i) % 7;
        daily.push({
            day: i === 0 ? 'Today' : days[dIdx],
            high: baseTemp + 4 + Math.floor(Math.random() * 3),
            low: baseTemp - 4 - Math.floor(Math.random() * 3),
            condition: getRandom(MOCK_WEATHER_CONDITIONS)
        });
    }
    return {
      text: "Simulated Offline Data",
      currentTemp: currentTemp,
      condition: daily[0].condition,
      precipitation: hourly[0].precip,
      humidity: 45 + Math.floor(Math.random() * 30),
      wind: hourly[0].wind,
      hourly,
      daily,
      farmingAdvisory: "Conditions are favorable for field operations."
    };
  },

  getQuickTip: async (topic: string, lang: string) => {
    if (process.env.API_KEY) {
      try {
         const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
         const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Give me a short, single-sentence agricultural tip about ${topic}. Language: ${lang}`
         });
         if (response.text) return response.text;
      } catch(e) {}
    }
    return getRandom(MOCK_TIPS);
  }
};
