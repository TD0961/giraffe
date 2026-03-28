import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HeroBackground } from './HeroBackground';

export const Hero = ({ isLoaded }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "0px" });
  const shouldAnimate = isLoaded && inView;

  return (
    <section ref={ref} id="hero" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background text-[#F8FAFC]">
      <HeroBackground />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1 
          className="text-huge font-black uppercase tracking-tighter mb-8 leading-none flex flex-col items-center"
        >
          {["Stand Tall.", "Strike Loud."].map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 1, delay: i * 0.2, ease: [0.33, 1, 0.68, 1] }}
              className={`block ${i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-brand to-purple-400 drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]' : ''}`}
            >
              {line}
            </motion.span>
          ))}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 50 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
          className="text-lg md:text-xl text-gray-400 font-light mb-10 max-w-xl mx-auto leading-relaxed"
        >
          We help brands get seen, heard, and remembered with high-impact creative strategies.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.33, 1, 0.68, 1] }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <button className="px-8 py-4 bg-brand text-white font-black uppercase tracking-widest hover:scale-110 transition-transform shadow-[0_0_20px_rgba(139,92,246,0.4)] rounded-sm text-sm">
            Start a Project
          </button>
          <button className="px-8 py-4 glass text-white font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/20 text-sm">
            View Work
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={shouldAnimate ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand to-transparent" />
      </motion.div>
    </section>
  );
};
