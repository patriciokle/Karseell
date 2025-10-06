import { Calculator, TrendingDown } from "lucide-react";

export const EconomyCalculator = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <Calculator className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Quanto Você Economiza?
            </h2>
            <p className="text-lg text-muted-foreground">
              Compare o investimento com o salão de beleza
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Salão */}
            <div className="bg-destructive/10 rounded-2xl p-8 border-2 border-destructive/30">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-destructive mb-2">No Salão</h3>
                <p className="text-muted-foreground">Máscara Karseell Collagen Original</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-lg">
                  <span>Aplicação profissional</span>
                  <span className="font-bold">R$ 300-500</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Produtos de manutenção</span>
                  <span className="font-bold">R$ 100-150</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Retoque (3 meses)</span>
                  <span className="font-bold">R$ 200-300</span>
                </div>
                <div className="border-t-2 border-destructive/30 pt-4 mt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total em 6 meses:</span>
                    <span className="text-destructive">R$ 900-1.200</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progressiva Vegetal */}
            <div className="bg-primary/10 rounded-2xl p-8 border-2 border-primary/30 relative overflow-hidden">
              <div className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground px-6 py-2 rounded-full font-bold rotate-12 shadow-lg">
                MELHOR ESCOLHA
              </div>
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-primary mb-2">Máscara Karseell Collagen Original</h3>
                <p className="text-muted-foreground">Na sua casa</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-lg">
                  <span>Kit completo</span>
                  <span className="font-bold">R$ 170,00</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Aplicação em casa</span>
                  <span className="font-bold text-primary">R$ 0,00</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Durabilidade</span>
                  <span className="font-bold">4-6 meses</span>
                </div>
                <div className="border-t-2 border-primary/30 pt-4 mt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total em 6 meses:</span>
                    <span className="text-primary">R$ 170,00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center animate-fade-in">
            <div className="inline-flex items-center gap-3 bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-2xl font-bold shadow-lg">
              <TrendingDown className="w-8 h-8" />
              Economize até R$ 1.030 em 6 meses!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
