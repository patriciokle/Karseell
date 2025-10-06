import { useState, useEffect } from "react";
import { Lock, Truck, ShieldCheck } from "lucide-react";

const messages = [
  { icon: Lock, text: "💰 PAGUE SÓ NA ENTREGA", color: "text-secondary" },
  { icon: Truck, text: "🚚 ENTREGA RÁPIDA", color: "text-accent" },
  { icon: ShieldCheck, text: "✨ PRODUTO ORIGINAL", color: "text-primary" },
];

export const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const handleBuyNow = () => {
    window.open("https://entrega.logzz.com.br/pay/memwxg4km/karseell-1-und-ticket-alto", "_blank");
  };
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentMessage = messages[currentIndex];
  const Icon = currentMessage.icon;

  return (
    <div
      className={`fixed top-1/3 right-0 z-30 transition-all duration-500 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
    >
      <div className="bg-gradient-to-l from-primary via-accent to-secondary text-white px-4 py-3 rounded-l-xl shadow-2xl border-l-4 border-secondary animate-pulse">
        <div onClick={handleBuyNow} className="flex items-center gap-2 font-bold text-sm whitespace-nowrap">
          <Icon className={`w-5 h-5 ${currentMessage.color}`} />
          <span>{currentMessage.text}</span>
        </div>
      </div>
    </div>
  );
};
