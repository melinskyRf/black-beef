import { Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const reviews = [
  {
    text: 'Melhor hambúrguer que já comi. Carne suculenta, queijo derretido na medida certa.',
    author: 'Carlos M.',
    rating: 5,
  },
  {
    text: 'Chegou quente e perfeito. O smash duplo é viciante. Já virei cliente fiel.',
    author: 'Ana Paula S.',
    rating: 5,
  },
  {
    text: 'Finalmente um lugar que entende de hambúrguer. Sem frescura, só sabor bruto.',
    author: 'Rafael T.',
    rating: 5,
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-heading text-primary text-lg tracking-widest uppercase">
              Avaliações
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">
              CLIENTES
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <ScrollReveal key={index} delay={index * 0.15}>
              <div className="card-industrial h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground text-lg mb-6 flex-1 leading-relaxed">
                  "{review.text}"
                </p>
                <p className="text-primary font-heading text-lg uppercase">
                  — {review.author}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
