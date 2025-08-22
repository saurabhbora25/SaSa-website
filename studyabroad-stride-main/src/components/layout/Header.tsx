import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { name: "Home", href: "/", type: "link" },
    { name: "Pricing", href: "#pricing", type: "scroll" },
    { name: "Blog", href: "/blog", type: "link" },
    { name: "About Us", href: "/about", type: "link" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">SA</span>
          </div>
          <span className="font-bold text-lg text-foreground">Study & Settle Abroad</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.type === "link" ? (
                <Link
                  to={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  onClick={() => scrollToSection(item.href.replace("#", ""))}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {item.name}
                </button>
              )}
            </div>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex">
          <Button 
            variant="default" 
            size="sm"
            onClick={() => scrollToSection("pricing")}
            className="transition-smooth"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b border-border md:hidden">
            <nav className="container mx-auto px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.type === "link" ? (
                    <Link
                      to={item.href}
                      className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href.replace("#", ""))}
                      className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth text-left"
                    >
                      {item.name}
                    </button>
                  )}
                </div>
              ))}
              <Button 
                variant="default" 
                size="sm" 
                className="w-full mt-4"
                onClick={() => scrollToSection("pricing")}
              >
                Get Started
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;