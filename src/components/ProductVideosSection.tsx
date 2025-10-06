import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import video2 from "../assets/karsselv2.mp4";

export const ProductVideosSection = () => {
  return (
    <section className="bg-muted/20 py-16 md:py-24">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          <span className="text-secondary">Máscara Karseell Collagen Original</span>
        </motion.h2>

        {/* 1. Removido o grid e ajustado o contêiner do vídeo */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <video
              className="w-full aspect-video"
              controls
              src={video2}
              title="Resultado com a Máscara Karseell"
            >
              Seu navegador não suporta a tag de vídeo.
            </video>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
