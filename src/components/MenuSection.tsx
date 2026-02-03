import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

import menuSmashSimples from '@/assets/menu-smash-simples.jpg';
import menuSmashDuplo from '@/assets/menu-smash-duplo.jpg';
import menuBlackBacon from '@/assets/menu-black-bacon.jpg';
import menuCheddarMelt from '@/assets/menu-cheddar-melt.jpg';
import menuMonsterBbq from '@/assets/menu-monster-bbq.jpg';

interface MenuItem {
  name: string;
  price: string;
  description: string;
  image: string;
  tag?: string;
}

const smashBurgers: MenuItem[] = [
  {
    name: 'Smash Simples',
    price: 'R$ 22,90',
    description: 'Pão brioche, carne 90g smash, queijo cheddar, molho da casa',
    image: menuSmashSimples,
  },
  {
    name: 'Smash Duplo',
    price: 'R$ 29,90',
    description: 'Pão brioche, 2x carne 90g smash, queijo duplo, molho da casa',
    image: menuSmashDuplo,
    tag: 'Popular',
  },
];

const premiumBurgers: MenuItem[] = [
  {
    name: 'Black Bacon',
    price: 'R$ 34,90',
    description: 'Pão brioche, carne 180g, bacon artesanal crocante, cheddar, molho BBQ defumado',
    image: menuBlackBacon,
  },
  {
    name: 'Cheddar Melt',
    price: 'R$ 32,90',
    description: 'Pão brioche, carne 180g, cheddar cremoso derretido, cebola caramelizada',
    image: menuCheddarMelt,
  },
  {
    name: 'Monster BBQ',
    price: 'R$ 36,90',
    description: 'Pão brioche, carne 180g, bacon, onion rings crocantes, molho BBQ especial',
    image: menuMonsterBbq,
    tag: 'Mais Pedido',
  },
];

const MenuCard = ({ item, index }: { item: MenuItem; index: number }) => (
  <ScrollReveal delay={index * 0.1}>
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-card border border-border hover:border-primary/50 overflow-hidden transition-colors"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Tag */}
        {item.tag && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground font-heading text-xs uppercase tracking-wider">
            {item.tag}
          </div>
        )}

        {/* Price overlay */}
        <div className="absolute bottom-4 right-4">
          <span className="font-display text-3xl text-primary drop-shadow-lg">
            {item.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading text-2xl text-foreground uppercase mb-2">
          {item.name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {item.description}
        </p>
        <a
          href="https://wa.me/5511999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-heading text-primary uppercase text-sm tracking-wider hover:text-accent transition-colors"
        >
          Pedir Agora
          <span className="text-lg">→</span>
        </a>
      </div>
    </motion.div>
  </ScrollReveal>
);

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
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Cada hambúrguer é preparado na hora com ingredientes selecionados
            </p>
          </div>
        </ScrollReveal>

        {/* Smash Burgers */}
        <div className="mb-16">
          <ScrollReveal>
            <h3 className="font-heading text-3xl text-foreground uppercase mb-8 flex items-center gap-4">
              <span className="w-12 h-px bg-primary" />
              Smash Burgers
            </h3>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            {smashBurgers.map((item, index) => (
              <MenuCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Premium */}
        <div>
          <ScrollReveal>
            <h3 className="font-heading text-3xl text-foreground uppercase mb-8 flex items-center gap-4">
              <span className="w-12 h-px bg-accent" />
              Linha Premium
            </h3>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {premiumBurgers.map((item, index) => (
              <MenuCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center mt-16 p-8 border border-border bg-card/50">
            <p className="text-muted-foreground mb-4">
              Quer algo especial? Monte seu próprio burger!
            </p>
            <a
              href="https://wa.me/5511999999999?text=Olá! Quero montar meu próprio burger"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-industrial-filled inline-block"
            >
              Falar no WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default MenuSection;
