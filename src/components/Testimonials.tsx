
import { useState, useEffect } from 'react';
import { REVIEWS } from '../data';
import { Star, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % REVIEWS.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <section className="py-20 bg-emerald-800 text-white relative">
       <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <span className="text-yellow-400 font-medium tracking-wider uppercase text-sm">Testimonials</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12">What Our Guests Say</h2>

        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode='wait'>
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/20 shadow-xl max-w-2xl mx-auto"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    className={`${i < REVIEWS[current].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`} 
                  />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-serif italic mb-6 leading-relaxed">
                "{REVIEWS[current].text}"
              </p>
              <div>
                <h4 className="font-bold text-lg">{REVIEWS[current].name}</h4>
                <span className="text-sm text-gray-300">via {REVIEWS[current].source}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <button 
            onClick={prevSlide}
            className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <ChevronLeft size={32} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        <div className="mt-12 flex justify-center gap-2">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === idx ? 'bg-yellow-400 w-8' : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <div className="mt-16">
          <a
            href="https://google.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-900 font-semibold rounded-md hover:bg-gray-100 transition-colors"
          >
            <MessageSquare size={20} />
            Leave a Review
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
