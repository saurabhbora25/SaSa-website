import Header from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishDate: string;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Complete Guide to Studying in Germany",
    excerpt: "Everything you need to know about studying in Germany, from application requirements to living costs and job opportunities after graduation.",
    category: "Country Guides",
    readTime: "8 min read",
    publishDate: "2024-01-15",
    featured: true
  },
  {
    id: "2",
    title: "IELTS vs TOEFL: Which Should You Choose?",
    excerpt: "A comprehensive comparison of IELTS and TOEFL exams, including format differences, scoring systems, and which test is better for your target country.",
    category: "Test Preparation",
    readTime: "6 min read",
    publishDate: "2024-01-12"
  },
  {
    id: "3",
    title: "Student Visa Requirements: EU Countries",
    excerpt: "Detailed breakdown of student visa requirements for major EU destinations including document checklists and application timelines.",
    category: "Visa Information",
    readTime: "10 min read",
    publishDate: "2024-01-10"
  },
  {
    id: "4",
    title: "Cost of Living: European Study Destinations",
    excerpt: "Compare living costs across popular European study destinations to help you budget effectively for your international education.",
    category: "Financial Planning",
    readTime: "7 min read",
    publishDate: "2024-01-08"
  },
  {
    id: "5",
    title: "Top 10 Scholarships for International Students",
    excerpt: "Discover the best scholarship opportunities available for international students, including eligibility criteria and application tips.",
    category: "Scholarships",
    readTime: "9 min read",
    publishDate: "2024-01-05"
  },
  {
    id: "6",
    title: "Statement of Purpose: Writing Guide",
    excerpt: "Learn how to write a compelling Statement of Purpose that stands out to admissions committees with examples and expert tips.",
    category: "Application Tips",
    readTime: "12 min read",
    publishDate: "2024-01-03"
  }
];

const categories = [
  "All Posts",
  "Country Guides",
  "Test Preparation", 
  "Visa Information",
  "Financial Planning",
  "Scholarships",
  "Application Tips"
];

const Blog = () => {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-8">
        {/* Hero Section */}
        <section className="hero-bg py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Study Abroad Blog
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Expert advice, guides, and tips to help you navigate your journey to international education success.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Badge 
                  key={category}
                  variant={category === "All Posts" ? "default" : "secondary"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <Badge className="mb-4">Featured Article</Badge>
                <Card className="card-gradient overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="md:flex">
                    <div className="md:w-1/3 bg-gradient-to-br from-primary/10 to-accent/10 p-8 flex items-center justify-center">
                      <div className="text-6xl">🇩🇪</div>
                    </div>
                    <div className="md:w-2/3 p-8">
                      <CardHeader className="p-0 mb-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline">{featuredPost.category}</Badge>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4 mr-1" />
                            {formatDate(featuredPost.publishDate)}
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 mr-1" />
                            {featuredPost.readTime}
                          </div>
                        </div>
                        <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">
                          {featuredPost.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {featuredPost.excerpt}
                        </p>
                        <Button className="group">
                          Read Full Article
                          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>
        )}

        {/* Regular Posts Grid */}
        <section className="py-12 section-bg">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Latest Articles
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post) => (
                  <Card 
                    key={post.id}
                    className="card-gradient hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          {post.category}
                        </Badge>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      <CardTitle className="text-lg font-semibold text-foreground leading-tight">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />
                          {formatDate(post.publishDate)}
                        </div>
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">
                          Read More
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Stay Updated
              </h2>
              <p className="text-muted-foreground mb-8">
                Get the latest study abroad tips, country guides, and scholarship opportunities delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button>Subscribe</Button>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                No spam, unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Blog;