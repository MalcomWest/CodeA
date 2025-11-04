import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plane, Clock, MapPin, DollarSign } from "lucide-react";
import type { Flight } from "@shared/schema";

interface FlightsSectionProps {
  flights: Flight[];
  destination: string;
  onSearch: (origin: string) => void;
  isLoading?: boolean;
}

export function FlightsSection({ flights, destination, onSearch, isLoading }: FlightsSectionProps) {
  const [origin, setOrigin] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin.trim()) {
      onSearch(origin.trim());
    }
  };

  return (
    <div className="py-16 px-6 bg-muted/30" id="flights">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Plane className="h-8 w-8 text-primary" />
            Flights to {destination}
          </h2>
          <p className="text-lg text-muted-foreground">
            Find the best flights from your location
          </p>
        </div>

        {/* Origin Input */}
        <Card className="mb-8 border-card-border">
          <CardHeader>
            <CardTitle>Your Current Location</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="origin" className="sr-only">
                  Departure City
                </Label>
                <Input
                  id="origin"
                  type="text"
                  placeholder="e.g., New York, London, Tokyo..."
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="h-12 text-base"
                  data-testid="input-origin"
                  disabled={isLoading}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={!origin.trim() || isLoading}
                className="px-8"
                data-testid="button-search-flights"
              >
                {isLoading ? "Searching..." : "Search Flights"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Flights List */}
        {flights.length > 0 && (
          <div className="space-y-4">
            {flights.map((flight, index) => (
              <Card
                key={flight.id}
                className="hover-elevate active-elevate-2 transition-all border-card-border"
                data-testid={`card-flight-${index}`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Flight Info */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="text-sm font-semibold">
                          {flight.airline}
                        </Badge>
                        <span className="text-sm text-muted-foreground" data-testid={`text-flight-number-${index}`}>
                          {flight.flightNumber}
                        </span>
                        {flight.stops === 0 && (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                            Direct
                          </Badge>
                        )}
                        {flight.stops > 0 && (
                          <Badge variant="outline">
                            {flight.stops} {flight.stops === 1 ? "stop" : "stops"}
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Departure */}
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Departure</div>
                          <div className="font-semibold text-lg" data-testid={`text-departure-time-${index}`}>
                            {flight.departure.time}
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {flight.departure.airport}
                          </div>
                        </div>

                        {/* Duration */}
                        <div className="flex flex-col items-center justify-center">
                          <Clock className="h-5 w-5 text-muted-foreground mb-1" />
                          <div className="text-sm font-medium" data-testid={`text-duration-${index}`}>
                            {flight.duration}
                          </div>
                        </div>

                        {/* Arrival */}
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Arrival</div>
                          <div className="font-semibold text-lg" data-testid={`text-arrival-time-${index}`}>
                            {flight.arrival.time}
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {flight.arrival.airport}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex lg:flex-col items-center lg:items-end gap-4 lg:gap-3">
                      <div className="text-center lg:text-right">
                        <div className="text-sm text-muted-foreground mb-1">From</div>
                        <div className="text-3xl font-bold text-primary flex items-center gap-1" data-testid={`text-price-${index}`}>
                          <DollarSign className="h-6 w-6" />
                          {flight.price}
                        </div>
                        <div className="text-sm text-muted-foreground">{flight.class}</div>
                      </div>
                      <Button className="w-full lg:w-auto" data-testid={`button-book-flight-${index}`}>
                        Book Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
