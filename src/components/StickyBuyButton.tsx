import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";

export const StickyBuyButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBuyNow = () => {
    window.open("https://entrega.logzz.com.br/pay/memwxg4km/karseell-1-und-ticket-alto", "_blank");
  };

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-40 p-3 md:p-4 bg-gradient-to-r from-primary via-secondary to-primary shadow-2xl transition-all duration-300 ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="container mx-auto max-w-md">
        <Button 
          onClick={handleBuyNow}
          size="xl" 
          className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground text-base md:text-lg font-bold shadow-2xl animate-pulse hover:animate-none"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          💰 COMPRAR - PAGUE NA ENTREGA
        </Button>
      </div>
    </div>
  );
};
