import React from 'react';
import { motion } from 'framer-motion';

const PortfolioItem = ({ name, result, index }) => {
  return (
    <motion.div 
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative overflow-hidden aspect-video bg-white/[0.01] rounded-[1.5rem] border border-white/5 cursor-pointer shadow-lg"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-brand/30 via-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />

      
      <div className="absolute inset-x-8 bottom-8 z-10">
        <motion.h3 
          className="text-3xl font-black uppercase tracking-tighter mb-1 text-white group-hover:-translate-y-2 transition-transform duration-700 ease-out"
        >
          {name}
        </motion.h3>
        <motion.p 
          className="text-sm text-gray-400 font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 group-hover:-translate-y-2"
        >
          {result}
        </motion.p>
      </div>

      
      <div className="absolute top-10 right-10 w-16 h-16 bg-brand flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-full shadow-lg text-white scale-0 group-hover:scale-100">
        <span className="text-2xl">↗</span>
      </div>
    </motion.div>



  );
};

export const Portfolio = () => {
  const projects = [
    { name: "Apex Sport", result: "200% Growth" },
    { name: "Luna Tech", result: "Global Rebrand" },
    { name: "Eco Flow", result: "Viral Launch" },
    { name: "Zenith Hub", result: "Market Entry" },
  ];

  return (
    <section id="portfolio" className="relative py-32 px-6 bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto mb-20 text-center overflow-hidden flex flex-col items-center">
        <motion.h2 
          initial={{ x: "-100%" }}
          whileInView={{ x: 0 }}
          viewport={{ margin: "0px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-large font-black uppercase tracking-tighter leading-none mb-6"
        >
          View Work
        </motion.h2>
        <div className="w-24 h-1 bg-brand rounded-full" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {projects.map((p, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ margin: "-100px" }}
            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1], delay: i * 0.2 }}

          >
            <PortfolioItem {...p} index={i} />
          </motion.div>
        ))}
      </div>
    </section>



  );
};
