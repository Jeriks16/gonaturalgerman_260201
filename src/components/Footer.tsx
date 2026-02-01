import { TreeDeciduous, Mail, MapPin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-forest-dark text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TreeDeciduous className="w-6 h-6 text-moss" />
              <span className="font-display text-xl text-primary-foreground">
                Go Natural German
              </span>
            </div>
            <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">
              En el Montseny hemos creado un espacio para aprender alemán con calma, 
              en grupo reducido y en contacto con la naturaleza, lejos del aula 
              tradicional y cerca de lo esencial.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-primary-foreground mb-4">
              Enlaces
            </h4>
            <ul className="space-y-3 font-body text-sm text-primary-foreground/70">
              <li>
                <a href="#nosotras" className="hover:text-earth-warm transition-colors">
                  Quiénes Somos
                </a>
              </li>
              <li>
                <a href="#curso" className="hover:text-earth-warm transition-colors">
                  El Curso
                </a>
              </li>
              <li>
                <a href="#lugar" className="hover:text-earth-warm transition-colors">
                  Ubicación
                </a>
              </li>
              <li>
                <a href="#reservar" className="hover:text-earth-warm transition-colors">
                  Reservar
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-primary-foreground mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 font-body text-sm text-primary-foreground/70">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-earth-warm" />
                <a href="mailto:learn@gonaturalgerman.com" className="hover:text-earth-warm transition-colors">
                  learn@gonaturalgerman.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-earth-warm" />
                <span>Parque Natural del Montseny</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-earth-warm" />
                <a href="https://www.instagram.com/gonaturalgerman/" target="_blank" rel="noopener noreferrer" className="hover:text-earth-warm transition-colors">
                  @gonaturalgerman
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 text-center">
          <p className="font-body text-xs text-primary-foreground/50">
            © 2026 Go Natural German. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
