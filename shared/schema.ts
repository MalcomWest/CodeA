import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// User Preferences Schema
export const userPreferencesSchema = z.object({
  minTemp: z.number().min(-50).max(50),
  maxTemp: z.number().min(-50).max(50),
  minHumidity: z.number().min(0).max(100),
  maxHumidity: z.number().min(0).max(100),
  maxWindSpeed: z.number().min(0).max(200),
  lungCondition: z.enum([
    "none",
    "asthma",
    "copd",
    "bronchitis",
    "emphysema",
    "pulmonary_fibrosis",
    "allergic_rhinitis",
  ]),
});

export type UserPreferences = z.infer<typeof userPreferencesSchema>;

// Weather Data Schema
export const weatherDataSchema = z.object({
  location: z.string(),
  country: z.string(),
  localtime: z.string(),
  current: z.object({
    temp_c: z.number(),
    temp_f: z.number(),
    condition: z.object({
      text: z.string(),
      icon: z.string(),
    }),
    wind_mph: z.number(),
    wind_kph: z.number(),
    wind_degree: z.number(),
    wind_dir: z.string(),
    pressure_mb: z.number(),
    humidity: z.number(),
    feelslike_c: z.number(),
    feelslike_f: z.number(),
    uv: z.number(),
    air_quality: z.object({
      pm2_5: z.number().optional(),
      pm10: z.number().optional(),
      us_epa_index: z.number().optional(),
      gb_defra_index: z.number().optional(),
    }).optional(),
  }),
  forecast: z.object({
    forecastday: z.array(
      z.object({
        date: z.string(),
        day: z.object({
          maxtemp_c: z.number(),
          maxtemp_f: z.number(),
          mintemp_c: z.number(),
          mintemp_f: z.number(),
          avgtemp_c: z.number(),
          avgtemp_f: z.number(),
          maxwind_mph: z.number(),
          maxwind_kph: z.number(),
          avghumidity: z.number(),
          daily_chance_of_rain: z.number(),
          condition: z.object({
            text: z.string(),
            icon: z.string(),
          }),
          uv: z.number(),
        }),
      })
    ),
  }),
});

export type WeatherData = z.infer<typeof weatherDataSchema>;

// Compatibility Analysis Schema
export const compatibilitySchema = z.object({
  overall: z.enum(["excellent", "good", "moderate", "poor"]),
  score: z.number().min(0).max(100),
  factors: z.object({
    temperature: z.object({
      status: z.enum(["excellent", "good", "moderate", "poor"]),
      message: z.string(),
    }),
    humidity: z.object({
      status: z.enum(["excellent", "good", "moderate", "poor"]),
      message: z.string(),
    }),
    wind: z.object({
      status: z.enum(["excellent", "good", "moderate", "poor"]),
      message: z.string(),
    }),
    airQuality: z.object({
      status: z.enum(["excellent", "good", "moderate", "poor"]),
      message: z.string(),
    }).optional(),
  }),
  healthAdvisory: z.string().optional(),
});

export type CompatibilityAnalysis = z.infer<typeof compatibilitySchema>;

// Hotel Schema
export const hotelSchema = z.object({
  id: z.string(),
  name: z.string(),
  rating: z.number().min(0).max(5),
  distance: z.string(),
  priceRange: z.string(),
  image: z.string(),
  address: z.string(),
});

export type Hotel = z.infer<typeof hotelSchema>;

// Flight Schema
export const flightSchema = z.object({
  id: z.string(),
  airline: z.string(),
  flightNumber: z.string(),
  departure: z.object({
    airport: z.string(),
    time: z.string(),
  }),
  arrival: z.object({
    airport: z.string(),
    time: z.string(),
  }),
  duration: z.string(),
  stops: z.number(),
  price: z.string(),
  class: z.string(),
});

export type Flight = z.infer<typeof flightSchema>;

// Flight Search Request Schema
export const flightSearchSchema = z.object({
  from: z.string().min(1, "Origin is required"),
  to: z.string().min(1, "Destination is required"),
});

export type FlightSearch = z.infer<typeof flightSearchSchema>;
