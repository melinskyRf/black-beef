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
      { name: 'Smash Simples', price: 'R$ 22,90', description: 'Pão, carne 90g smash, queijo, molho da casa' },
      { name: 'Smash Duplo', price: 'R$ 29,90', description: 'Pão, 2x carne 90g smash, queijo duplo, molho da casa' },
    ],
  },
  {
    title: 'Premium',
    items: [
      { name: 'Black Bacon', price: 'R$ 34,90', description: 'Pão brioche, carne 180g, bacon crocante, cheddar, molho BBQ' },
      { name: 'Cheddar Melt', price: 'R$ 32,90', description: 'Pão, carne 180g, cheddar cremoso, cebola caramelizada' },
      { name: 'Monster BBQ', price: 'R$ 36,90', description: 'Pão, carne 180g, bacon, onion rings, molho BBQ especial' },
    ],
  },
];

const MenuSection = () => {
  return (
    <section id="cardapio" className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            NOSSO <span className="text-primary text-glow-yellow">CARDÁPIO</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Cada hambúrguer é preparado na hora, com ingredientes selecionados.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {menuData.map((category, catIndex) => (
            <div
              key={category.title}
              className="animate-fade-in"
              style={{ animationDelay: `${catIndex * 0.2}s` }}
            >
              <h3 className="font-heading text-3xl text-accent text-glow-red mb-6 uppercase border-b-2 border-accent/30 pb-2">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="card-industrial flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div className="flex-1">
                      <h4 className="font-heading text-xl text-foreground uppercase">
                        {item.name}
                      </h4>
                      {item.description && (
                        <p className="text-muted-foreground text-sm mt-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-2xl text-primary">
                        {item.price}
                      </span>
                      <a
                        href="https://wa.me/5511999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 border-2 border-primary text-primary font-heading uppercase text-sm hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        Pedir
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
