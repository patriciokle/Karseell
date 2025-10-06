import { motion } from "framer-motion";
import { Droplet, Hand, Timer, Sparkles } from "lucide-react";
import video1 from "../assets/karsselv1.mp4";

const steps = [
  {
    icon: Droplet,
    number: "1",
    title: "Lave os Cabelos",
    description:
      "Lave o cabelo com shampoo e retire o excesso de água com uma toalha.",
  },
  {
    icon: Hand,
    number: "2",
    title: "Aplique a Máscara",
    description:
      "Aplique uma quantidade generosa da máscara no comprimento e pontas, massageando mecha por mecha para melhor absorção.",
  },
  {
    icon: Timer,
    number: "3",
    title: "Deixe Agir",
    description:
      "Deixe agir por 15 a 20 minutos. Utilize uma touca térmica para potencializar os resultados.",
  },
  {
    icon: Sparkles,
    number: "4",
    title: "Enxágue e Finalize",
    description:
      "Enxágue bem. Se desejar, finalize com condicionador e um protetor térmico antes de secar os fios.",
  },
];

export const HowToUseSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Como<span className="text-secondary"> Usar</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passo a passo simples para um tratamento profundo e cabelos mais
            saudáveis desde a primeira aplicação.
          </p>
        </div>

        {/* 1. Contêiner do vídeo ajustado para centralizar */}
        <div className="max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <video
              className="w-full aspect-video"
              controls
              src={video1}
              title="Aplicação da Máscara Karseell"
            >
              Seu navegador não suporta a tag de vídeo.
            </video>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground">
                      <step.icon className="w-10 h-10" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-lg">
                      {step.number}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-secondary to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-6 py-3 rounded-full">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">
              Nutrição e brilho intensos desde a primeira aplicação!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
