import { Recycle, Sprout, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const categories = [
  {
    icon: Recycle,
    title: "Recyclable",
    color: "text-primary",
    bgColor: "bg-primary/10",
    items: [
      "Paper and cardboard",
      "Glass bottles and jars",
      "Aluminum and steel cans",
      "Plastic bottles (PET, HDPE)",
      "Clean packaging materials",
    ],
  },
  {
    icon: Sprout,
    title: "Compostable",
    color: "text-accent",
    bgColor: "bg-accent/10",
    items: [
      "Fruit and vegetable scraps",
      "Coffee grounds and filters",
      "Eggshells and tea bags",
      "Yard waste and leaves",
      "Plant-based materials",
    ],
  },
  {
    icon: Trash2,
    title: "Non-Recyclable",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    items: [
      "Styrofoam and foam packaging",
      "Dirty or contaminated items",
      "Mixed material products",
      "Plastic bags and film",
      "Broken ceramics and mirrors",
    ],
  },
];

export const EducationalContent = () => {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Learn About Waste Categories</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Understanding waste categories helps you make better environmental choices
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <Card key={index} className="p-6 space-y-4 hover:shadow-card transition-all">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg ${category.bgColor}`}>
                  <Icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li 
                    key={itemIndex} 
                    className="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className={category.color}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
          <strong>Note:</strong> Recycling rules vary by location. Always check with your local 
          waste management facility for specific guidelines in your area.
        </p>
      </div>
    </section>
  );
};
