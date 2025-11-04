import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function WeatherSkeleton() {
  return (
    <div className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <div className="h-10 bg-muted rounded-md w-64 mx-auto animate-pulse" />
          <div className="h-6 bg-muted rounded-md w-48 mx-auto animate-pulse" />
        </div>

        <Card className="mb-12 border-card-border">
          <div className="p-8 space-y-6">
            <div className="flex items-center justify-center gap-8">
              <div className="w-24 h-24 bg-muted rounded-full animate-pulse" />
              <div className="space-y-3">
                <div className="h-20 w-32 bg-muted rounded-md animate-pulse" />
                <div className="h-6 w-24 bg-muted rounded-md animate-pulse" />
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <Card key={i} className="border-card-border">
              <CardHeader className="pb-3">
                <div className="h-4 bg-muted rounded-md animate-pulse" />
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-muted rounded-full mx-auto animate-pulse" />
                <div className="h-8 bg-muted rounded-md animate-pulse" />
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded-md animate-pulse" />
                  <div className="h-3 bg-muted rounded-md animate-pulse" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HotelsSkeleton() {
  return (
    <div className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <div className="h-10 bg-muted rounded-md w-96 mx-auto animate-pulse" />
          <div className="h-6 bg-muted rounded-md w-64 mx-auto animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="overflow-hidden border-card-border">
              <div className="aspect-video bg-muted animate-pulse" />
              <CardHeader>
                <div className="h-6 bg-muted rounded-md animate-pulse" />
                <div className="h-4 bg-muted rounded-md w-24 animate-pulse mt-2" />
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="h-4 bg-muted rounded-md animate-pulse" />
                <div className="h-4 bg-muted rounded-md w-3/4 animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
