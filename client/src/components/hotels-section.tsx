import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Star } from "lucide-react";
import type { Hotel } from "@shared/schema";

interface HotelsSectionProps {
  hotels: Hotel[];
  location: string;
}

export function HotelsSection({ hotels, location }: HotelsSectionProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating
            ? "fill-yellow-400 text-yellow-400"
            : "text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <div className="py-16 px-6" id="hotels">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Building2 className="h-8 w-8 text-primary" />
            Accommodations Near {location}
          </h2>
          <p className="text-lg text-muted-foreground">
            Comfortable places to stay during your visit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel, index) => (
            <Card
              key={hotel.id}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all border-card-border"
              data-testid={`card-hotel-${index}`}
            >
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                  data-testid={`img-hotel-${index}`}
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg" data-testid={`text-hotel-name-${index}`}>
                  {hotel.name}
                </CardTitle>
                <div className="flex items-center gap-1 mt-2">
                  {renderStars(hotel.rating)}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span data-testid={`text-hotel-distance-${index}`}>{hotel.distance}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {hotel.address}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <Badge variant="secondary" className="text-base font-semibold" data-testid={`text-hotel-price-${index}`}>
                    {hotel.priceRange}
                  </Badge>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline" data-testid={`button-view-hotel-${index}`}>
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
