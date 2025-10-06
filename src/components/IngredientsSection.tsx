import { Sparkles } from "lucide-react";
import ingredientsImg from "@/assets/ingredients-science.png";

export const IngredientsSection = () => {
  return (
    <section className="py-12 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-6 h-6 text-accent" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Fórmula Científica Avançada
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Ingredientes premium de alta performance
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <img 
            src={ingredientsImg} 
            alt="Ingredientes Científicos da Karseell"
            className="w-full rounded-2xl shadow-2xl hover-lift"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-4xl mx-auto">
          {[
            { name: "Colágeno", benefit: "Reconstrução" },
            { name: "Óleo de Argan", benefit: "Nutrição" },
            { name: "Maca Peruana", benefit: "Fortalece" },
            { name: "Ceramida", benefit: "Sela cutículas" },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-card p-4 rounded-lg text-center border border-border hover:border-accent transition-colors"
            >
              <p className="font-bold text-primary text-sm">{item.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
