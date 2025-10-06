import { Sparkles, Shield, Zap, Heart } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Alisamento Saudável",
    description: "Livre de formol, mantém a integridade dos fios, evitando ressecamento e quebra.",
  },
  {
    icon: Sparkles,
    title: "Brilho e Maciez Incomparáveis",
    description: "Hidratação profunda que deixa os cabelos sedosos e com aspecto natural.",
  },
  {
    icon: Zap,
    title: "Redução Máxima do Frizz",
    description: "Fios alinhados por muito mais tempo, sem necessidade de retoques constantes.",
  },
  {
    icon: Heart,
    title: "Compatível com Todas as Químicas",
    description: "Pode ser usada em qualquer tipo de cabelo, sem riscos de incompatibilidade.",
  },
];

export const BenefitsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Benefícios que fazem a 
            <span className="text-secondary"> diferença</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Uma fórmula avançada que combina ativos naturais para resultados profissionais
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="mb-6 inline-flex p-4 rounded-xl bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                <benefit.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};