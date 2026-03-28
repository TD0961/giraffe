import React from 'react';
import { motion } from 'framer-motion';

const HighlightCard = ({ title, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ margin: "0px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="p-12 bg-white rounded-2xl flex flex-col items-center justify-center transition-all duration-300 shadow-md hover:shadow-xl hover:border-brand/30 border border-transparent group"
    >
      <h3 className="text-4xl font-black uppercase tracking-tighter text-foreground group-hover:text-brand transition-colors">{title}</h3>
    </motion.div>
  );
};

export const WhyGiraffe = () => {
  const highlights = ["Flexible", "Clear", "Fast", "Impactful"];

  return (
    <section id="whygiraffe" className="py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto mb-20 text-center overflow-hidden flex flex-col items-center">
        <motion.h2 
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ margin: "0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-large font-black uppercase tracking-tighter mb-4"
        >
          Character
        </motion.h2>
        <div className="w-24 h-1 bg-brand rounded-full" />
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {highlights.map((h, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ 
              type: "spring", 
              stiffness: 70, 
              damping: 15, 
              delay: i * 0.1 
            }}

            whileHover={{ scale: 1.05, y: -5 }}
            className="py-4 px-10 glass rounded-full flex flex-col items-center justify-center transition-all duration-500 border border-white/5 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-brand/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none" />
            <h3 className="text-xl font-bold uppercase tracking-widest text-white group-hover:text-brand transition-colors relative z-10">{h}</h3>
          </motion.div>
        ))}
      </div>

    </section>



  );
};
