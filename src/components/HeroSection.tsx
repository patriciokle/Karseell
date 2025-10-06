import { Button } from "@/components/ui/button";
import { ShoppingCart, Truck, Shield, Lock, Sparkles, CreditCard } from "lucide-react";
import productHero from "@/assets/karseell-product.jpg";

export const HeroSection = () => {
  const handleBuyNow = () => {
    window.open("https://entrega.logzz.com.br/pay/memwxg4km/karseell-1-und-ticket-alto", "_blank");
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 md:pt-28">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 via-background to-background" />

      <div className="container mx-auto px-4 relative z-10 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
          {/* Content */}
          <div className="text-center md:text-left space-y-3 md:space-y-4 animate-fade-in-up">
            <div onClick={handleBuyNow} className="inline-block bg-secondary text-secondary-foreground px-6 py-3 rounded-full text-base md:text-lg font-bold mb-2 animate-pulse shadow-lg">
              💰 PAGUE SÓ NA ENTREGA
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3 md:mb-4 leading-snug break-words text-center md:text-left px-2">
              Máscara Capilar Karseell
              <span className="block text-secondary mt-1">Transforme Seu Cabelo</span>
            </h1>


            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="font-medium">Colágeno + Argan</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="font-medium">Hidratação Profunda</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="font-medium">Resultado Duradouro</span>
              </div>
            </div>

            <Button
              onClick={handleBuyNow}
              size="xl"
              className="w-full sm:w-auto max-w-full mx-auto text-sm sm:text-base md:text-xl font-bold shadow-2xl bg-secondary hover:bg-secondary/90 text-secondary-foreground mb-3 md:mb-4 h-auto py-4 px-6 sm:px-8 md:px-12 animate-pulse hover:animate-none leading-snug text-center break-words whitespace-normal"
            >
              <div className="flex flex-wrap items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                <span className="whitespace-normal">COMPRAR AGORA - PAGUE NA ENTREGA</span>
              </div>
            </Button>



            <div className="flex flex-col gap-1 text-xs md:text-sm text-foreground/80 mb-4">
              <div className="flex items-center gap-2">
                <CreditCard className="w-3 h-3 md:w-4 md:h-4 text-secondary" />
                <span className="font-bold">💰 PAGUE SÓ NA ENTREGA</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-3 h-3 md:w-4 md:h-4 text-secondary" />
                <span>Entrega programada (mínimo 24h)</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-3 h-3 md:w-4 md:h-4 text-secondary" />
                <span>Produto 100% Original</span>
              </div>
            </div>
          </div>

          {/* Product Image */}
          <div className="relative animate-scale-in animate-float-smooth">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-secondary/20">
              <img
                src={productHero}
                alt="Máscara Capilar Karseell Original 500g - Colágeno, Argan e Maca Peruana"
                className="w-full h-auto"
              />
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 via-transparent to-accent/20 opacity-50 animate-pulse" />
            </div>

            {/* Floating price badge */}
            <div className="absolute -bottom-4 md:-bottom-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-br from-secondary to-accent text-secondary-foreground px-6 md:px-10 py-3 md:py-5 rounded-2xl shadow-2xl animate-bounce-slow border-2 border-white/50">
              <div className="text-center">
                <div className="text-xs md:text-sm font-semibold line-through opacity-70">De R$ 279,99</div>
                <div className="text-3xl md:text-4xl font-bold">R$ 189,99</div>
                <div className="text-xs md:text-sm font-bold bg-primary text-primary-foreground px-3 py-1 rounded-full inline-block mt-1 animate-pulse">
                  32% OFF
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
