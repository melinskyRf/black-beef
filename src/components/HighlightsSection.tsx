import { Flame, Beef, CircleDot } from 'lucide-react';

const highlights = [
  {
    icon: Beef,
    title: 'Carne Smash na Chapa',
    description: 'Técnica smash para máximo sabor e crocância',
  },
  {
    icon: Flame,
    title: 'Grelha de Verdade',
    description: 'Fogo alto, selagem perfeita, suculência garantida',
  },
  {
    icon: CircleDot,
    title: 'Queijo Derretido Real',
    description: 'Cheddar e american cheese derretendo na hora',
  },
];

const HighlightsSection = () => {
  return (
    <section className="py-20 bg-concrete relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="card-industrial group animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 border-2 border-primary/30 group-hover:border-primary transition-colors">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl text-foreground uppercase">
                  {item.title}
                </h3>
              </div>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="divider-industrial mt-20" />
    </section>
  );
};

export default HighlightsSection;
