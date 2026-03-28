import React from 'react';
import { motion } from 'framer-motion';

export const CTA = () => {
  return (
    <section className="relative py-32 px-6 bg-background overflow-hidden flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-brand/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 w-full h-[500px] bg-brand/5 rounded-[100%] blur-[100px] -mb-[250px] pointer-events-none" />

      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "0px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 mb-12 flex flex-col items-center"
      >
        <h2 className="text-large font-black uppercase tracking-tighter text-white leading-tight">
          Ready to<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-purple-400">Stand Tall?</span>
        </h2>
      </motion.div>

      
      <motion.button 
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ margin: "0px" }}
        transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.5 }}
        whileHover={{ scale: 1.1, rotate: 2 }}
        whileTap={{ scale: 0.9 }}
        className="relative z-10 px-8 py-4 md:px-12 md:py-6 bg-brand text-white font-black uppercase tracking-[0.2em] text-lg md:text-xl hover:bg-purple-500 transition-colors shadow-xl rounded-sm"
      >
        Start Your Project
      </motion.button>
    </section>
  );
};
