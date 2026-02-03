import heroBurger from '@/assets/hero-burger.jpg';

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center bg-concrete overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBurger}
          alt="Hambúrguer Black Beef"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground leading-none mb-6 animate-fade-in">
            HAMBÚRGUER DE{' '}
            <span className="text-primary text-glow-yellow">VERDADE.</span>
            <br />
            <span className="text-accent text-glow-red">SEM FRESCURA.</span>
          </h1>
          
          <p className="font-body text-xl md:text-2xl text-muted-foreground mb-10 max-w-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Carne 180g, pão selado na manteiga, molho artesanal.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a href="#cardapio" className="btn-industrial text-center">
              Ver Cardápio
            </a>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-industrial-red text-center"
            >
              Pedir Agora
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
