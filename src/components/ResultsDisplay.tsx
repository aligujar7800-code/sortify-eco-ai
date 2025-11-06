import { CheckCircle2, Leaf, XCircle, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ResultsDisplayProps {
  category: 'recyclable' | 'compostable' | 'non-recyclable';
  confidence: number;
  tips: string;
  reasoning: string;
}

type CategoryKey = 'recyclable' | 'compostable' | 'non-recyclable';

const categoryConfig: Record<CategoryKey | 'unknown', {
  icon: typeof CheckCircle2;
  color: string;
  bgColor: string;
  borderColor: string;
  label: string;
  emoji: string;
}> = {
  recyclable: {
    icon: CheckCircle2,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/20',
    label: 'Recyclable',
    emoji: '♻️',
  },
  compostable: {
    icon: Leaf,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    borderColor: 'border-accent/20',
    label: 'Compostable',
    emoji: '🌱',
  },
  'non-recyclable': {
    icon: XCircle,
    color: 'text-destructive',
    bgColor: 'bg-destructive/10',
    borderColor: 'border-destructive/20',
    label: 'Non-Recyclable',
    emoji: '🗑️',
  },
  unknown: {
    icon: HelpCircle,
    color: 'text-muted-foreground',
    bgColor: 'bg-muted/10',
    borderColor: 'border-muted/20',
    label: 'Unknown',
    emoji: '❓',
  },
};

export const ResultsDisplay = ({ category, confidence, tips, reasoning }: ResultsDisplayProps) => {
  // Normalize category and provide fallback
  const normalizedCategory = category?.toLowerCase().trim() as CategoryKey;
  const config = categoryConfig[normalizedCategory] || categoryConfig.unknown;
  const Icon = config.icon;
  const confidencePercent = Math.round(confidence * 100);

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <Card className={`p-8 border-2 ${config.borderColor} ${config.bgColor}`}>
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className={`p-4 rounded-full ${config.bgColor}`}>
                <Icon className={`w-16 h-16 ${config.color}`} />
              </div>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">Classification Result</p>
              <h3 className={`text-4xl font-bold ${config.color} flex items-center justify-center gap-3`}>
                <span>{config.emoji}</span>
                {config.label}
              </h3>
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <span>Confidence:</span>
                <span className="font-semibold text-foreground">{confidencePercent}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 mt-2 overflow-hidden">
                <div 
                  className={`h-full ${config.color.replace('text-', 'bg-')} transition-all duration-500`}
                  style={{ width: `${confidencePercent}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <span>💡</span>
              Disposal Tips
            </h4>
            <p className="text-muted-foreground leading-relaxed">{tips}</p>
          </div>

          <div className="pt-4 border-t">
            <h4 className="font-semibold text-sm mb-2 text-muted-foreground">
              Why this classification?
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{reasoning}</p>
          </div>
        </Card>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            AI classifications are estimates. Check local recycling guidelines for accuracy.
          </p>
        </div>
      </div>
    </section>
  );
};
