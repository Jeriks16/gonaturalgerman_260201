import { motion } from "framer-motion";
import heroForest from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { TreeDeciduous } from "lucide-react";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroForest} alt="Bosque del Montseny" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/50 via-forest-dark/40 to-forest-dark/70 text-muted-foreground" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="hidden md:flex items-center justify-center gap-2 mb-6">
          <TreeDeciduous className="w-6 h-6 text-moss" />
          <span className="text-earth-warm font-body text-sm tracking-[0.3em] uppercase">
            Go Natural German
          </span>
          <TreeDeciduous className="w-6 h-6 text-moss" />
        </motion.div>

        <motion.h1 initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }} className="font-display text-4xl md:text-6xl lg:text-7xl text-primary-foreground mb-6 leading-tight">
          Sumérgete en el Alemán
          <br />
          <span className="text-orange-200">y en el Bosque del Montseny</span>
        </motion.h1>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.6
      }} className="font-body text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-4 font-normal">
          Curso intensivo de alemán para principiantes cerca de Barcelona
        </motion.p>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.7
      }} className="font-body text-base md:text-lg max-w-xl mx-auto mb-8 text-orange-200">
          Con profesoras nativas · grupo reducido · aprendizaje en la naturaleza
        </motion.p>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.8
      }} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="hero" size="lg" asChild>
            <a href="#reservar">Reservar Plaza</a>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="#curso">Descubrir más</a>
          </Button>
        </motion.div>

        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 1,
        delay: 1.2
      }} className="mt-16 flex flex-wrap justify-center gap-4 md:gap-8 text-primary-foreground/80 text-sm font-body">
          <div className="flex flex-col items-center shrink-0">
            <span className="text-xl md:text-2xl font-display text-earth-warm">14-15</span>
            <span className="text-xs md:text-sm">Marzo 2026</span>
          </div>
          <div className="w-px h-10 md:h-12 bg-primary-foreground/20 shrink-0" />
          <div className="flex flex-col items-center shrink-0">
            <span className="text-xl md:text-2xl font-display text-earth-warm">21-22</span>
            <span className="text-xs md:text-sm">Marzo 2026</span>
          </div>
          <div className="w-px h-10 md:h-12 bg-primary-foreground/20 shrink-0" />
          <div className="flex flex-col items-center shrink-0">
            <span className="text-xl md:text-2xl font-display text-earth-warm">8</span>
            <span className="text-xs md:text-sm">Plazas máximo</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      duration: 1,
      delay: 1.5
    }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{
        y: [0, 8, 0]
      }} transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }} className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary-foreground/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>;
};
export default Hero;