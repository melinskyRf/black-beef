import ScrollReveal from './ScrollReveal';

const combos = [
  {
    name: 'Combo Clássico',
    description: 'Smash Simples + Fritas + Refrigerante',
    price: 'R$ 39,90',
    popular: false,
  },
  {
    name: 'Combo Black',
    description: 'Smash Duplo + Fritas Grandes + Refrigerante',
    price: 'R$ 44,90',
    popular: true,
  },
];

const CombosSection = () => {
  return (
    <section id="combos" className="py-24 bg-secondary relative">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-heading text-primary text-lg tracking-widest uppercase">
              Melhor Custo-Benefício
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">
              COMBOS
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {combos.map((combo, index) => (
            <ScrollReveal key={combo.name} delay={index * 0.15}>
              <div
                className={`relative card-industrial text-center p-10 ${
                  combo.popular ? 'border-primary' : ''
                }`}
              >
                {combo.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground font-heading text-sm uppercase tracking-wider">
                    Mais Pedido
                  </div>
                )}
                <h3 className="font-heading text-3xl text-foreground uppercase mb-3">
                  {combo.name}
                </h3>
                <p className="text-muted-foreground mb-6">{combo.description}</p>
                <p className="font-display text-5xl text-primary mb-8">
                  {combo.price}
                </p>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={combo.popular ? 'btn-industrial-filled w-full block' : 'btn-industrial w-full block'}
                >
                  Pedir Combo
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CombosSection;
