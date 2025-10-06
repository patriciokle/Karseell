import { Sparkles, Heart, Zap, Shield, CreditCard } from "lucide-react";

export const BenefitsCompact = () => {
  const benefits = [
    { icon: Sparkles, title: "88% Mais Hidratados", description: "Comprovado em testes clínicos", stat: "88%" },
    { icon: Zap, title: "48h Antifrizz", description: "Controle total do frizz", stat: "48h" },
    { icon: Shield, title: "6x Mais Brilho", description: "Luminosidade extrema", stat: "6x" },
    { icon: Heart, title: "Proteção 230°C", description: "Máxima proteção térmica", stat: "230°C" },
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Decorative badge */}
      <div className="absolute top-8 right-8 bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-bold text-sm shadow-lg animate-pulse hidden md:block">
        💰 PAGUE NA ENTREGA
      </div>
      
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-primary">
          Resultados Comprovados
        </h2>
        <p className="text-center text-muted-foreground mb-10 text-lg">
          Transformação real, dados reais
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-card p-4 md:p-6 rounded-xl shadow-lg hover-lift text-center border-2 border-border hover:border-accent transition-all"
            >
              <div className="text-3xl md:text-4xl font-black text-accent mb-2">{benefit.stat}</div>
              <benefit.icon className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-3 text-primary" />
              <h3 className="font-bold text-sm md:text-base mb-1 text-foreground">{benefit.title}</h3>
              <p className="text-xs text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
