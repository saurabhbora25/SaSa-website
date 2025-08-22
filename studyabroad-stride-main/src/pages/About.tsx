import Header from "@/components/layout/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const founders = [
  {
    name: "Zaid",
    role: "Co-Founder & CEO",
    bio: "Passionate about making international education accessible to everyone. With extensive experience in educational consulting and a deep understanding of visa processes.",
    avatar: "/placeholder.svg",
    initials: "ZA"
  },
  {
    name: "Saurabh",
    role: "Co-Founder & Operations Head",
    bio: "Expert in university partnerships and application processes. Dedicated to streamlining the complex journey of studying abroad through innovative solutions.",
    avatar: "/placeholder.svg",
    initials: "SH"
  },
  {
    name: "Vivian",
    role: "Co-Founder & Student Success Manager",
    bio: "Focused on student support and success. Ensures every student receives personalized guidance throughout their entire journey from application to settlement.",
    avatar: "/placeholder.svg",
    initials: "VN"
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-8">
        {/* Hero Section */}
        <section className="hero-bg py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
                Our Story
              </h1>
              <div className="prose prose-lg mx-auto text-muted-foreground">
                <p className="text-lg md:text-xl leading-relaxed">
                  We once dreamed of studying and living abroad. Coming from different backgrounds, 
                  we faced the same struggles — overpriced consultancies, little real support, and 
                  the burden of figuring everything out on our own. We know how overwhelming the 
                  process feels and exactly what kind of help students need.
                </p>
                <p className="text-lg md:text-xl leading-relaxed mt-6">
                  That's why we created SaSa: not to sell dreams, but to guide you step by step 
                  until they become real — so you're ready and confident to live them yourself.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground">
                To provide honest, affordable, and comprehensive guidance to students who dream 
                of studying abroad. We believe in transparency, quality support, and making 
                international education accessible to everyone.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="card-gradient text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary text-xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Honest Guidance</h3>
                  <p className="text-muted-foreground">
                    No false promises or unrealistic expectations. We provide clear, honest advice 
                    based on real experience and market realities.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="card-gradient text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary text-xl">💰</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Fair Pricing</h3>
                  <p className="text-muted-foreground">
                    Transparent pricing with no hidden costs. We believe quality guidance 
                    shouldn't break the bank.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="card-gradient text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary text-xl">🤝</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Personal Support</h3>
                  <p className="text-muted-foreground">
                    Every student gets personalized attention. We're with you every step 
                    of the way, from application to settlement.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Founders Section */}
        <section className="py-20 section-bg">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Meet Our Founders
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three friends who turned their shared struggles into a mission to help others 
                achieve their dreams of studying abroad.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {founders.map((founder) => (
                <Card key={founder.name} className="card-gradient text-center transition-all duration-300 hover:shadow-xl">
                  <CardContent className="pt-8 pb-6">
                    <Avatar className="w-24 h-24 mx-auto mb-4">
                      <AvatarImage src={founder.avatar} alt={founder.name} />
                      <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
                        {founder.initials}
                      </AvatarFallback>
                    </Avatar>
                    
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {founder.name}
                    </h3>
                    <p className="text-primary font-medium mb-4">
                      {founder.role}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {founder.bio}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                Why Choose Study & Settle Abroad?
              </h2>
              <div className="space-y-6 text-left">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Real Experience</h4>
                    <p className="text-muted-foreground">Founded by people who've been through the same journey you're starting.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">No Overselling</h4>
                    <p className="text-muted-foreground">We focus on realistic goals and honest expectations, not unrealistic promises.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Comprehensive Support</h4>
                    <p className="text-muted-foreground">From document preparation to settling in your new country, we're with you every step.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Transparent Pricing</h4>
                    <p className="text-muted-foreground">Clear, upfront pricing with no hidden fees or surprise charges.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;