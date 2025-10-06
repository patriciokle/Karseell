import { Star, ShieldCheck } from "lucide-react";
import testimonialsReal from "@/assets/testimonials-real.png";

export const TestimonialsSection = () => {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-primary">
          +50 Mil Clientes Satisfeitas ⭐⭐⭐⭐⭐
        </h2>
        <p className="text-center text-muted-foreground mb-8 md:mb-10 text-lg">
          Depoimentos reais de quem transformou os cabelos
        </p>

        <div className="max-w-5xl mx-auto">
          <img 
            src={testimonialsReal} 
            alt="Depoimentos Reais de Clientes Karseell"
            className="w-full rounded-2xl shadow-2xl hover-lift"
          />
        </div>

        <div className="mt-8 md:mt-10 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
          <div className="flex items-center gap-2 bg-card px-4 md:px-6 py-2 md:py-3 rounded-full shadow-lg border border-border">
            <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-secondary" />
            <span className="font-semibold text-foreground text-sm md:text-base">Depoimentos Verificados</span>
          </div>
          
          <div className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 md:px-6 py-2 md:py-3 rounded-full shadow-lg font-bold animate-pulse text-sm md:text-base">
            <Star className="w-4 h-4 md:w-5 md:h-5 fill-current" />
            <span>4.9/5.0 - Avaliação Média</span>
          </div>
        </div>
      </div>
    </section>
  );
};