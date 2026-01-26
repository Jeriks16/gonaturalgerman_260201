import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const WhatIncludes = () => {
  const included = [
    "Traslado desde estación Palautordera si vienes en tren",
    "Material didáctico",
    "Café, infusiones y snacks",
    "Almuerzo vegetariano opcional"
  ];

  const toBring = [
    "Cuaderno y bolígrafo",
    "Calzado cómodo y resistente",
    "Ropa de abrigo según temporada"
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase block mb-4">
            Detalles Prácticos
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Qué está incluido
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Included */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="bg-background rounded-2xl p-8 shadow-soft border border-border/50"
          >
            <h3 className="font-display text-2xl text-foreground mb-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-moss/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-moss" />
              </div>
              El curso incluye
            </h3>
            <ul className="space-y-4">
              {included.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <Check className="w-5 h-5 text-moss flex-shrink-0 mt-0.5" />
                  <span className="font-body text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* To Bring */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-background rounded-2xl p-8 shadow-soft border border-border/50"
          >
            <h3 className="font-display text-2xl text-foreground mb-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-earth-warm/30 rounded-full flex items-center justify-center">
                <span className="text-bark text-sm">📝</span>
              </div>
              Qué traer
            </h3>
            <ul className="space-y-4">
              {toBring.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 border-2 border-primary/30 rounded flex-shrink-0 mt-0.5" />
                  <span className="font-body text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatIncludes;
