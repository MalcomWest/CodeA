import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, MapPin } from "lucide-react";

interface LocationSearchProps {
  onSearch: (location: string) => void;
  isLoading?: boolean;
}

export function LocationSearch({ onSearch, isLoading }: LocationSearchProps) {
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim()) {
      onSearch(location.trim());
    }
  };

  return (
    <div className="py-16 px-6 bg-muted/30" id="location-search">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Search Destination</h2>
          <p className="text-lg text-muted-foreground">
            Enter a city or location to check its weather compatibility
          </p>
        </div>

        <Card className="border-card-border">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <MapPin className="h-6 w-6 text-primary" />
              Find Your Destination
            </CardTitle>
            <CardDescription>
              Search for any city worldwide to see detailed weather forecasts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="e.g., London, Paris, Tokyo, New York..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 h-12 text-base"
                  data-testid="input-location"
                  disabled={isLoading}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={!location.trim() || isLoading}
                className="px-8"
                data-testid="button-search-location"
              >
                {isLoading ? "Searching..." : "Search"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
