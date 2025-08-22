import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatBot from "@/components/layout/ChatBot";
import HeroSection from "@/components/sections/HeroSection";
import CountriesSection from "@/components/sections/CountriesSection";
import PricingSection from "@/components/sections/PricingSection";
import { useState } from "react";
import BookingModal from "@/components/modals/BookingModal";

const Index = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  // Listen for booking modal triggers
  useState(() => {
    const handleOpenBookingModal = (event: CustomEvent) => {
      const { service } = event.detail;
      setSelectedService(service);
      setIsBookingModalOpen(true);
    };

    window.addEventListener('openBookingModal', handleOpenBookingModal as EventListener);
    
    return () => {
      window.removeEventListener('openBookingModal', handleOpenBookingModal as EventListener);
    };
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CountriesSection />
        <PricingSection />
      </main>
      <Footer />
      <ChatBot />
      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        selectedService={selectedService}
      />
    </div>
  );
};

export default Index;
