import { motion } from "framer-motion";
import { MapPin, Train, Clock } from "lucide-react";
import classroom1 from "@/assets/classroom-1.jpg";
import classroom2 from "@/assets/classroom-2.jpg";
import ubicacion from "@/assets/ubicacion.png";
const Location = () => {
  return <section id="lugar" className="py-24 bg-forest-dark text-primary-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <motion.div initial={{
          opacity: 0,
          x: -40
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          margin: "-100px"
        }} transition={{
          duration: 0.8
        }}>
            <span className="text-earth-warm font-body text-sm tracking-[0.2em] uppercase block mb-4">
              El Lugar
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-primary-foreground mb-6">
              Parque Natural del Montseny
            </h2>
            <p className="font-body text-primary-foreground/80 leading-relaxed mb-4">
              El curso se realiza en una casa particular amplia y acogedora, situada 
              en pleno Parque Natural del Montseny, rodeada de bosque y tranquilidad. 
              Un entorno boscoso, ideal para concentrarse, relajarse y aprender.
            </p>
            <p className="font-body text-primary-foreground/80 leading-relaxed mb-8">
              En la casa también viven nuestros compañeros peludos: <span className="text-earth-warm">Oscar</span>, 
              un perro cariñoso, y <span className="text-earth-warm">Dulcino</span>, un gato tranquilo, 
              que forman parte del ambiente acogedor y natural del lugar.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-earth-warm" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-primary-foreground mb-1">Ubicación</h4>
                  <p className="font-body text-sm text-primary-foreground/70">
                    A unos 50 km de Barcelona, cerca del pueblo de Montseny
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Train className="w-5 h-5 text-earth-warm" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-primary-foreground mb-1">Cómo llegar</h4>
                  <p className="font-body text-sm text-primary-foreground/70">
                    Tren R2 Nord dirección Sant Celoni, baja en Palautordera. 
                    Ofrecemos recogida a las 9:24h.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-earth-warm" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-primary-foreground mb-1">Traslados incluidos</h4>
                  <p className="font-body text-sm text-primary-foreground/70">
                    Te recogemos en la estación y te llevamos de vuelta cada día
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Classroom photos and map */}
          <motion.div initial={{
          opacity: 0,
          x: 40
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          margin: "-100px"
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="space-y-4">
            {/* Location photo */}
            <div className="relative rounded-xl overflow-hidden border border-primary-foreground/10 mb-4">
              <img src={ubicacion} alt="Vista del Parque Natural del Montseny con la ubicación del curso" className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <p className="text-center text-sm text-primary-foreground/60 font-body italic mb-6">Nuestra ubicación en el Montseny</p>
            
            {/* Classroom photos */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden border border-primary-foreground/10">
                <img src={classroom1} alt="Aula acogedora con vista al bosque" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="relative rounded-xl overflow-hidden border border-primary-foreground/10">
                <img src={classroom2} alt="Mesa de trabajo con luz natural" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
            <p className="text-center text-sm text-primary-foreground/60 font-body italic">Nuestro espacio de aprendizaje</p>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Location;