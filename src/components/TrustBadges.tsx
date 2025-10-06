import { Shield, Award, Truck, RefreshCw } from "lucide-react";

export const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: "Compra 100% Segura",
      description: "Seus dados protegidos"
    },
    {
      icon: Award,
      title: "Produto Certificado",
      description: "Sem formol - Testado"
    },
    {
      icon: Truck,
      title: "Frete Grátis",
      description: "Para todo Brasil"
    }
  ];

  return (
    <section className="py-12 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {badges.map((badge, index) => (
            <div 
              key={index}
              className="text-center p-4 bg-background rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="inline-flex p-3 rounded-full bg-primary/10 mb-3">
                <badge.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-sm mb-1">{badge.title}</h3>
              <p className="text-xs text-muted-foreground">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
