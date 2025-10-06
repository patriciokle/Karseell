import { Shield, Lock, Truck } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-secondary">
              Máscara Capilar Karseell Original
            </h3>
            <p className="text-primary-foreground/80 text-lg">
              Transforme seus cabelos com a fórmula premium de colágeno, argan e maca peruana
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col items-center gap-3 bg-primary-foreground/10 p-6 rounded-xl">
              <Lock className="w-8 h-8 text-secondary" />
              <h4 className="font-bold text-lg">Pague na Entrega</h4>
              <p className="text-sm text-primary-foreground/70 text-center">
                Segurança total na sua compra
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-primary-foreground/10 p-6 rounded-xl">
              <Truck className="w-8 h-8 text-secondary" />
              <h4 className="font-bold text-lg">Entrega Rápida</h4>
              <p className="text-sm text-primary-foreground/70 text-center">
                Receba em casa com segurança
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-primary-foreground/10 p-6 rounded-xl">
              <Shield className="w-8 h-8 text-secondary" />
              <h4 className="font-bold text-lg">100% Original</h4>
              <p className="text-sm text-primary-foreground/70 text-center">
                Produto autêntico garantido
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60">
          <p>© 2025 Karseell Brasil. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};