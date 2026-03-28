import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ServiceCard = ({ title, description }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[18rem] w-full rounded-[1.5rem] glass glass-hover transition-all duration-300 group overflow-hidden"
    >
      <div
        style={{
          transform: "translateZ(60px)",
          transformStyle: "preserve-3d",
        }}
        className="absolute inset-5 grid place-content-center border border-white/5 rounded-xl bg-white/2 backdrop-blur-md shadow-xl group-hover:bg-brand/10 group-hover:border-brand/20 transition-all duration-700"
      >
        <h3 className="text-2xl font-black uppercase tracking-tighter mb-3 text-white group-hover:scale-105 transition-transform duration-500">{title}</h3>
        <p className="text-gray-400 text-center px-4 text-sm font-light tracking-wide leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export const Services = () => {
  const services = [
    { title: "Branding", description: "Identity that stands out." },
    { title: "Content", description: "Stories that resonate." },
    { title: "Campaigns", description: "Impact that scales." },
    { title: "Strategy", description: "Path to clarity." },
  ];

  return (
    <section id="services" className="py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto mb-20 text-center overflow-hidden flex flex-col items-center">
        <motion.h2 
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ margin: "0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-large font-black uppercase tracking-tighter mb-4"
        >
          Expertise
        </motion.h2>
        <div className="w-24 h-1 bg-brand rounded-full" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto place-items-center">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-100px" }}
            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1], delay: i * 0.15 }}

            className="w-full"
          >
            <ServiceCard title={s.title} description={s.description} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
