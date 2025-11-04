import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@assets/generated_images/Diverse_climate_hero_background_25588ea6.png";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <div className="relative min-h-[50vh] lg:min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Wash */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Beautiful diverse climate landscapes"
          className="w-full h-full object-cover"
        />
        {/* Dark gradient wash for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Find Your Perfect Climate Match
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Discover destinations tailored to your weather preferences and health needs. 
          Travel with confidence knowing the climate suits you perfectly.
        </p>
        <Button
          size="lg"
          onClick={onGetStarted}
          className="px-8 py-6 text-lg"
          data-testid="button-get-started"
        >
          Get Started
          <ArrowDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
