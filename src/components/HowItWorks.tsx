import { Upload, Brain, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Upload,
    title: "Upload Image",
    description: "Take a photo or upload an image of any item you want to classify",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Our advanced AI model analyzes the image using computer vision technology",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Sparkles,
    title: "Get Results",
    description: "Receive instant classification with disposal tips and educational insights",
    color: "text-secondary-foreground",
    bgColor: "bg-secondary",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="container mx-auto px-4 py-20 bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Three simple steps to make sustainable waste sorting effortless
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <Card 
              key={index} 
              className="p-6 text-center space-y-4 hover:shadow-card transition-all hover:scale-105"
            >
              <div className="flex justify-center">
                <div className={`p-4 rounded-full ${step.bgColor}`}>
                  <Icon className={`w-10 h-10 ${step.color}`} />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm font-bold text-muted-foreground">Step {index + 1}</span>
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};
