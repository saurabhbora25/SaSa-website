import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService: string;
}

const BookingModal = ({ isOpen, onClose, selectedService }: BookingModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    customCountry: "",
    education: "",
    service: selectedService,
    customService: "",
    comments: ""
  });
  const [showCustomCountry, setShowCustomCountry] = useState(false);
  const [showCustomService, setShowCustomService] = useState(false);

  const countries = [
    "Germany", "Hungary", "Croatia", "France", "Denmark",
    "USA", "UK", "Ireland", "Australia", "Canada", "Other"
  ];

  const educationLevels = [
    "Bachelor's Degree", "Master's Degree", "PhD"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the data to your backend
    console.log("Booking submitted:", formData);
    
    toast({
      title: "Booking Submitted!",
      description: "We'll contact you within 24 hours to discuss your requirements.",
    });
    
    // Reset form and close modal
    setFormData({
      name: "",
      email: "",
      phone: "",
      country: "",
      customCountry: "",
      education: "",
      service: selectedService,
      customService: "",
      comments: ""
    });
    onClose();
  };

  // Update service when prop changes
  useEffect(() => {
    setFormData(prev => ({ ...prev, service: selectedService }));
  }, [selectedService]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Book Your Consultation</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="country">Country of Choice</Label>
            <Select onValueChange={(value) => {
              handleInputChange("country", value);
              if (value === "others") {
                setShowCustomCountry(true);
              } else {
                setShowCustomCountry(false);
              }
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Select preferred country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="germany">Germany</SelectItem>
                <SelectItem value="hungary">Hungary</SelectItem>
                <SelectItem value="croatia">Croatia</SelectItem>
                <SelectItem value="france">France</SelectItem>
                <SelectItem value="denmark">Denmark</SelectItem>
                <SelectItem value="usa">USA</SelectItem>
                <SelectItem value="uk">UK</SelectItem>
                <SelectItem value="canada">Canada</SelectItem>
                <SelectItem value="australia">Australia</SelectItem>
                <SelectItem value="ireland">Ireland</SelectItem>
                <SelectItem value="others">Others</SelectItem>
              </SelectContent>
            </Select>
            
            {showCustomCountry && (
              <Input
                placeholder="Please specify country"
                value={formData.customCountry}
                onChange={(e) => setFormData(prev => ({ ...prev, customCountry: e.target.value }))}
                className="mt-2"
              />
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="education">Level of Education</Label>
            <Select onValueChange={(value) => handleInputChange("education", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select education level" />
              </SelectTrigger>
              <SelectContent>
                {educationLevels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service">Preferred Service</Label>
            <Select onValueChange={(value) => {
              handleInputChange("service", value);
              if (value === "custom") {
                setShowCustomService(true);
              } else {
                setShowCustomService(false);
              }
            }}>
              <SelectTrigger>
                <SelectValue placeholder={selectedService || "Select service"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Complete help for English-speaking nations (FREE)">
                  Complete help for English-speaking nations (FREE)
                </SelectItem>
                <SelectItem value="Document Accumulation & Test Prep (EUR countries)">
                  Document Accumulation & Test Prep (EUR countries)
                </SelectItem>
                <SelectItem value="University Selection & Applications (EUR countries)">
                  University Selection & Applications (EUR countries)
                </SelectItem>
                <SelectItem value="Visa & Immigration Support (EUR countries)">
                  Visa & Immigration Support (EUR countries)
                </SelectItem>
                <SelectItem value="Complete A-Z Package (EUR countries)">
                  Complete A-Z Package (EUR countries)
                </SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
            
            {showCustomService && (
              <Textarea
                placeholder="Please describe your custom service requirements"
                value={formData.customService}
                onChange={(e) => setFormData(prev => ({ ...prev, customService: e.target.value }))}
                className="mt-2"
                rows={3}
              />
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="comments">Additional Comments</Label>
            <Textarea
              id="comments"
              value={formData.comments}
              onChange={(e) => handleInputChange("comments", e.target.value)}
              placeholder="Any specific requirements or questions?"
              rows={3}
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Submit Booking
            </Button>
          </div>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-4">
          We respect your privacy. Your information will only be used to contact you about our services.
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;