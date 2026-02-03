import { Phone, Instagram, MapPin, Clock } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-heading text-primary text-lg tracking-widest uppercase">
              Fale Conosco
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">
              CONTATO
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-6">
            <ScrollReveal delay={0.1}>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="card-industrial flex items-center gap-6 group"
              >
                <div className="p-4 bg-primary/10 border-2 border-primary/30 group-hover:border-primary transition-colors">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground uppercase">WhatsApp</h3>
                  <p className="text-muted-foreground">(11) 99999-9999</p>
                </div>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <a
                href="https://instagram.com/blackbeef"
                target="_blank"
                rel="noopener noreferrer"
                className="card-industrial flex items-center gap-6 group"
              >
                <div className="p-4 bg-primary/10 border-2 border-primary/30 group-hover:border-primary transition-colors">
                  <Instagram className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground uppercase">Instagram</h3>
                  <p className="text-muted-foreground">@blackbeef</p>
                </div>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="card-industrial flex items-center gap-6">
                <div className="p-4 bg-primary/10 border-2 border-primary/30">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground uppercase">Endereço</h3>
                  <p className="text-muted-foreground">Rua Augusta, 1200 - Consolação<br />São Paulo - SP</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="card-industrial flex items-center gap-6">
                <div className="p-4 bg-primary/10 border-2 border-primary/30">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground uppercase">Horário</h3>
                  <p className="text-muted-foreground">Terça a Domingo<br />18h às 23h</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Map */}
          <ScrollReveal delay={0.2} direction="right">
            <div className="relative overflow-hidden border-2 border-border hover:border-primary transition-colors">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0976951333477!2d-46.65512892359619!3d-23.556052978813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8d0aa4b9d%3A0x5c23b8a9b9b9b9b9!2sRua%20Augusta%2C%201200%20-%20Consola%C3%A7%C3%A3o%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr"
                width="100%"
                height="450"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Black Beef"
                className="w-full"
              />
              <div className="absolute inset-0 pointer-events-none border-2 border-primary/20" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
