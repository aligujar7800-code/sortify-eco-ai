import heroImage from "@/assets/hero-eco.jpg";
import { Leaf } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container mx-auto px-4 py-20 sm:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Leaf className="w-4 h-4" />
              AI-Powered Sustainability
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Sort Your Waste{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Smarter
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
              Upload a photo and let our AI instantly classify it as recyclable, compostable, 
              or non-recyclable. Make sustainable choices effortlessly.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
              <a 
                href="#upload" 
                className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Start Sorting
              </a>
              <a 
                href="#how-it-works" 
                className="px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-all"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="relative animate-slide-in-right">
            <div className="absolute inset-0 bg-gradient-eco opacity-20 blur-3xl rounded-full" />
            <img 
              src={heroImage} 
              alt="Eco-friendly recycling and sustainability concept" 
              className="relative rounded-2xl shadow-card w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
