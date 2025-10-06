import { useState } from "react";
import { Button } from "./ui/button";
import { CheckCircle } from "lucide-react";

export const LeadQualificationQuiz = () => {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    { id: 1, text: "Você busca alisar seus cabelos de forma saudável?" },
    { id: 2, text: "Prefere fazer o tratamento em casa ao invés do salão?" },
    { id: 3, text: "Quer economizar comparado aos salões de beleza?" },
    { id: 4, text: "Seu cabelo é ondulado, cacheado ou com frizz?" },
  ];

  const handleAnswer = (questionId: number, answer: boolean) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const calculateResult = () => {
    const yesCount = Object.values(answers).filter(Boolean).length;
    return yesCount;
  };

  const handleSubmit = () => {
    setShowResult(true);
    const yesCount = calculateResult();
    
    if (yesCount >= 3) {
      setTimeout(() => {
        document.getElementById("beneficios")?.scrollIntoView({ behavior: "smooth" });
      }, 2000);
    }
  };

  const isComplete = Object.keys(answers).length === questions.length;

  if (showResult) {
    const yesCount = calculateResult();
    const isIdeal = yesCount >= 3;

    return (
      <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className={`p-8 rounded-2xl ${isIdeal ? 'bg-primary/10 border-2 border-primary' : 'bg-muted/50 border-2 border-muted'}`}>
              {isIdeal ? (
                <>
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-3xl font-bold mb-4 text-primary">
                    Perfeito! Este Produto é Ideal Para Você! 🎉
                  </h3>
                  <p className="text-lg mb-6">
                    Com base nas suas respostas, a Máscara Karseell Collagen Original vai transformar seus cabelos e proporcionar exatamente o que você procura!
                  </p>
                  <Button 
                    onClick={() => window.open("https://wa.me/5511934712438?text=Olá! Fiz o quiz e quero comprar a Máscara Karseell Collagen Original com desconto!", "_blank")}
                    variant="cta"
                    size="xl"
                    className="animate-pulse"
                  >
                    Quero Comprar Agora!
                  </Button>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-4">
                    Talvez Este Não Seja o Produto Ideal Para Você
                  </h3>
                  <p className="text-lg mb-6">
                    Mas ainda assim, confira todos os benefícios! Muitas clientes se surpreendem com os resultados.
                  </p>
                  <Button 
                    onClick={() => document.getElementById("beneficios")?.scrollIntoView({ behavior: "smooth" })}
                    variant="secondary"
                    size="lg"
                  >
                    Ver Benefícios do Produto
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Seu Cabelo é Ideal Para Máscara Karseell Collagen Original?
            </h2>
            <p className="text-lg text-muted-foreground">
              Responda 4 perguntas rápidas e descubra
            </p>
          </div>

          <div className="space-y-6">
            {questions.map((question) => (
              <div 
                key={question.id}
                className="bg-card p-6 rounded-xl shadow-md border border-border"
              >
                <p className="text-lg font-semibold mb-4">{question.text}</p>
                <div className="flex gap-4">
                  <Button
                    variant={answers[question.id] === true ? "default" : "outline"}
                    onClick={() => handleAnswer(question.id, true)}
                    className="flex-1"
                    size="lg"
                  >
                    Sim
                  </Button>
                  <Button
                    variant={answers[question.id] === false ? "default" : "outline"}
                    onClick={() => handleAnswer(question.id, false)}
                    className="flex-1"
                    size="lg"
                  >
                    Não
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {isComplete && (
            <div className="text-center mt-8 animate-fade-in">
              <Button 
                onClick={handleSubmit}
                variant="cta"
                size="xl"
                className="w-full md:w-auto"
              >
                Ver Meu Resultado
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
