import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona o pagamento na entrega?",
    answer: "Você paga apenas quando receber o produto em suas mãos. Aceitamos dinheiro, PIX ou cartão no momento da entrega. É totalmente seguro e sem riscos!"
  },
  {
    question: "Quanto tempo demora a entrega?",
    answer: "A entrega é programada com no mínimo 24 horas. Você escolhe o melhor horário para receber e só paga quando o produto chegar. Simples e seguro!"
  },
  {
    question: "O produto é original?",
    answer: "Sim! Garantimos 100% de originalidade. É a Máscara Karseell autêntica de 500g."
  },
  {
    question: "O produto funciona em todos os tipos de cabelo?",
    answer: "Sim! A máscara Karseell foi desenvolvida para todos os tipos de cabelo, especialmente cabelos secos, danificados ou com química. E lembre-se: você paga só na entrega!"
  }
];

export const FAQSection = () => {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-block bg-secondary text-secondary-foreground px-6 py-2 rounded-full text-sm md:text-base font-bold mb-4 animate-pulse">
              💰 Sem risco - Pague na entrega
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Perguntas
              <span className="text-secondary"> Frequentes</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Tire suas dúvidas sobre o produto e entrega
            </p>
          </div>
        
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base md:text-lg font-semibold hover:text-secondary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};