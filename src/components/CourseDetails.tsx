import { motion } from "framer-motion";
import { Calendar, Users, Clock, Euro, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const CourseDetails = () => {
  const features = [
    {
      icon: Calendar,
      title: "Opciones de fechas",
      details: [
        "14 y 15 de Marzo 2026",
        "21 y 22 de Marzo 2026"
      ]
    },
    {
      icon: Clock,
      title: "Horario",
      details: [
        "Sábado y domingo",
        "10:00 - 13:30 y 14:30 - 17:00"
      ]
    },
    {
      icon: Users,
      title: "Para quién",
      details: [
        "Principiantes (sin conocimiento o nivel básico)",
        "Máximo 8 personas"
      ]
    },
    {
      icon: MapPin,
      title: "Lugar",
      details: [
        "Parque Natural del Montseny",
        "A 50 km de Barcelona"
      ]
    }
  ];

  return (
    <section id="curso" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase block mb-4">
            El Curso
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
            Fin de Semana en el Montseny
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Curso intensivo de alemán para principiantes en un entorno natural, 
            tranquilo y revitalizante.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-background rounded-xl p-6 shadow-soft border border-border/50 text-center"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-3">{feature.title}</h3>
              {feature.details.map((detail, i) => (
                <p key={i} className="font-body text-sm text-muted-foreground">
                  {detail}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="bg-background rounded-2xl p-8 shadow-card border-2 border-moss relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-moss text-primary-foreground text-xs font-body px-4 py-1 rounded-bl-lg">
              RECOMENDADO
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Euro className="w-5 h-5 text-moss" />
              <span className="font-body text-sm text-muted-foreground uppercase tracking-wide">
                Early Bird
              </span>
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="font-display text-5xl text-foreground">165</span>
              <span className="font-body text-lg text-muted-foreground">€</span>
            </div>
            <p className="font-body text-sm text-muted-foreground mb-6">
              Hasta el 28 de febrero de 2026
            </p>
            <Button variant="natural" size="lg" className="w-full" asChild>
              <a href="#reservar">Reservar Ahora</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-background rounded-2xl p-8 shadow-soft border border-border/50"
          >
            <div className="flex items-center gap-2 mb-4">
              <Euro className="w-5 h-5 text-primary" />
              <span className="font-body text-sm text-muted-foreground uppercase tracking-wide">
                Precio Regular
              </span>
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="font-display text-5xl text-foreground">180</span>
              <span className="font-body text-lg text-muted-foreground">€</span>
            </div>
            <p className="font-body text-sm text-muted-foreground mb-6">
              A partir del 1 de marzo de 2026
            </p>
            <Button variant="outline" size="lg" className="w-full" asChild>
              <a href="#reservar">Reservar</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CourseDetails;
