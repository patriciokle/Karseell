import { Clock, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export const UrgencyBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 12
  });

  useEffect(() => {
    const handleScroll = () => {
      // Banner some após 3 scrolls (aproximadamente 2000px)
      setIsVisible(window.scrollY < 2000);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              minutes = 59;
              seconds = 59;
            }
          }
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary via-accent to-primary text-white shadow-2xl transition-all duration-500 ease-out overflow-hidden ${
      isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
    }`}>
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" 
           style={{ 
             backgroundSize: '200% 100%',
             animation: 'shimmer 3s infinite'
           }} 
      />
      
      <div className="container mx-auto px-2 md:px-4 py-2 md:py-2.5 relative z-10">
        <div className="flex items-center justify-between md:justify-center gap-1 md:gap-4 text-xs md:text-sm">
          <div className="flex items-center gap-1 shrink-0">
            <Zap className="w-3 h-3 md:w-4 md:h-4 text-secondary" fill="currentColor" />
            <span className="font-bold whitespace-nowrap">🔒 PAGUE NA ENTREGA</span>
          </div>
          
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 md:px-3 py-1 rounded-lg shadow-lg border border-secondary/30 shrink-0">
            <Clock className="w-3 h-3 md:w-4 md:h-4 text-secondary" />
            <span className="font-mono font-bold text-secondary text-xs md:text-sm">
              {String(timeLeft.hours).padStart(2, "0")}:
              {String(timeLeft.minutes).padStart(2, "0")}:
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-2">
            <span className="font-semibold bg-white/10 px-2 py-1 rounded">⚡ Estoque limitado</span>
            <span className="font-bold text-secondary text-base md:text-lg">R$ 189,99</span>
          </div>
        </div>
      </div>
    </div>
  );
};
