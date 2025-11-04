import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Thermometer, Droplets, Wind, Sun, CloudRain, Eye } from "lucide-react";
import type { WeatherData } from "@shared/schema";

interface WeatherDisplayProps {
  weather: WeatherData;
}

export function WeatherDisplay({ weather }: WeatherDisplayProps) {
  const { location, country, current, forecast } = weather;

  const getAirQualityLabel = (index?: number) => {
    if (!index) return "N/A";
    if (index <= 1) return "Good";
    if (index <= 2) return "Moderate";
    if (index <= 3) return "Unhealthy for Sensitive";
    if (index <= 4) return "Unhealthy";
    return "Very Unhealthy";
  };

  const getAirQualityColor = (index?: number) => {
    if (!index) return "bg-muted";
    if (index <= 1) return "bg-green-500";
    if (index <= 2) return "bg-yellow-500";
    if (index <= 3) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <div className="py-16 px-6" id="weather">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">{location}, {country}</h2>
          <p className="text-lg text-muted-foreground">Current Weather & 7-Day Forecast</p>
        </div>

        {/* Current Weather Hero Card */}
        <Card className="mb-12 border-card-border overflow-hidden">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
                  <img
                    src={`https:${current.condition.icon}`}
                    alt={current.condition.text}
                    className="w-24 h-24"
                    data-testid="img-weather-icon"
                  />
                  <div>
                    <div className="text-6xl md:text-7xl font-bold" data-testid="text-current-temp">
                      {Math.round(current.temp_c)}°C
                    </div>
                    <div className="text-xl text-muted-foreground">
                      Feels like {Math.round(current.feelslike_c)}°C
                    </div>
                  </div>
                </div>
                <div className="text-2xl font-semibold mb-2" data-testid="text-weather-condition">
                  {current.condition.text}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Droplets className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-muted-foreground mb-1">Humidity</div>
                  <div className="text-2xl font-bold" data-testid="text-current-humidity">
                    {current.humidity}%
                  </div>
                </div>
                <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Wind className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-muted-foreground mb-1">Wind</div>
                  <div className="text-2xl font-bold" data-testid="text-current-wind">
                    {Math.round(current.wind_kph)} km/h
                  </div>
                </div>
                <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Sun className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-muted-foreground mb-1">UV Index</div>
                  <div className="text-2xl font-bold" data-testid="text-current-uv">
                    {current.uv}
                  </div>
                </div>
                <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Eye className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-muted-foreground mb-1">Air Quality</div>
                  <Badge className={`${getAirQualityColor(current.air_quality?.us_epa_index)} text-white`}>
                    {getAirQualityLabel(current.air_quality?.us_epa_index)}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 7-Day Forecast */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">7-Day Forecast</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {forecast.forecastday.map((day, index) => (
              <Card
                key={day.date}
                className="hover-elevate active-elevate-2 transition-all border-card-border"
                data-testid={`card-forecast-${index}`}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-center">
                    {new Date(day.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-center">
                    <img
                      src={`https:${day.day.condition.icon}`}
                      alt={day.day.condition.text}
                      className="w-16 h-16"
                    />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {Math.round(day.day.maxtemp_c)}°
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {Math.round(day.day.mintemp_c)}°
                    </div>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Humidity:</span>
                      <span className="font-medium">{day.day.avghumidity}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Wind:</span>
                      <span className="font-medium">{Math.round(day.day.maxwind_kph)} km/h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rain:</span>
                      <span className="font-medium">{day.day.daily_chance_of_rain}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
