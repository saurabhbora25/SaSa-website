import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToCountries = () => {
    const element = document.getElementById("countries");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-bg py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Want to study abroad?{" "}
            <span className="text-primary">We can help.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Thinking about building a life overseas? We don't sell promises, 
            we guide you to make it real.
          </p>
          
          <Button 
            size="lg" 
            onClick={scrollToCountries}
            className="text-lg px-8 py-6 transition-bounce hover:scale-105"
          >
            Explore Study Destinations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;