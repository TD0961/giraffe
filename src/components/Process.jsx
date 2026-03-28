import React from 'react';
import { motion } from 'framer-motion';

const Step = ({ number, title, index }) => {
  return (
    <div className="relative flex flex-col items-center flex-1 group">
      <motion.div 
        initial={{ scale: 0, rotate: -45 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ margin: "0px" }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.2 }}
        className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-brand text-white border-4 border-white/10 flex items-center justify-center text-3xl md:text-4xl font-black mb-6 md:mb-8 z-10 shadow-[0_0_50px_rgba(139,92,246,0.5)] group-hover:scale-110 transition-transform duration-500"
      >
        {number}
      </motion.div>
      <motion.h3 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "0px" }}
        transition={{ delay: index * 0.2 + 0.3, duration: 0.8 }}
        className="text-3xl font-black uppercase tracking-tighter text-white"
      >
        {title}
      </motion.h3>
      
      {index < 3 && (
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ margin: "0px" }}
          transition={{ duration: 1.5, delay: index * 0.2 + 0.5, ease: [0.33, 1, 0.68, 1] }}
          className="absolute top-12 left-1/2 w-full h-[1px] bg-gradient-to-r from-brand/30 to-transparent hidden md:block"
          style={{ transformOrigin: "left" }}
        />

      )}

    </div>

  );
};

export const Process = () => {
  const steps = ["Understand", "Create", "Test", "Scale"];

  return (
    <section id="process" className="py-32 px-6 bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto mb-20 text-center overflow-hidden flex flex-col items-center">
        <motion.h2 
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ margin: "0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-large font-black uppercase tracking-tighter mb-4"
        >
          Our Path
        </motion.h2>
        <div className="w-24 h-1 bg-brand rounded-full" />
      </div>

      
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between gap-12 md:gap-8 relative">
        {steps.map((s, i) => (
          <Step key={i} number={i + 1} title={s} index={i} />
        ))}
      </div>

    </section>

  );
};
