import { Users, Star, Award, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50.000+",
    label: "Clientes Satisfeitas",
  },
  {
    icon: Star,
    value: "4.9/5.0",
    label: "Avaliação Média",
  },
  {
    icon: Award,
    value: "100%",
    label: "Sem Formol",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Recompram o Produto",
  },
];

export const SocialProofSection = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-primary via-primary/95 to-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center group"
            >
              <div className="inline-flex p-4 rounded-2xl bg-secondary/20 mb-4 group-hover:bg-secondary/30 transition-all duration-300 group-hover:scale-110">
                <stat.icon className="w-8 h-8 text-secondary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-primary-foreground/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};