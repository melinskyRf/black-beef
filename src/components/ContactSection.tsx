import { Phone, Instagram, MapPin, Clock } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contato" className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            <span className="text-accent text-glow-red">CONTATO</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Peça agora ou visite nossa casa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="card-industrial group text-center"
          >
            <Phone className="w-10 h-10 text-primary mx-auto mb-4 group-hover:animate-pulse" />
            <h3 className="font-heading text-xl text-foreground uppercase mb-2">WhatsApp</h3>
            <p className="text-muted-foreground">(11) 99999-9999</p>
          </a>

          <a
            href="https://instagram.com/blackbeef"
            target="_blank"
            rel="noopener noreferrer"
            className="card-industrial group text-center"
          >
            <Instagram className="w-10 h-10 text-primary mx-auto mb-4 group-hover:animate-pulse" />
            <h3 className="font-heading text-xl text-foreground uppercase mb-2">Instagram</h3>
            <p className="text-muted-foreground">@blackbeef</p>
          </a>

          <div className="card-industrial text-center">
            <MapPin className="w-10 h-10 text-primary mx-auto mb-4" />
            <h3 className="font-heading text-xl text-foreground uppercase mb-2">Endereço</h3>
            <p className="text-muted-foreground">Rua das Carnes, 123<br />Centro - São Paulo</p>
          </div>

          <div className="card-industrial text-center">
            <Clock className="w-10 h-10 text-primary mx-auto mb-4" />
            <h3 className="font-heading text-xl text-foreground uppercase mb-2">Horário</h3>
            <p className="text-muted-foreground">Ter - Dom<br />18h às 23h</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
