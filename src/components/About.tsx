import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import juliaPhoto from "@/assets/julia.webp";
import ingaPhoto from "@/assets/inga.webp";

const About = () => {
  return (
    <section id="nosotras" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Leaf className="w-5 h-5 text-moss" />
            <span className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase">
              Quiénes Somos
            </span>
            <Leaf className="w-5 h-5 text-moss" />
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8">
            Go Natural German
          </h2>
          
          <p className="font-body text-lg text-muted-foreground leading-relaxed">
            Somos Julia e Inga, profesoras nativas de alemán con una larga trayectoria 
            en la enseñanza de idiomas. Creemos en un aprendizaje consciente, cercano y 
            humano, donde el idioma se vive y no solo se estudia.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Julia */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-card rounded-2xl p-8 shadow-card border border-border/50"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-primary/20 shadow-md">
              <img 
                src={juliaPhoto} 
                alt="Julia" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-4">Julia</h3>
            <p className="font-body text-muted-foreground leading-relaxed text-sm">
              Soy profesora de DaF (Deutsch als Fremdsprache) desde hace más de 9 años. 
              Comencé dando clases de alemán como voluntaria en un centro de refugiados 
              en Berlín, experiencia que me marcó profundamente. Desde entonces he 
              trabajado con alumnos de distintos países y niveles, tanto en escuelas 
              de idiomas como en clases online. Con Go Natural German vuelvo a la 
              enseñanza presencial, apostando por un aprendizaje más cercano, relajado 
              y natural.
            </p>
          </motion.div>

          {/* Inga */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-card rounded-2xl p-8 shadow-card border border-border/50"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-accent/20 shadow-md">
              <img 
                src={ingaPhoto} 
                alt="Inga" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-4">Inga</h3>
            <p className="font-body text-muted-foreground leading-relaxed text-sm">
              Llevo muchos años en el mundo de la educación, me apasiona la educación 
              Waldorf de la cual me formé y a parte de enseñar alemán a niños, jóvenes 
              y adultos y dado clases sobre temas medioambientales. Me gusta mucho la 
              enseñanza y estar con personas, ver cómo aprenden y que hace sentido para 
              ellos y como incorporan los nuevos conceptos, sonidos, y gramática de un 
              idioma nuevo. Ademas me gusta estar en en contacto con mis raíces 
              germánicas, lo cual disfruto mucho.
            </p>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-2xl mx-auto mt-12 font-body text-muted-foreground italic"
        >
          "Juntas hemos creado Go Natural German, un proyecto que une el aprendizaje 
          del alemán con la naturaleza, el movimiento y un ritmo respetuoso, lejos 
          del aula tradicional."
        </motion.p>
      </div>
    </section>
  );
};

export default About;
