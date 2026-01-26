import { motion } from "framer-motion";
import { CreditCard, Building, Smartphone } from "lucide-react";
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
            Para reservar tu plaza, realiza un pago de 100€ por transferencia o Bizum. 
            El resto del importe se paga el primer día del curso.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto"
        >
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 bg-primary/10 rounded-full px-6 py-3 mb-6">
                <CreditCard className="w-5 h-5 text-primary" />
                <span className="font-display text-xl text-primary">100€ de reserva</span>
              </div>
              <p className="font-body text-sm text-muted-foreground">
                Plazas limitadas: máximo 8 personas
              </p>
            </div>

            <div className="space-y-6">
              {/* Transfer */}
              <div className="bg-secondary/50 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Building className="w-5 h-5 text-primary" />
                  <span className="font-display text-lg text-foreground">Transferencia bancaria</span>
                </div>
                <div className="bg-background rounded-lg p-4 font-mono text-sm text-muted-foreground">
                  <p className="mb-1">Titular: Go Natural German</p>
                  <p>IBAN: [Se proporcionará al contactar]</p>
                </div>
              </div>

              {/* Bizum */}
              <div className="bg-secondary/50 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Smartphone className="w-5 h-5 text-accent" />
                  <span className="font-display text-lg text-foreground">Bizum</span>
                </div>
                <p className="font-body text-sm text-muted-foreground">
                  Contacta con nosotras para recibir el número de Bizum
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="font-body text-sm text-muted-foreground text-center mb-6">
                ¿Tienes preguntas? Escríbenos un correo o llámanos
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="natural" size="lg" className="flex-1" asChild>
                  <a href="mailto:info@gonaturalgerman.com">Contactar</a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
