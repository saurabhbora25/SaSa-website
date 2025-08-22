import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, MapPin, Euro, GraduationCap } from "lucide-react";

interface Country {
  name: string;
  flag: string;
  costPerYear: string;
  description: string;
  details: {
    overview: string;
    costBreakdown: string;
    universities: string[];
    advantages: string[];
  };
}

const countries: Country[] = [
  {
    name: "Germany",
    flag: "🇩🇪",
    costPerYear: "EUR 300 + 11,000",
    description: "Low tuition fees, excellent education quality",
    details: {
      overview: "Germany offers world-class education with minimal tuition fees at public universities. Known for its strong engineering, business, and research programs.",
      costBreakdown: "Tuition: EUR 300/year, Living costs: EUR 11,000/year (including accommodation, food, transport, and personal expenses)",
      universities: ["Technical University of Munich", "Heidelberg University", "University of Stuttgart", "RWTH Aachen University"],
      advantages: ["No tuition fees at public universities", "Strong job market", "Post-study work opportunities", "Central European location"]
    }
  },
  {
    name: "Hungary",
    flag: "🇭🇺",
    costPerYear: "EUR 1,500 + 8,000",
    description: "Affordable education in the heart of Europe",
    details: {
      overview: "Hungary provides quality European education at very affordable rates, with many programs taught in English and strong medical programs.",
      costBreakdown: "Tuition: EUR 1,500/year, Living costs: EUR 8,000/year (very affordable living costs in Eastern Europe)",
      universities: ["University of Debrecen", "Semmelweis University", "Eötvös Loránd University", "University of Szeged"],
      advantages: ["Very affordable costs", "EU membership benefits", "Strong medical programs", "Beautiful historic cities"]
    }
  },
  {
    name: "Croatia",
    flag: "🇭🇷",
    costPerYear: "EUR 2,000 + 9,000",
    description: "Beautiful Mediterranean setting with quality education",
    details: {
      overview: "Croatia offers excellent education opportunities with stunning coastal locations and growing international recognition.",
      costBreakdown: "Tuition: EUR 2,000/year, Living costs: EUR 9,000/year (reasonable living costs with Mediterranean lifestyle)",
      universities: ["University of Zagreb", "University of Split", "University of Rijeka", "Josip Juraj Strossmayer University"],
      advantages: ["Beautiful coastal location", "Growing economy", "EU membership", "Safe and welcoming environment"]
    }
  },
  {
    name: "France",
    flag: "🇫🇷",
    costPerYear: "EUR 3,000 + 12,000",
    description: "World-renowned universities and cultural richness",
    details: {
      overview: "France is home to some of the world's most prestigious universities and grandes écoles, offering exceptional education in arts, sciences, and business.",
      costBreakdown: "Tuition: EUR 3,000/year, Living costs: EUR 12,000/year (varies by city, Paris is more expensive)",
      universities: ["Sorbonne University", "École Normale Supérieure", "Sciences Po", "HEC Paris"],
      advantages: ["World-class education", "Rich cultural heritage", "Strong alumni networks", "Central European location"]
    }
  },
  {
    name: "Denmark",
    flag: "🇩🇰",
    costPerYear: "EUR 0 + 15,000",
    description: "Free education with high quality of life",
    details: {
      overview: "Denmark offers free education to EU students with exceptionally high quality of life, innovative teaching methods, and strong social welfare system.",
      costBreakdown: "Tuition: EUR 0/year (free for EU students), Living costs: EUR 15,000/year (higher living costs but excellent quality of life)",
      universities: ["University of Copenhagen", "Technical University of Denmark", "Aarhus University", "Copenhagen Business School"],
      advantages: ["Free tuition for EU students", "Highest quality of life", "Strong social system", "English-taught programs"]
    }
  }
];

const CountriesSection = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCountryClick = (country: Country) => {
    // Trigger chatbot with country-specific information
    window.dispatchEvent(new CustomEvent('openChatbot', { 
      detail: { 
        country: country.name,
        message: `Tell me more about studying in ${country.name}`,
        countryData: country
      } 
    }));
  };

  return (
    <section id="countries" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Study Destination
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore top European destinations for international students. Click on any country to learn more about costs, universities, and opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {countries.map((country) => (
            <Card 
              key={country.name}
              className="card-gradient hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 border border-border"
              onClick={() => handleCountryClick(country)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{country.flag}</span>
                    <h3 className="text-xl font-semibold text-foreground">{country.name}</h3>
                  </div>
                  <MessageCircle className="h-5 w-5 text-primary" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Euro className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Cost per year: {country.costPerYear}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">{country.description}</p>
                  
                  <Badge variant="secondary" className="text-xs">
                    Click to learn more
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CountriesSection;