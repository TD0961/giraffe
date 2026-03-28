import React from 'react';
import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto mb-20 text-center overflow-hidden flex flex-col items-center">
        <motion.h2 
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ margin: "0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-large font-black uppercase tracking-tighter mb-4 text-white"
        >
          About
        </motion.h2>
        <div className="w-24 h-1 bg-brand rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        <motion.p 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
          className="text-large font-black uppercase tracking-tighter leading-tight text-white mb-8 text-center"
        >
          Built for <span className="text-brand">Clarity.</span><br />
          Driven by <span className="text-white">Impact.</span>
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
          className="text-lg md:text-xl text-gray-400 max-w-xl font-light leading-relaxed mx-auto text-center"
        >
          Giraffe is a creative marketing partner that helps brands dominate their space through strategic design and disruptive storytelling.
        </motion.p>
      </div>
    </section>
  );
};
