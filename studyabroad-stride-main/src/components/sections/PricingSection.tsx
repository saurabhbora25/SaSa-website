import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Globe, FileText, Plane, Package } from "lucide-react";
import BookingModal from "@/components/modals/BookingModal";

interface PricingTier {
  id: string;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  features: string[];
  icon: React.ReactNode;
  highlighted?: boolean;
  fullWidth?: boolean;
  footnote?: string;
}

const pricingTiers: PricingTier[] = [
  {
    id: "english-speaking",
    title: "Complete Assistance for English-Speaking Countries",
    description: "USA, UK, Ireland, Australia, Canada",
    price: "FREE",
    features: [
      "University selection and applications",
      "Visa guidance and support",
      "Document preparation assistance",
      "Interview preparation",
      "Pre-departure orientation",
      "Ongoing support until landing"
    ],
    icon: <Globe className="h-6 w-6" />,
    highlighted: true,
    fullWidth: true,
    footnote: "We earn from university commissions, ensuring quality assistance at no cost to students"
  },
  {
    id: "document-prep",
    title: "Document Accumulation & Test Prep",
    description: "IELTS/TOEFL assistance, APS for Germany, document compilation",
    price: "₹10,000",
    originalPrice: "₹12,000",
    features: [
      "IELTS/TOEFL preparation guidance",
      "APS certificate assistance (Germany)",
      "Document compilation and verification",
      "Translation services coordination",
      "Apostille guidance",
      "Timeline planning"
    ],
    icon: <FileText className="h-6 w-6" />
  },
  {
    id: "university-selection",
    title: "University Selection & Applications",
    description: "Course selection, university shortlisting, SOP drafting, uni-assist support",
    price: "₹10,000",
    originalPrice: "₹12,000",
    features: [
      "Personalized course selection",
      "University shortlisting (5-8 universities)",
      "Statement of Purpose drafting",
      "Uni-assist portal support",
      "Application form completion",
      "Scholarship guidance"
    ],
    icon: <Star className="h-6 w-6" />
  },
  {
    id: "visa-immigration",
    title: "Visa & Immigration Support",
    description: "Post-acceptance to landing assistance, visa guidance, immigration help",
    price: "₹10,000",
    originalPrice: "₹12,000",
    features: [
      "Visa application guidance",
      "Embassy appointment booking",
      "Interview preparation",
      "Financial documentation help",
      "Pre-departure checklist",
      "Airport and initial settlement guidance"
    ],
    icon: <Plane className="h-6 w-6" />
  },
  {
    id: "complete-package",
    title: "Complete A-Z Package",
    description: "All three services combined for worry-free journey",
    price: "₹25,000",
    originalPrice: "₹30,000",
    features: [
      "Everything from Document Prep package",
      "Everything from University Selection package",
      "Everything from Visa Support package",
      "Priority support and consultation",
      "24/7 WhatsApp support",
      "Guaranteed hand-holding till landing"
    ],
    icon: <Package className="h-6 w-6" />,
    highlighted: true
  }
];

const PricingSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const handleBookNow = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setIsModalOpen(true);
  };

  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Transparent Pricing, No Hidden Costs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the service that fits your needs. We believe in honest pricing and quality support.
          </p>
        </div>

        {/* Featured Service - Full Width */}
        <div className="mb-12">
          {pricingTiers
            .filter(tier => tier.fullWidth)
            .map((tier) => (
              <Card 
                key={tier.id}
                className={`card-gradient border-2 ${tier.highlighted ? 'border-primary shadow-xl' : 'border-border'} transition-all duration-300 hover:shadow-xl`}
              >
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                      {tier.icon}
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground">{tier.title}</CardTitle>
                  <p className="text-muted-foreground">{tier.description}</p>
                  <div className="flex items-center justify-center space-x-2 mt-4">
                    <span className="text-4xl font-bold text-primary">{tier.price}</span>
                  </div>
                  {tier.footnote && (
                    <p className="text-sm text-muted-foreground mt-2 italic">
                      {tier.footnote}
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    {tier.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-success" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={() => handleBookNow(tier.title)}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>

        {/* Grid Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {pricingTiers
            .filter(tier => !tier.fullWidth)
            .map((tier) => (
              <Card 
                key={tier.id}
                className={`card-gradient border ${tier.highlighted ? 'border-primary shadow-lg' : 'border-border'} transition-all duration-300 hover:shadow-xl hover:scale-105`}
              >
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-3">
                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                      {tier.icon}
                    </div>
                  </div>
                  {tier.highlighted && (
                    <Badge className="mb-2 bg-primary text-primary-foreground">
                      Popular Choice
                    </Badge>
                  )}
                  <CardTitle className="text-lg font-semibold text-foreground leading-tight">
                    {tier.title}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">{tier.description}</p>
                  <div className="flex items-center justify-center space-x-2 mt-3">
                    {tier.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {tier.originalPrice}
                      </span>
                    )}
                    <span className="text-2xl font-bold text-primary">{tier.price}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-6">
                    {tier.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Check className="h-3 w-3 text-success mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full" 
                    variant={tier.highlighted ? "default" : "outline"}
                    onClick={() => handleBookNow(tier.title)}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            All services include comprehensive support and guidance. 
            <br />
            Need a custom package? Contact us for personalized pricing.
          </p>
        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedService={selectedService}
      />
    </section>
  );
};

export default PricingSection;