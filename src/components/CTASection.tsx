import { Button } from "@/components/ui/button";
import { Check, Shield, ShoppingCart } from "lucide-react";
import productLifestyle from "@/assets/product-lifestyle.jpg";

export const CTASection = () => {
  const handleBuyNow = () => {
    window.open("https://entrega.logzz.com.br/pay/memwxg4km/karseell-1-und-ticket-alto", "_blank");
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-primary/10 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-card rounded-2xl md:rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-primary/20">
           
              <div  onClick={handleBuyNow} className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-full text-lg md:text-xl font-bold mb-6 animate-pulse shadow-lg">
                🔒 VOCÊ SÓ PAGA NA ENTREGA
              </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
              Transforme Seu Cabelo
              <span className="block text-secondary mt-2">Sem Risco Algum</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto">
              Receba em casa e pague apenas quando o produto estiver em suas mãos
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
              <div className="flex items-center gap-3 bg-primary/5 p-4 rounded-xl">
                <Check className="w-5 h-5 md:w-6 md:h-6 text-secondary flex-shrink-0" />
                <span className="text-sm md:text-base font-semibold">Produto Original Karseell</span>
              </div>
              <div className="flex items-center gap-3 bg-primary/5 p-4 rounded-xl">
                <Check className="w-5 h-5 md:w-6 md:h-6 text-secondary flex-shrink-0" />
                <span className="text-sm md:text-base font-semibold">Entrega Programada</span>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                onClick={handleBuyNow}
                size="xl"
                className="w-full md:w-auto text-xl md:text-2xl font-bold shadow-2xl bg-secondary hover:bg-secondary/90 text-secondary-foreground mb-6 h-16 md:h-20 px-12 md:px-16 animate-pulse hover:animate-none"
              >
                <ShoppingCart className="w-6 h-6 md:w-7 md:h-7 mr-3" />
                COMPRAR COM SEGURANÇA
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-secondary" />
                <span>Compra 100% Segura e Protegida</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};