import { motion } from "framer-motion";
import { Brain, Heart, Wind, Users, Sparkles, TreeDeciduous } from "lucide-react";

const WhyUs = () => {
  const reasons = [
    {
      icon: TreeDeciduous,
      title: "Entorno Natural",
      description: "Ambiente tranquilo y revitalizante que favorece la concentración y la memoria"
    },
    {
      icon: Wind,
      title: "Desconexión Total",
      description: "Aprende alemán mientras te relajas y desconectas del ritmo urbano"
    },
    {
      icon: Brain,
      title: "Enfoque Multisensorial",
      description: "Aprendizaje con movimiento, pausas y estimulación de todos los sentidos"
    },
    {
      icon: Heart,
      title: "Ritmo Respetuoso",
      description: "Ritmo adaptado a las necesidades reales del grupo"
    },
    {
      icon: Users,
      title: "Profesoras Nativas",
      description: "Dos profesoras alemanas con amplia experiencia didáctica"
    },
    {
      icon: Sparkles,
      title: "Tu Fin de Semana",
      description: "¡Aprende alemán y relájate en la naturaleza!"
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-primary rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-accent rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase block mb-4">
            ¿Por qué con nosotras?
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Aprender en la Naturaleza
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-xl p-6 h-full border border-border/50 transition-all duration-300 hover:shadow-card hover:border-primary/20">
                <div className="w-12 h-12 bg-forest-gradient rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <reason.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
