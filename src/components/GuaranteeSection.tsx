import { Shield, Package, RefreshCw, CreditCard } from "lucide-react";

const guarantees = [
  {
    icon: CreditCard,
    title: "Pague Apenas na Entrega",
    description: "Você só paga quando receber o produto em suas mãos. Zero riscos!"
  },
  {
    icon: Package,
    title: "Produto 100% Original",
    description: "Máscara Karseell autêntica com garantia de qualidade"
  },
  {
    icon: Shield,
    title: "Entrega Programada",
    description: "Receba no horário que escolher, mínimo 24h após o pedido"
  }
];

export const GuaranteeSection = () => {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-full text-lg md:text-xl font-bold mb-6 animate-pulse shadow-lg">
            🔒 SEM RISCO - PAGUE NA ENTREGA
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Suas
            <span className="text-secondary"> Garantias</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Compra 100% segura e sem preocupações
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
          {guarantees.map((guarantee, index) => (
            <div 
              key={index}
              className="text-center p-6 md:p-8 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-border"
            >
              <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-secondary to-accent mb-4">
                <guarantee.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3">{guarantee.title}</h3>
              <p className="text-sm md:text-base text-muted-foreground">{guarantee.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};