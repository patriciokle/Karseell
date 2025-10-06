import beforeAfterDramatic from "@/assets/before-after-dramatic.png";
import resultsCollage from "@/assets/karseell-results.jpg";

export const BeforeAfterSection = () => {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/50 relative">
      {/* Floating badge */}
      <div className="absolute top-8 left-8 bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold text-xs md:text-sm shadow-lg hidden md:block">
        ✨ Resultado em 1 aplicação
      </div>
      
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-primary">
          Antes & Depois: Transformação Real
        </h2>
        <p className="text-center text-muted-foreground mb-8 md:mb-10 text-lg">
          Cabelos visivelmente transformados desde a primeira aplicação
        </p>
        
        <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
          {/* Before After Dramatic */}
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={beforeAfterDramatic} 
              alt="Antes e Depois - Transformação capilar com Karseell"
              className="w-full h-auto"
            />
          </div>
          
          <div className="mt-8 md:mt-12 grid grid-cols-3 gap-3 md:gap-8">
            <div className="text-center p-4 md:p-6 bg-card rounded-xl border border-border">
              <div className="text-2xl md:text-4xl font-bold text-secondary mb-1 md:mb-2">500g</div>
              <p className="text-xs md:text-base text-muted-foreground">Profissional</p>
            </div>
            <div className="text-center p-4 md:p-6 bg-card rounded-xl border border-border">
              <div className="text-2xl md:text-4xl font-bold text-secondary mb-1 md:mb-2">100%</div>
              <p className="text-xs md:text-base text-muted-foreground">Original</p>
            </div>
            <div className="text-center p-4 md:p-6 bg-card rounded-xl border border-border">
              <div className="text-2xl md:text-4xl font-bold text-secondary mb-1 md:mb-2">20min</div>
              <p className="text-xs md:text-base text-muted-foreground">De Ação</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};