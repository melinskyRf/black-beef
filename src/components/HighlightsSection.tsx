import { Flame, Beef, CircleDot } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const highlights = [
  {
    icon: Beef,
    title: 'Smash na Chapa',
    description: 'Técnica smash para máximo sabor e crocância na borda',
  },
  {
    icon: Flame,
    title: 'Fogo Alto',
    description: 'Selagem perfeita que mantém todo o suco da carne',
  },
  {
    icon: CircleDot,
    title: 'Queijo Real',
    description: 'Cheddar e american cheese derretendo na hora certa',
  },
];

const HighlightsSection = () => {
  return (
    <section className="py-24 bg-concrete relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.15} direction="up">
              <div className="card-industrial group text-center md:text-left">
                <div className="inline-flex p-4 bg-primary/10 border-2 border-primary/30 group-hover:border-primary transition-colors mb-6">
                  <item.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-heading text-2xl text-foreground uppercase mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
