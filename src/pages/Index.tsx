import { useState } from "react";
import { Hero } from "@/components/Hero";
import { ImageUpload } from "@/components/ImageUpload";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import { HowItWorks } from "@/components/HowItWorks";
import { EducationalContent } from "@/components/EducationalContent";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface ClassificationResult {
  category: 'recyclable' | 'compostable' | 'non-recyclable';
  confidence: number;
  tips: string;
  reasoning: string;
}

const Index = () => {
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleImageSelect = async (imageData: string) => {
    setIsLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('classify-waste', {
        body: { imageData }
      });

      if (error) throw error;

      if (data.error) {
        throw new Error(data.error);
      }

      setResult(data as ClassificationResult);
      
      toast({
        title: "Classification complete!",
        description: `Item classified as ${data.category}`,
      });

      // Scroll to results
      setTimeout(() => {
        document.querySelector('#results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (error) {
      console.error('Classification error:', error);
      toast({
        title: "Classification failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      <ImageUpload 
        onImageSelect={handleImageSelect}
        isLoading={isLoading}
      />

      {isLoading && (
        <div className="flex justify-center items-center py-12">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
            <p className="text-muted-foreground">Analyzing image with AI...</p>
          </div>
        </div>
      )}

      {result && !isLoading && (
        <div id="results">
          <ResultsDisplay {...result} />
        </div>
      )}

      <HowItWorks />
      <EducationalContent />

      <footer className="bg-muted/30 border-t py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 EcoSort AI - Promoting Sustainability Through Technology</p>
          <p className="mt-2">Making the world greener, one classification at a time 🌍</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
