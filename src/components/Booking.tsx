import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Booking = () => {
  return (
    <section id="reservar" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase block mb-4">
            Reserva tu Plaza
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
            Cómo Reservar
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            ¿Te interesa? Escríbenos un correo y te contamos todo lo que necesitas saber.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto text-center"
        >
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-7 h-7 text-primary" />
            </div>
            
            <Button variant="natural" size="lg" className="w-full mb-6" asChild>
              <a href="mailto:learn@gonaturalgerman.com">Contactar por Email</a>
            </Button>
            
            <p className="font-body text-sm text-muted-foreground">
              O escríbenos directamente a:
            </p>
            <a 
              href="mailto:learn@gonaturalgerman.com" 
              className="font-body text-primary hover:underline"
            >
              learn@gonaturalgerman.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
