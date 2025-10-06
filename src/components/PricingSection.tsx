import { Button } from "@/components/ui/button";
import { ShoppingCart, CreditCard, Smartphone, FileText, Truck, Shield, MessageCircle } from "lucide-react";

export const PricingSection = () => {
  const handleBuyNow = () => {
    window.open("https://entrega.logzz.com.br/pay/memwxg4km/karseell-1-und-ticket-alto", "_blank");
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-12 animate-fade-in">

            <div onClick={handleBuyNow} className="inline-block bg-secondary text-secondary-foreground px-10 py-4 rounded-full text-xl md:text-2xl font-bold mb-6 animate-pulse shadow-2xl">
              💰 PAGUE SÓ NA ENTREGA
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4">
              Oferta Especial
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Produto original
            </p>
          </div>

          <div className="bg-card rounded-2xl md:rounded-3xl shadow-2xl p-6 md:p-12 border-2 border-primary/20 animate-scale-in">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center mb-6 md:mb-8">
              <div className="text-center md:text-left">
                <div className="flex items-baseline gap-3 justify-center md:justify-start mb-3 md:mb-4">
                  <span className="text-base md:text-lg text-muted-foreground line-through">R$ 279,99</span>
                  <span className="text-4xl md:text-5xl font-bold text-primary">R$ 189,99</span>
                </div>
                <div className="inline-block bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-bold mb-4 md:mb-6 text-sm md:text-base">
                  32% OFF - ECONOMIZE R$ 90
                </div>
              </div>

              <div className="space-y-3 md:space-y-4">
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-center md:text-left">Formas de Pagamento:</h3>

                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                  <Smartphone className="w-5 h-5 md:w-6 md:h-6 text-primary flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm md:text-base">PIX</div>
                    <div className="text-xs md:text-sm text-muted-foreground">R$ 189,99 à vista</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                  <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-primary flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm md:text-base">Cartão de Crédito</div>
                    <div className="text-xs md:text-sm text-muted-foreground">Parcelamento disponível</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                  <FileText className="w-5 h-5 md:w-6 md:h-6 text-primary flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm md:text-base">Pagamento na Entrega</div>
                    <div className="text-xs md:text-sm text-muted-foreground">Dinheiro ou cartão</div>
                  </div>
                </div>
              </div>
            </div>

            <Button 
            onClick={handleBuyNow}
            size="xl" 
            className="w-full text-lg md:text-xl font-bold shadow-2xl bg-secondary hover:bg-secondary/90 text-secondary-foreground mb-4 h-14 md:h-20 animate-pulse hover:animate-none px-4"
          >
            <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 mr-2 flex-shrink-0" />
            <span className="block md:hidden">COMPRAR AGORA</span>
            <span className="hidden md:block">GARANTIR AGORA - PAGUE NA ENTREGA</span>
          </Button>

            <div className="mt-4 md:mt-6 text-center text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-4 flex-wrap">
              <div className="flex items-center gap-1">
                <Truck className="w-4 h-4" />
                <span>Entrega programada (mín. 24h)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
