import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

import galleryAmbiente from '@/assets/gallery-ambiente.jpg';
import gallerySmash from '@/assets/gallery-smash.jpg';
import galleryBacon from '@/assets/gallery-bacon.jpg';
import galleryFritas from '@/assets/gallery-fritas.jpg';
import galleryChef from '@/assets/gallery-chef.jpg';
import galleryMonster from '@/assets/gallery-monster.jpg';

const galleryImages = [
  { src: galleryAmbiente, alt: 'Ambiente Black Beef', category: 'Ambiente' },
  { src: gallerySmash, alt: 'Smash Burger', category: 'Burgers' },
  { src: galleryBacon, alt: 'Bacon Burger', category: 'Burgers' },
  { src: galleryFritas, alt: 'Fritas Crocantes', category: 'Acompanhamentos' },
  { src: galleryChef, alt: 'Chef em ação', category: 'Cozinha' },
  { src: galleryMonster, alt: 'Monster BBQ', category: 'Burgers' },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="galeria" className="py-24 bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-heading text-primary text-lg tracking-widest uppercase">
              Nosso Trabalho
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">
              GALERIA
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <ScrollReveal
              key={image.alt}
              delay={index * 0.1}
              direction={index % 2 === 0 ? 'up' : 'left'}
            >
              <motion.div
                className="relative aspect-square overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="font-heading text-sm text-primary uppercase tracking-wider">
                    {image.category}
                  </span>
                  <p className="font-body text-foreground">{image.alt}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 p-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage}
              alt="Imagem ampliada"
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
