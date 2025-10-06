import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export const Header = () => {
  const handleBuyNow = () => {
    window.open("https://entrega.logzz.com.br/pay/memwxg4km/karseell-1-und-ticket-alto", "_blank");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border">
      <div className="container mx-auto px-3 md:px-4 py-2.5 md:py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <h1 className="text-lg md:text-2xl font-bold text-primary">KARSEELL</h1>
        </div>
        
        <Button 
          onClick={handleBuyNow}
          size="lg" 
          className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold shadow-lg text-xs md:text-base px-3 md:px-4 h-9 md:h-11 shrink-0"
        >
          <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 mr-1 md:mr-2" />
          <span className="hidden sm:inline">COMPRAR</span>
          <span className="sm:hidden">COMPRAR</span>
        </Button>
      </div>
    </header>
  );
};