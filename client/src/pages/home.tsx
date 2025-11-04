import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/hero-section";
import { PreferenceForm } from "@/components/preference-form";
import { LocationSearch } from "@/components/location-search";
import { WeatherDisplay } from "@/components/weather-display";
import { CompatibilityAnalysisComponent } from "@/components/compatibility-analysis";
import { HotelsSection } from "@/components/hotels-section";
import { FlightsSection } from "@/components/flights-section";
import { WeatherSkeleton, HotelsSkeleton } from "@/components/loading-skeleton";
import { useToast } from "@/hooks/use-toast";
import type { UserPreferences, WeatherData, CompatibilityAnalysis, Hotel, Flight } from "@shared/schema";

export default function Home() {
  const [step, setStep] = useState<"hero" | "preferences" | "search" | "results">("hero");
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [searchLocation, setSearchLocation] = useState<string>("");
  const [flightOrigin, setFlightOrigin] = useState<string>("");
  
  const { toast } = useToast();
  const preferencesRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Fetch weather data
  const { data: weatherData, isLoading: weatherLoading } = useQuery<WeatherData>({
    queryKey: ["/api/weather", searchLocation],
    enabled: !!searchLocation && step === "results",
    queryFn: async () => {
      const response = await fetch(`/api/weather/${encodeURIComponent(searchLocation)}`);
      if (!response.ok) throw new Error("Failed to fetch weather data");
      return response.json();
    },
  });

  // Fetch compatibility analysis
  const { data: compatibility } = useQuery<CompatibilityAnalysis>({
    queryKey: ["/api/compatibility", searchLocation, preferences],
    enabled: !!weatherData && !!preferences,
    queryFn: async () => {
      const params = new URLSearchParams({
        location: searchLocation,
        preferences: JSON.stringify(preferences),
      });
      const response = await fetch(`/api/compatibility?${params}`);
      if (!response.ok) throw new Error("Failed to fetch compatibility");
      return response.json();
    },
  });

  // Fetch hotels
  const { data: hotels = [] } = useQuery<Hotel[]>({
    queryKey: ["/api/hotels", searchLocation],
    enabled: !!weatherData,
    queryFn: async () => {
      const response = await fetch(`/api/hotels/${encodeURIComponent(searchLocation)}`);
      if (!response.ok) throw new Error("Failed to fetch hotels");
      return response.json();
    },
  });

  // Fetch flights
  const { data: flights = [], isLoading: flightsLoading } = useQuery<Flight[]>({
    queryKey: ["/api/flights", flightOrigin, searchLocation],
    enabled: !!flightOrigin && !!searchLocation,
    queryFn: async () => {
      const response = await fetch("/api/flights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from: flightOrigin, to: searchLocation }),
      });
      if (!response.ok) throw new Error("Failed to fetch flights");
      return response.json();
    },
  });

  const handleGetStarted = () => {
    setStep("preferences");
    setTimeout(() => {
      preferencesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handlePreferencesSubmit = (prefs: UserPreferences) => {
    setPreferences(prefs);
    setStep("search");
    setTimeout(() => {
      searchRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    toast({
      title: "Preferences saved!",
      description: "Now search for your destination to see weather compatibility.",
    });
  };

  const handleLocationSearch = (location: string) => {
    setSearchLocation(location);
    setStep("results");
    setFlightOrigin("");
  };

  const handleFlightSearch = (origin: string) => {
    setFlightOrigin(origin);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection onGetStarted={handleGetStarted} />

      {/* Preferences Form */}
      {step !== "hero" && (
        <div ref={preferencesRef}>
          <PreferenceForm onSubmit={handlePreferencesSubmit} />
        </div>
      )}

      {/* Location Search */}
      {(step === "search" || step === "results") && (
        <div ref={searchRef}>
          <LocationSearch 
            onSearch={handleLocationSearch}
            isLoading={weatherLoading}
          />
        </div>
      )}

      {/* Results */}
      {step === "results" && (
        <>
          {weatherLoading ? (
            <WeatherSkeleton />
          ) : weatherData ? (
            <>
              <WeatherDisplay weather={weatherData} />
              
              {compatibility && (
                <CompatibilityAnalysisComponent compatibility={compatibility} />
              )}

              {hotels.length > 0 ? (
                <HotelsSection hotels={hotels} location={weatherData.location} />
              ) : (
                <HotelsSkeleton />
              )}

              <FlightsSection
                flights={flights}
                destination={weatherData.location}
                onSearch={handleFlightSearch}
                isLoading={flightsLoading}
              />
            </>
          ) : null}
        </>
      )}

      {/* Footer */}
      <footer className="bg-muted/50 py-12 px-6 mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-3">About</h3>
              <p className="text-sm text-muted-foreground">
                Personal Climate Compass helps you find destinations that match your ideal weather 
                preferences and health needs.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Disclaimer</h3>
              <p className="text-sm text-muted-foreground">
                Weather information is for reference only. Please consult healthcare professionals 
                for medical advice related to respiratory conditions.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Data Sources</h3>
              <p className="text-sm text-muted-foreground">
                Weather data provided by WeatherAPI.com. Hotel and flight information for demonstration purposes.
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Personal Climate Compass. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
