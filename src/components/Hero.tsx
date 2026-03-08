import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LetterHover from './LetterHover';

const slides = [
  {
    id: 1,
    title: "CASCADE",
    subtitle: "XRS-SERIES",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    desc: "Precision engineering meets digital artistry.",
    tag: "01 // PERFORMANCE"
  },
  {
    id: 2,
    title: "CREATIVE",
    subtitle: "REVOLUTION",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200",
    desc: "Breaking the boundaries of traditional media.",
    tag: "02 // STRATEGY"
  },
  {
    id: 3,
    title: "DIGITAL",
    subtitle: "ECOSYSTEM",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
    desc: "Seamless integration for the modern world.",
    tag: "03 // ECOSYSTEM"
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen bg-black overflow-hidden flex items-center grid-lines">
      {/* Background Large Number */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
        <AnimatePresence mode="wait">
          <motion.span
            key={current}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.03, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 2 }}
            className="text-[40vw] font-display font-black leading-none"
          >
            0{slides[current].id}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Main Content Layer */}
      <div className="container mx-auto px-8 md:px-24 relative z-20 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Side */}
        <div className="w-full md:w-[60%]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="w-12 h-px bg-yellow-400" />
                <span className="font-mono text-[10px] tracking-[0.5em] text-yellow-400 uppercase">{slides[current].tag}</span>
              </div>
              
              <h1 className="text-huge md:text-massive uppercase mb-2 font-display whitespace-nowrap">
                <LetterHover text={slides[current].title} />
              </h1>
              <h2 className="text-huge md:text-massive uppercase mb-8 font-display whitespace-nowrap">
                <LetterHover text={slides[current].subtitle} />
              </h2>
              
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mt-12">
                <p className="max-w-xs text-sm font-light opacity-60 leading-relaxed">
                  {slides[current].desc}
                </p>
                <button className="group relative px-8 py-4 brutal-border-bold overflow-hidden transition-all hover:bg-white hover:text-black">
                  <span className="relative z-10 font-display text-sm uppercase tracking-widest">Explore Project</span>
                  <div className="absolute inset-0 bg-yellow-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Image Side - Brutalist Frame */}
        <div className="w-full md:w-[35%] aspect-[4/5] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ scale: 1.2, opacity: 0, rotate: 5 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotate: -5 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full relative brutal-border-bold p-4 bg-zinc-900/50 backdrop-blur-sm"
            >
              <div className="w-full h-full overflow-hidden relative">
                <img 
                  src={slides[current].image} 
                  alt={slides[current].title} 
                  className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-yellow-400/10 mix-blend-overlay" />
              </div>
              
              {/* Floating Label */}
              <div className="absolute -bottom-6 -right-6 bg-white text-black px-6 py-4 font-display text-xl uppercase skew-text z-30">
                View Case Study
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Side Navigation Indicators */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-8 z-30">
        {slides.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrent(i)}
            className="group flex items-center gap-4"
          >
            <span className={`text-[10px] font-mono transition-all ${current === i ? 'text-yellow-400 opacity-100' : 'opacity-20 group-hover:opacity-50'}`}>
              0{i + 1}
            </span>
            <div className={`h-px transition-all duration-500 ${current === i ? 'w-12 bg-yellow-400' : 'w-4 bg-white/20 group-hover:w-8'}`} />
          </button>
        ))}
      </div>

      {/* Bottom Marquee */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-white/10 py-4 bg-black/50 backdrop-blur-md z-30">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="font-display text-xs uppercase tracking-[1em] opacity-20 mx-8">
              CHQ AGENCY // CREATIVE REVOLUTION // DIGITAL EXCELLENCE // 
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
