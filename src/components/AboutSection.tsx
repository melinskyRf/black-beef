import ScrollReveal from './ScrollReveal';

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center">
              <span className="font-heading text-primary text-lg tracking-widest uppercase">
                Nossa História
              </span>
              <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2 mb-8">
                SOBRE NÓS
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="space-y-6 text-center">
              <p className="text-lg text-muted-foreground leading-relaxed">
                A <span className="text-primary font-semibold">Black Beef</span> nasceu em 2020, 
                no meio do caos, com uma missão simples: fazer hambúrguer de verdade.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Sem modinha gourmet. Sem ingredientes que você não consegue pronunciar. 
                Só carne de qualidade, pão fresco, molhos artesanais e muito fogo na chapa.
              </p>
              <p className="font-heading text-2xl text-foreground uppercase mt-8">
                Hambúrguer raiz. Sabor brutal.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
