import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

import comboClassico from '@/assets/combo-classico.jpg';
import comboBlack from '@/assets/combo-black.jpg';
import comboDupla from '@/assets/combo-dupla.jpg';

interface ComboItem {
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  image: string;
  items: string[];
  popular?: boolean;
}

const combos: ComboItem[] = [
  {
    name: 'Combo Clássico',
    description: 'Perfeito para matar a fome',
    price: 'R$ 39,90',
    originalPrice: 'R$ 47,70',
    image: comboClassico,
    items: ['Smash Simples', 'Fritas Média', 'Refrigerante 350ml'],
  },
  {
    name: 'Combo Black',
    description: 'O favorito da galera',
    price: 'R$ 44,90',
    originalPrice: 'R$ 54,70',
    image: comboBlack,
    items: ['Smash Duplo', 'Fritas Grande', 'Refrigerante 350ml'],
    popular: true,
  },
  {
    name: 'Combo Dupla',
    description: 'Ideal para dividir',
    price: 'R$ 74,90',
    originalPrice: 'R$ 89,60',
    image: comboDupla,
    items: ['2x Smash Simples', 'Fritas Grande', '2x Refrigerante 350ml'],
  },
];

const CombosSection = () => {
  return (
    <section id="combos" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 border border-primary rounded-full" />
        <div className="absolute bottom-20 right-10 w-96 h-96 border border-primary rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/50 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-heading text-primary text-lg tracking-widest uppercase">
              Melhor Custo-Benefício
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">
              COMBOS
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Economize pedindo nossos combos especiais
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {combos.map((combo, index) => (
            <ScrollReveal key={combo.name} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`relative bg-card border-2 overflow-hidden h-full flex flex-col ${
                  combo.popular ? 'border-primary' : 'border-border hover:border-primary/50'
                } transition-colors`}
              >
                {/* Popular badge */}
                {combo.popular && (
                  <div className="absolute top-0 right-0 z-10">
                    <div className="bg-primary text-primary-foreground font-heading text-xs uppercase tracking-wider px-4 py-2">
                      Mais Pedido
                    </div>
                  </div>
                )}

                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Discount badge */}
                  {combo.originalPrice && (
                    <div className="absolute top-4 left-4 bg-accent text-accent-foreground font-heading text-xs uppercase px-3 py-1">
                      Economize!
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading text-2xl text-foreground uppercase">
                    {combo.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1 mb-4">
                    {combo.description}
                  </p>

                  {/* Items list */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {combo.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-foreground/80">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="font-display text-4xl text-primary">
                      {combo.price}
                    </span>
                    {combo.originalPrice && (
                      <span className="text-muted-foreground line-through text-sm">
                        {combo.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/5511999999999?text=Olá! Quero pedir o ${combo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={combo.popular ? 'btn-industrial-filled w-full text-center' : 'btn-industrial w-full text-center'}
                  >
                    Pedir Combo
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Extra info */}
        <ScrollReveal delay={0.4}>
          <div className="mt-16 grid md:grid-cols-3 gap-6 text-center">
            <div className="p-6 border border-border bg-card/30">
              <span className="text-3xl mb-3 block">🍟</span>
              <h4 className="font-heading text-lg text-foreground uppercase mb-1">Fritas Artesanais</h4>
              <p className="text-muted-foreground text-sm">Cortadas na hora, sequinhas por fora</p>
            </div>
            <div className="p-6 border border-border bg-card/30">
              <span className="text-3xl mb-3 block">🥤</span>
              <h4 className="font-heading text-lg text-foreground uppercase mb-1">Refri Gelado</h4>
              <p className="text-muted-foreground text-sm">Coca, Guaraná ou Sprite</p>
            </div>
            <div className="p-6 border border-border bg-card/30">
              <span className="text-3xl mb-3 block">🚀</span>
              <h4 className="font-heading text-lg text-foreground uppercase mb-1">Entrega Rápida</h4>
              <p className="text-muted-foreground text-sm">Até 40 min no seu endereço</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CombosSection;
