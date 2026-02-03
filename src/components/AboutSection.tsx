const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 bg-secondary relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-8">
            SOBRE A <span className="text-primary text-glow-yellow">BLACK BEEF</span>
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              A <span className="text-primary font-bold">Black Beef</span> nasceu para quem gosta de comida de verdade. 
              Sem gourmetização desnecessária. Sem frescura. Só sabor.
            </p>
            <p>
              Nossa carne é selecionada, nosso pão é feito artesanalmente e nossos molhos 
              são receitas exclusivas desenvolvidas para criar a experiência perfeita.
            </p>
            <p className="text-foreground font-heading text-2xl uppercase">
              Hambúrguer raiz. Sabor brutal. <span className="text-accent">🔥</span>
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-industrial mt-20" />
    </section>
  );
};

export default AboutSection;
