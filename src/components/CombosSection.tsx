const combos = [
  {
    name: 'Combo Clássico',
    description: 'Burger + Fritas + Refri',
    price: 'R$ 39,90',
  },
  {
    name: 'Combo Duplo',
    description: 'Smash Duplo + Fritas grandes',
    price: 'R$ 44,90',
  },
];

const CombosSection = () => {
  return (
    <section id="combos" className="py-20 bg-secondary relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            <span className="text-accent text-glow-red">COMBOS</span> ESPECIAIS
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Leve mais, pague menos. Combos montados pra matar a fome.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {combos.map((combo, index) => (
            <div
              key={combo.name}
              className="card-industrial text-center p-8 animate-scale-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <h3 className="font-heading text-3xl text-foreground uppercase mb-2">
                {combo.name}
              </h3>
              <p className="text-muted-foreground mb-4">{combo.description}</p>
              <p className="font-display text-4xl text-primary text-glow-yellow mb-6">
                {combo.price}
              </p>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-industrial-filled inline-block"
              >
                Pedir Combo
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="divider-industrial mt-20" />
    </section>
  );
};

export default CombosSection;
