import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPulse, setIsPulse] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Só aparecer quando estiver quase no final da página
      const scrollPosition = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;
      setIsVisible(scrollPosition > pageHeight - 1000);
    };
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = () => {
    window.open("https://linktr.ee/paraduvidas", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-20 right-4 md:bottom-24 md:right-6 z-40 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-3 md:p-4 shadow-lg transition-all duration-300 group ${
        isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
      } ${isPulse ? "animate-pulse" : ""}`}
      aria-label="Dúvidas via WhatsApp"
      title="Dúvidas?"
    >
      <MessageCircle className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-12 transition-transform" />
      <span className="absolute -top-1 -left-32 md:-left-36 bg-[#25D366] text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
        Ainda tem dúvidas?
      </span>
    </button>
  );
};