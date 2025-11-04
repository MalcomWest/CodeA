import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Thermometer, Droplets, Wind, Heart } from "lucide-react";
import type { UserPreferences } from "@shared/schema";

interface PreferenceFormProps {
  onSubmit: (preferences: UserPreferences) => void;
}

const lungConditions = [
  { value: "none", label: "None" },
  { value: "asthma", label: "Asthma" },
  { value: "copd", label: "COPD (Chronic Obstructive Pulmonary Disease)" },
  { value: "bronchitis", label: "Bronchitis" },
  { value: "emphysema", label: "Emphysema" },
  { value: "pulmonary_fibrosis", label: "Pulmonary Fibrosis" },
  { value: "allergic_rhinitis", label: "Allergic Rhinitis" },
] as const;

export function PreferenceForm({ onSubmit }: PreferenceFormProps) {
  const [minTemp, setMinTemp] = useState(15);
  const [maxTemp, setMaxTemp] = useState(28);
  const [minHumidity, setMinHumidity] = useState(30);
  const [maxHumidity, setMaxHumidity] = useState(70);
  const [maxWindSpeed, setMaxWindSpeed] = useState(25);
  const [lungCondition, setLungCondition] = useState<UserPreferences["lungCondition"]>("none");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      minTemp,
      maxTemp,
      minHumidity,
      maxHumidity,
      maxWindSpeed,
      lungCondition,
    });
  };

  return (
    <div className="py-16 px-6" id="preferences">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Weather Preferences</h2>
          <p className="text-lg text-muted-foreground">
            Tell us about your ideal climate conditions and any health considerations
          </p>
        </div>

        <Card className="border-card-border">
          <CardHeader>
            <CardTitle className="text-2xl">Comfort Settings</CardTitle>
            <CardDescription>
              Adjust the sliders to match your preferred weather conditions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Temperature Range */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Thermometer className="h-6 w-6 text-primary" />
                  <Label className="text-base font-semibold">Temperature Range (°C)</Label>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Minimum</span>
                    <span className="text-lg font-bold text-primary" data-testid="text-min-temp">
                      {minTemp}°C
                    </span>
                  </div>
                  <Slider
                    value={[minTemp]}
                    onValueChange={([value]) => setMinTemp(Math.min(value, maxTemp - 1))}
                    min={-10}
                    max={40}
                    step={1}
                    data-testid="slider-min-temp"
                  />
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-sm font-medium text-muted-foreground">Maximum</span>
                    <span className="text-lg font-bold text-primary" data-testid="text-max-temp">
                      {maxTemp}°C
                    </span>
                  </div>
                  <Slider
                    value={[maxTemp]}
                    onValueChange={([value]) => setMaxTemp(Math.max(value, minTemp + 1))}
                    min={-10}
                    max={40}
                    step={1}
                    data-testid="slider-max-temp"
                  />
                </div>
              </div>

              {/* Humidity Range */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Droplets className="h-6 w-6 text-primary" />
                  <Label className="text-base font-semibold">Humidity Range (%)</Label>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Minimum</span>
                    <span className="text-lg font-bold text-primary" data-testid="text-min-humidity">
                      {minHumidity}%
                    </span>
                  </div>
                  <Slider
                    value={[minHumidity]}
                    onValueChange={([value]) => setMinHumidity(Math.min(value, maxHumidity - 1))}
                    min={0}
                    max={100}
                    step={5}
                    data-testid="slider-min-humidity"
                  />
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-sm font-medium text-muted-foreground">Maximum</span>
                    <span className="text-lg font-bold text-primary" data-testid="text-max-humidity">
                      {maxHumidity}%
                    </span>
                  </div>
                  <Slider
                    value={[maxHumidity]}
                    onValueChange={([value]) => setMaxHumidity(Math.max(value, minHumidity + 1))}
                    min={0}
                    max={100}
                    step={5}
                    data-testid="slider-max-humidity"
                  />
                </div>
              </div>

              {/* Wind Speed */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Wind className="h-6 w-6 text-primary" />
                  <Label className="text-base font-semibold">Maximum Wind Speed (km/h)</Label>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Up to</span>
                    <span className="text-lg font-bold text-primary" data-testid="text-max-wind">
                      {maxWindSpeed} km/h
                    </span>
                  </div>
                  <Slider
                    value={[maxWindSpeed]}
                    onValueChange={([value]) => setMaxWindSpeed(value)}
                    min={0}
                    max={100}
                    step={5}
                    data-testid="slider-max-wind"
                  />
                </div>
              </div>

              {/* Lung Condition */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Heart className="h-6 w-6 text-primary" />
                  <Label className="text-base font-semibold">Respiratory Health</Label>
                </div>
                <Select value={lungCondition} onValueChange={(value) => setLungCondition(value as UserPreferences["lungCondition"])}>
                  <SelectTrigger className="w-full" data-testid="select-lung-condition">
                    <SelectValue placeholder="Select your condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {lungConditions.map((condition) => (
                      <SelectItem key={condition.value} value={condition.value}>
                        {condition.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  This helps us provide personalized health advisories for your destination
                </p>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full text-lg py-6"
                data-testid="button-submit-preferences"
              >
                Continue to Location Search
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
