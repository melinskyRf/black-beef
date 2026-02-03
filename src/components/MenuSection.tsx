import ScrollReveal from './ScrollReveal';

interface MenuItem {
  name: string;
  price: string;
  description?: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: 'Smash Burgers',
    items: [
      { name: 'Smash Simples', price: 'R$ 22,90', description: 'Pão brioche, carne 90g smash, queijo, molho da casa' },
      { name: 'Smash Duplo', price: 'R$ 29,90', description: 'Pão brioche, 2x carne 90g smash, queijo duplo, molho da casa' },
    ],
  },
  {
    title: 'Linha Premium',
    items: [
      { name: 'Black Bacon', price: 'R$ 34,90', description: 'Pão brioche, carne 180g, bacon artesanal, cheddar, molho BBQ' },
      { name: 'Cheddar Melt', price: 'R$ 32,90', description: 'Pão brioche, carne 180g, cheddar cremoso, cebola caramelizada' },
      { name: 'Monster BBQ', price: 'R$ 36,90', description: 'Pão brioche, carne 180g, bacon, onion rings, molho BBQ especial' },
    ],
  },
];

const MenuSection = () => {
  return (
    <section id="cardapio" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-heading text-primary text-lg tracking-widest uppercase">
              Feito na Hora
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">
              CARDÁPIO
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {menuData.map((category, catIndex) => (
            <ScrollReveal
              key={category.title}
              delay={catIndex * 0.2}
              direction={catIndex % 2 === 0 ? 'left' : 'right'}
            >
              <div>
                <h3 className="font-heading text-3xl text-accent mb-8 uppercase border-b border-border pb-4">
                  {category.title}
                </h3>

                <div className="space-y-6">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex flex-col sm:flex-row sm:items-start justify-between gap-4 p-6 bg-card/50 border border-border hover:border-primary/50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-baseline gap-4 mb-2">
                          <h4 className="font-heading text-xl text-foreground uppercase">
                            {item.name}
                          </h4>
                          <div className="flex-1 border-b border-dotted border-border hidden sm:block" />
                          <span className="font-display text-2xl text-primary">
                            {item.price}
                          </span>
                        </div>
                        {item.description && (
                          <p className="text-muted-foreground text-sm">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-12">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-industrial-filled inline-block"
            >
              Fazer Pedido
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default MenuSection;
