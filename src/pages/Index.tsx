import { Header } from "@/components/Header";
import { UrgencyBanner } from "@/components/UrgencyBanner";
import { HeroSection } from "@/components/HeroSection";
import { BenefitsCompact } from "@/components/BenefitsCompact";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { IngredientsSection } from "@/components/IngredientsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { HowToUseSection } from "@/components/HowToUseSection";
import { PricingSection } from "@/components/PricingSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { StickyBuyButton } from "@/components/StickyBuyButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FloatingCTA } from "@/components/FloatingCTA";
import { ProductVideosSection } from "@/components/ProductVideosSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <UrgencyBanner />
      <HeroSection />
      <ProductVideosSection /> {/* 👈 Novo componente de vídeos */}
      <BenefitsCompact />
      <BeforeAfterSection />
      <IngredientsSection />
      <TestimonialsSection />
      {/**devolucao */}
      <HowToUseSection />
      <PricingSection />
      <GuaranteeSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <StickyBuyButton />
      <WhatsAppButton />
      <FloatingCTA />
    </div>
  );
};

export default Index;