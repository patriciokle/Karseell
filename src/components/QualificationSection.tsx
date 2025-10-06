import { CheckCircle, XCircle } from "lucide-react";

export const QualificationSection = () => {
  const idealFor = [
    "Você quer cabelos lisos e brilhantes sem formol",
    "Busca praticidade para fazer em casa",
    "Quer economia comparado ao salão",
    "Tem cabelos ondulados, cacheados ou crespos",
    "Procura resultado duradouro (4-6 meses)",
    "Valoriza produtos naturais e veganos",
  ];

  const notIdealFor = [
    "Busca resultado instantâneo (leva 2-3h para aplicar)",
    "Não tem tempo para seguir o procedimento",
    "Quer apenas hidratação sem alisamento",
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Este Produto é Para Você?
            </h2>
            <p className="text-xl text-muted-foreground">
              Veja se a Máscara Karseell Collagen Original atende suas necessidades
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Ideal Para */}
            <div className="bg-primary/5 rounded-2xl p-8 border-2 border-primary/20">
              <h3 className="text-2xl font-bold mb-6 text-primary">
                ✅ Perfeito Para Você Se:
              </h3>
              <ul className="space-y-4">
                {idealFor.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Não Ideal Para */}
            <div className="bg-muted/50 rounded-2xl p-8 border-2 border-muted">
              <h3 className="text-2xl font-bold mb-6 text-muted-foreground">
                ⚠️ Não Recomendado Se:
              </h3>
              <ul className="space-y-4">
                {notIdealFor.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <XCircle className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-1" />
                    <span className="text-lg text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center p-6 bg-secondary/10 rounded-2xl border border-secondary/30">
            <p className="text-lg font-semibold">
              💡 <strong>Dica:</strong> Nosso produto é ideal para quem busca praticidade, economia e resultados profissionais em casa. 
              Se você se identificou com os pontos acima, este é o produto perfeito para você!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
