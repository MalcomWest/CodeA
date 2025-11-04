import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  userPreferencesSchema,
  weatherDataSchema,
  compatibilitySchema,
  flightSearchSchema,
  type UserPreferences,
  type WeatherData,
  type CompatibilityAnalysis,
  type Hotel,
  type Flight,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Weather API endpoint
  app.get("/api/weather/:location", async (req, res) => {
    try {
      const { location } = req.params;
      const apiKey = process.env.WEATHER_API_KEY;

      if (!apiKey) {
        return res.status(500).json({ error: "Weather API key not configured" });
      }

      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(location)}&days=7&aqi=yes`
      );

      if (!response.ok) {
        return res.status(response.status).json({ error: "Failed to fetch weather data" });
      }

      const data = await response.json();

      // Transform API response to match our schema
      const weatherData: WeatherData = {
        location: data.location.name,
        country: data.location.country,
        localtime: data.location.localtime,
        current: {
          temp_c: data.current.temp_c,
          temp_f: data.current.temp_f,
          condition: {
            text: data.current.condition.text,
            icon: data.current.condition.icon,
          },
          wind_mph: data.current.wind_mph,
          wind_kph: data.current.wind_kph,
          wind_degree: data.current.wind_degree,
          wind_dir: data.current.wind_dir,
          pressure_mb: data.current.pressure_mb,
          humidity: data.current.humidity,
          feelslike_c: data.current.feelslike_c,
          feelslike_f: data.current.feelslike_f,
          uv: data.current.uv,
          air_quality: data.current.air_quality ? {
            pm2_5: data.current.air_quality.pm2_5,
            pm10: data.current.air_quality.pm10,
            us_epa_index: data.current.air_quality["us-epa-index"],
            gb_defra_index: data.current.air_quality["gb-defra-index"],
          } : undefined,
        },
        forecast: {
          forecastday: data.forecast.forecastday.map((day: any) => ({
            date: day.date,
            day: {
              maxtemp_c: day.day.maxtemp_c,
              maxtemp_f: day.day.maxtemp_f,
              mintemp_c: day.day.mintemp_c,
              mintemp_f: day.day.mintemp_f,
              avgtemp_c: day.day.avgtemp_c,
              avgtemp_f: day.day.avgtemp_f,
              maxwind_mph: day.day.maxwind_mph,
              maxwind_kph: day.day.maxwind_kph,
              avghumidity: day.day.avghumidity,
              daily_chance_of_rain: day.day.daily_chance_of_rain,
              condition: {
                text: day.day.condition.text,
                icon: day.day.condition.icon,
              },
              uv: day.day.uv,
            },
          })),
        },
      };

      res.json(weatherData);
    } catch (error) {
      console.error("Weather API error:", error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Compatibility analysis endpoint
  app.get("/api/compatibility", async (req, res) => {
    try {
      const location = req.query.location as string;
      const preferences = JSON.parse(req.query.preferences as string) as UserPreferences;

      // Fetch weather data first
      const apiKey = process.env.WEATHER_API_KEY;
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(location)}&days=7&aqi=yes`
      );

      if (!response.ok) {
        return res.status(response.status).json({ error: "Failed to fetch weather data" });
      }

      const weatherData = await response.json();
      const current = weatherData.current;
      const forecast = weatherData.forecast.forecastday;

      // Calculate average conditions over next 7 days
      const avgTemp = forecast.reduce((sum: number, day: any) => sum + day.day.avgtemp_c, 0) / forecast.length;
      const avgHumidity = forecast.reduce((sum: number, day: any) => sum + day.day.avghumidity, 0) / forecast.length;
      const maxWind = Math.max(...forecast.map((day: any) => day.day.maxwind_kph));

      // Analyze temperature compatibility
      const tempInRange = avgTemp >= preferences.minTemp && avgTemp <= preferences.maxTemp;
      const tempDiff = tempInRange ? 0 : Math.min(
        Math.abs(avgTemp - preferences.minTemp),
        Math.abs(avgTemp - preferences.maxTemp)
      );

      let tempStatus: "excellent" | "good" | "moderate" | "poor";
      let tempMessage: string;

      if (tempInRange) {
        tempStatus = "excellent";
        tempMessage = `Perfect! Average temperature (${Math.round(avgTemp)}°C) is within your preferred range.`;
      } else if (tempDiff <= 5) {
        tempStatus = "good";
        tempMessage = `Good. Average temperature (${Math.round(avgTemp)}°C) is close to your preferred range.`;
      } else if (tempDiff <= 10) {
        tempStatus = "moderate";
        tempMessage = `Moderate. Average temperature (${Math.round(avgTemp)}°C) is ${Math.round(tempDiff)}°C from your preferred range.`;
      } else {
        tempStatus = "poor";
        tempMessage = `Not ideal. Average temperature (${Math.round(avgTemp)}°C) is ${Math.round(tempDiff)}°C from your preferred range.`;
      }

      // Analyze humidity compatibility
      const humidityInRange = avgHumidity >= preferences.minHumidity && avgHumidity <= preferences.maxHumidity;
      const humidityDiff = humidityInRange ? 0 : Math.min(
        Math.abs(avgHumidity - preferences.minHumidity),
        Math.abs(avgHumidity - preferences.maxHumidity)
      );

      let humidityStatus: "excellent" | "good" | "moderate" | "poor";
      let humidityMessage: string;

      if (humidityInRange) {
        humidityStatus = "excellent";
        humidityMessage = `Perfect! Average humidity (${Math.round(avgHumidity)}%) matches your preference.`;
      } else if (humidityDiff <= 10) {
        humidityStatus = "good";
        humidityMessage = `Good. Average humidity (${Math.round(avgHumidity)}%) is close to your preferred range.`;
      } else if (humidityDiff <= 20) {
        humidityStatus = "moderate";
        humidityMessage = `Moderate. Average humidity (${Math.round(avgHumidity)}%) is ${Math.round(humidityDiff)}% from your preferred range.`;
      } else {
        humidityStatus = "poor";
        humidityMessage = `Not ideal. Average humidity (${Math.round(avgHumidity)}%) is ${Math.round(humidityDiff)}% from your preferred range.`;
      }

      // Analyze wind compatibility
      const windOk = maxWind <= preferences.maxWindSpeed;

      let windStatus: "excellent" | "good" | "moderate" | "poor";
      let windMessage: string;

      if (windOk) {
        windStatus = "excellent";
        windMessage = `Excellent! Maximum wind speed (${Math.round(maxWind)} km/h) is below your limit.`;
      } else if (maxWind <= preferences.maxWindSpeed + 10) {
        windStatus = "good";
        windMessage = `Good. Maximum wind speed (${Math.round(maxWind)} km/h) is slightly above your limit.`;
      } else if (maxWind <= preferences.maxWindSpeed + 20) {
        windStatus = "moderate";
        windMessage = `Moderate. Maximum wind speed (${Math.round(maxWind)} km/h) exceeds your limit by ${Math.round(maxWind - preferences.maxWindSpeed)} km/h.`;
      } else {
        windStatus = "poor";
        windMessage = `Windy. Maximum wind speed (${Math.round(maxWind)} km/h) significantly exceeds your limit.`;
      }

      // Analyze air quality
      let airQualityStatus: "excellent" | "good" | "moderate" | "poor" | undefined;
      let airQualityMessage: string | undefined;

      if (current.air_quality && current.air_quality["us-epa-index"]) {
        const aqiIndex = current.air_quality["us-epa-index"];
        
        if (aqiIndex <= 1) {
          airQualityStatus = "excellent";
          airQualityMessage = "Excellent air quality. Safe for all activities.";
        } else if (aqiIndex <= 2) {
          airQualityStatus = "good";
          airQualityMessage = "Good air quality. Generally acceptable.";
        } else if (aqiIndex <= 3) {
          airQualityStatus = "moderate";
          airQualityMessage = "Moderate air quality. May affect sensitive individuals.";
        } else {
          airQualityStatus = "poor";
          airQualityMessage = "Poor air quality. Health concerns for sensitive groups.";
        }
      }

      // Calculate overall score
      const statusScores = {
        excellent: 100,
        good: 75,
        moderate: 50,
        poor: 25,
      };

      const scores = [
        statusScores[tempStatus],
        statusScores[humidityStatus],
        statusScores[windStatus],
      ];

      if (airQualityStatus) {
        scores.push(statusScores[airQualityStatus]);
      }

      const overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

      let overall: "excellent" | "good" | "moderate" | "poor";
      if (overallScore >= 90) overall = "excellent";
      else if (overallScore >= 70) overall = "good";
      else if (overallScore >= 50) overall = "moderate";
      else overall = "poor";

      // Health advisory based on lung condition
      let healthAdvisory: string | undefined;

      if (preferences.lungCondition !== "none") {
        const advisories: Record<string, string> = {
          asthma: "For asthma: Monitor air quality closely. Avoid outdoor activities during high pollution. Carry your inhaler.",
          copd: "For COPD: Be cautious with temperature extremes. High humidity may worsen symptoms. Consult your doctor before travel.",
          bronchitis: "For bronchitis: Cold, dry air may irritate airways. Stay hydrated and avoid sudden temperature changes.",
          emphysema: "For emphysema: High altitudes and poor air quality can be problematic. Plan indoor activities when needed.",
          pulmonary_fibrosis: "For pulmonary fibrosis: Monitor oxygen levels. Avoid areas with poor air quality or extreme temperatures.",
          allergic_rhinitis: "For allergic rhinitis: Check local pollen counts. Antihistamines may be helpful. Avoid peak pollen times.",
        };

        healthAdvisory = advisories[preferences.lungCondition];

        // Add air quality specific warning
        if (airQualityStatus === "poor" || airQualityStatus === "moderate") {
          healthAdvisory += " Current air quality may affect your respiratory condition.";
        }
      }

      const compatibility: CompatibilityAnalysis = {
        overall,
        score: overallScore,
        factors: {
          temperature: {
            status: tempStatus,
            message: tempMessage,
          },
          humidity: {
            status: humidityStatus,
            message: humidityMessage,
          },
          wind: {
            status: windStatus,
            message: windMessage,
          },
          ...(airQualityStatus && airQualityMessage && {
            airQuality: {
              status: airQualityStatus,
              message: airQualityMessage,
            },
          }),
        },
        healthAdvisory,
      };

      res.json(compatibility);
    } catch (error) {
      console.error("Compatibility analysis error:", error);
      res.status(500).json({ error: "Failed to analyze compatibility" });
    }
  });

  // Hotels endpoint (mock data for MVP)
  app.get("/api/hotels/:location", async (req, res) => {
    const { location } = req.params;

    // Generate mock hotel data
    const hotels: Hotel[] = [
      {
        id: "1",
        name: "Grand Plaza Hotel",
        rating: 5,
        distance: "0.5 km from city center",
        priceRange: "$150-250/night",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop",
        address: `123 Main Street, ${location}`,
      },
      {
        id: "2",
        name: "Comfort Inn & Suites",
        rating: 4,
        distance: "1.2 km from city center",
        priceRange: "$80-120/night",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&auto=format&fit=crop",
        address: `456 Park Avenue, ${location}`,
      },
      {
        id: "3",
        name: "Riverside Resort",
        rating: 5,
        distance: "2.0 km from city center",
        priceRange: "$200-350/night",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop",
        address: `789 River Road, ${location}`,
      },
      {
        id: "4",
        name: "City View Apartments",
        rating: 4,
        distance: "0.8 km from city center",
        priceRange: "$100-180/night",
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&auto=format&fit=crop",
        address: `321 Downtown Blvd, ${location}`,
      },
      {
        id: "5",
        name: "Budget Lodge",
        rating: 3,
        distance: "3.5 km from city center",
        priceRange: "$50-80/night",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop",
        address: `654 Highway 101, ${location}`,
      },
      {
        id: "6",
        name: "Luxury Palace Hotel",
        rating: 5,
        distance: "0.3 km from city center",
        priceRange: "$300-500/night",
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&auto=format&fit=crop",
        address: `999 Royal Street, ${location}`,
      },
    ];

    res.json(hotels);
  });

  // Flights endpoint (mock data for MVP)
  app.post("/api/flights", async (req, res) => {
    try {
      const flightSearch = flightSearchSchema.parse(req.body);
      const { from, to } = flightSearch;

      // Generate mock flight data
      const flights: Flight[] = [
        {
          id: "1",
          airline: "SkyWings Airlines",
          flightNumber: "SW123",
          departure: {
            airport: from,
            time: "08:00 AM",
          },
          arrival: {
            airport: to,
            time: "11:30 AM",
          },
          duration: "3h 30m",
          stops: 0,
          price: "349",
          class: "Economy",
        },
        {
          id: "2",
          airline: "Global Air",
          flightNumber: "GA456",
          departure: {
            airport: from,
            time: "10:15 AM",
          },
          arrival: {
            airport: to,
            time: "02:45 PM",
          },
          duration: "4h 30m",
          stops: 1,
          price: "279",
          class: "Economy",
        },
        {
          id: "3",
          airline: "Premium Jets",
          flightNumber: "PJ789",
          departure: {
            airport: from,
            time: "02:30 PM",
          },
          arrival: {
            airport: to,
            time: "06:00 PM",
          },
          duration: "3h 30m",
          stops: 0,
          price: "599",
          class: "Business",
        },
        {
          id: "4",
          airline: "Budget Airways",
          flightNumber: "BA321",
          departure: {
            airport: from,
            time: "06:00 AM",
          },
          arrival: {
            airport: to,
            time: "11:30 AM",
          },
          duration: "5h 30m",
          stops: 2,
          price: "199",
          class: "Economy",
        },
        {
          id: "5",
          airline: "SkyWings Airlines",
          flightNumber: "SW567",
          departure: {
            airport: from,
            time: "04:45 PM",
          },
          arrival: {
            airport: to,
            time: "08:15 PM",
          },
          duration: "3h 30m",
          stops: 0,
          price: "429",
          class: "Premium Economy",
        },
      ];

      res.json(flights);
    } catch (error) {
      console.error("Flight search error:", error);
      res.status(400).json({ error: "Invalid flight search parameters" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
