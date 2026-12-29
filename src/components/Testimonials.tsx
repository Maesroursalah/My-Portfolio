import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 z-10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E3ECEA] pb-6">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#182026]">
            Témoignages Clients
          </h2>
          <p className="text-[#55626B] max-w-xl text-base sm:text-lg">
            Retours de directeurs artistiques, fondateurs et responsables produit entre Paris, Dubaï, Marrakech et Londres.
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-full border border-[#DCE7E5] bg-white text-[#55626B] hover:border-[#629F96] hover:text-[#629F96] transition-colors shadow-sm cursor-pointer"
            aria-label="Témoignage précédent"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-2.5 rounded-full border border-[#DCE7E5] bg-white text-[#55626B] hover:border-[#629F96] hover:text-[#629F96] transition-colors shadow-sm cursor-pointer"
            aria-label="Témoignage suivant"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Testimonial Card */}
      <div className="relative p-8 sm:p-12 rounded-3xl bg-white text-[#182026] border border-[#E3ECEA] shadow-[0_6px_28px_rgba(24,32,38,0.04)] overflow-hidden min-h-[280px] flex flex-col justify-between">
        <Quote className="absolute right-8 bottom-8 w-32 h-32 text-[#EDF6F5] pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="space-y-6 z-10"
          >
            <div className="flex items-center gap-1">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#629F96] text-[#629F96]" />
              ))}
            </div>

            <p className="text-lg sm:text-2xl text-[#182026] leading-relaxed font-medium">
              "{current.quote}"
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-[#EEF4F3]">
              <img
                src={current.avatar}
                alt={current.author}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#DCECE9]"
              />
              <div>
                <h4 className="text-base font-bold text-[#182026]">{current.author}</h4>
                <p className="text-xs font-medium text-[#629F96]">{current.role} · {current.company}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Indicators */}
        <div className="flex items-center gap-2 pt-6 z-10">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx ? 'w-8 bg-[#629F96]' : 'w-2 bg-[#DCE7E5] hover:bg-[#9AC5BE]'
              }`}
              aria-label={`Aller à la diapositive ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
