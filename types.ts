export type PageView = "home" | "crop-check" | "weather" | "tips" | "about" | "privacy";

export interface CropAnalysisResult {
  cropName: string;
  diseaseOrProblem: string;
  confidenceScore?: string;
  symptoms: string[];
  causes: string[];
  preventionAndCare: string[];
  urgencyLevel?: string;
  disclaimer: string;
}

export interface WeatherInfo {
  region: string;
  temp: string;
  condition: string;
  humidity: string;
  wind: string;
  rainChance: string;
  advice: string;
}

export interface DailyForecast {
  date: string;
  dayNameNp: string;
  tempMax: string;
  tempMin: string;
  condition: string;
  rainChance: string;
}

export interface RealWeatherResponse {
  locationName: string;
  source: "GPS" | "District" | string;
  temp: string;
  condition: string;
  humidity: string;
  windSpeed: string;
  precipitation: string;
  rainChance: string;
  isRealData: boolean;
  forecast: DailyForecast[];
  fetchedAt: string;
}

export interface SampleCrop {
  id: string;
  name: string;
  cropType: string;
  description: string;
  imageUrl: string;
  notes?: string;
}

export interface AgriTipCategory {
  id: string;
  title: string;
  icon: string;
  tips: {
    title: string;
    description: string;
    season?: string;
    keyPoints: string[];
  }[];
}
