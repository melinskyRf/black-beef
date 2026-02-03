import { Star } from 'lucide-react';

const reviews = [
  {
    text: 'Melhor hambúrguer da cidade. Carne suculenta, queijo derretido perfeito. Voltarei sempre!',
    author: 'Carlos M.',
    rating: 5,
  },
  {
    text: 'Chegou quente e perfeito. O smash duplo é absurdo de bom. Recomendo demais!',
    author: 'Ana Paula S.',
    rating: 5,
  },
  {
    text: 'Finalmente um hambúrguer de verdade. Sem frescura, só sabor. Black Beef é diferenciado!',
    author: 'Rafael T.',
    rating: 5,
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            O QUE DIZEM <span className="text-primary text-glow-yellow">SOBRE NÓS</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="card-industrial animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground text-lg mb-4 italic">"{review.text}"</p>
              <p className="text-primary font-heading text-lg uppercase">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
