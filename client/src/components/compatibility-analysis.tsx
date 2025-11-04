import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, XCircle, AlertCircle } from "lucide-react";
import type { CompatibilityAnalysis } from "@shared/schema";

interface CompatibilityAnalysisProps {
  compatibility: CompatibilityAnalysis;
}

export function CompatibilityAnalysisComponent({ compatibility }: CompatibilityAnalysisProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "excellent":
        return <CheckCircle2 className="h-6 w-6 text-green-600" />;
      case "good":
        return <CheckCircle2 className="h-6 w-6 text-blue-600" />;
      case "moderate":
        return <AlertTriangle className="h-6 w-6 text-yellow-600" />;
      case "poor":
        return <XCircle className="h-6 w-6 text-red-600" />;
      default:
        return <AlertCircle className="h-6 w-6 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
      case "good":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
      case "moderate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "poor":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getOverallMessage = () => {
    switch (compatibility.overall) {
      case "excellent":
        return "This location is an excellent match for your preferences!";
      case "good":
        return "This location is a good match for your preferences";
      case "moderate":
        return "This location moderately matches your preferences";
      case "poor":
        return "This location may not match your preferences well";
      default:
        return "Compatibility analysis completed";
    }
  };

  return (
    <div className="py-16 px-6 bg-muted/30" id="compatibility">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Climate Compatibility</h2>
          <p className="text-lg text-muted-foreground">
            How well does this location match your preferences?
          </p>
        </div>

        {/* Overall Status Card */}
        <Card className="mb-8 border-2 border-card-border">
          <CardContent className="pt-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                {getStatusIcon(compatibility.overall)}
              </div>
              <Badge className={`${getStatusColor(compatibility.overall)} text-lg px-6 py-2 mb-4`}>
                {compatibility.overall.toUpperCase()}
              </Badge>
              <h3 className="text-2xl font-bold mb-2" data-testid="text-compatibility-message">
                {getOverallMessage()}
              </h3>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-compatibility-score">
                {compatibility.score}%
              </div>
              <p className="text-muted-foreground">Compatibility Score</p>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Temperature */}
          <Card className="border-card-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(compatibility.factors.temperature.status)}
                <span>Temperature</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className={getStatusColor(compatibility.factors.temperature.status)}>
                {compatibility.factors.temperature.status}
              </Badge>
              <p className="mt-3 text-sm text-muted-foreground" data-testid="text-temp-message">
                {compatibility.factors.temperature.message}
              </p>
            </CardContent>
          </Card>

          {/* Humidity */}
          <Card className="border-card-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(compatibility.factors.humidity.status)}
                <span>Humidity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className={getStatusColor(compatibility.factors.humidity.status)}>
                {compatibility.factors.humidity.status}
              </Badge>
              <p className="mt-3 text-sm text-muted-foreground" data-testid="text-humidity-message">
                {compatibility.factors.humidity.message}
              </p>
            </CardContent>
          </Card>

          {/* Wind */}
          <Card className="border-card-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(compatibility.factors.wind.status)}
                <span>Wind Speed</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className={getStatusColor(compatibility.factors.wind.status)}>
                {compatibility.factors.wind.status}
              </Badge>
              <p className="mt-3 text-sm text-muted-foreground" data-testid="text-wind-message">
                {compatibility.factors.wind.message}
              </p>
            </CardContent>
          </Card>

          {/* Air Quality */}
          {compatibility.factors.airQuality && (
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getStatusIcon(compatibility.factors.airQuality.status)}
                  <span>Air Quality</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Badge className={getStatusColor(compatibility.factors.airQuality.status)}>
                  {compatibility.factors.airQuality.status}
                </Badge>
                <p className="mt-3 text-sm text-muted-foreground" data-testid="text-air-message">
                  {compatibility.factors.airQuality.message}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Health Advisory */}
        {compatibility.healthAdvisory && (
          <Card className="border-l-4 border-l-orange-500 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-900 dark:text-orange-200">
                <AlertTriangle className="h-6 w-6" />
                Health Advisory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-orange-800 dark:text-orange-300" data-testid="text-health-advisory">
                {compatibility.healthAdvisory}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
