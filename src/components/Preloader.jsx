import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval;
    if (progress < 100) {
      interval = setInterval(() => {
        setProgress(p => {
          const inc = Math.floor(Math.random() * 15) + 5;
          return p + inc >= 100 ? 100 : p + inc;
        });
      }, 100);
    } else {
      setTimeout(onComplete, 600); // Hold at 100% briefly
    }
    return () => clearInterval(interval);
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm px-6">
         <div className="flex justify-between items-end mb-2">
           <span className="text-white font-black tracking-tighter text-2xl">G<span className="text-brand">.</span></span>
           <span className="text-brand font-black text-4xl">{progress}%</span>
         </div>
         <div className="w-full h-[2px] bg-white/10 overflow-hidden">
           <motion.div 
             className="h-full bg-brand"
             animate={{ width: `${progress}%` }}
             transition={{ duration: 0.2 }}
           />
         </div>
      </div>
    </motion.div>
  );
};
