import React from 'react';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const colorMap = {
  cobalt: 'bg-toon-blue text-white border-toon-dark',
  rose: 'bg-toon-pink text-white border-toon-dark',
  fuchsia: 'bg-toon-purple text-white border-toon-dark',
  indigo: 'bg-toon-blue text-white border-toon-dark',
  emerald: 'bg-toon-green text-toon-dark border-toon-dark',
  yellow: 'bg-toon-yellow text-toon-dark border-toon-dark',
  slate: 'bg-toon-orange text-white border-toon-dark',
};

export default function TimelineItem({ item, index, active, onClick }) {
  // Stagger rotation of cards to look hand-drawn and playful
  const rotateClass = index % 2 === 0 ? 'transform rotate-1' : 'transform -rotate-1';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.215, 0.61, 0.355, 1] }}
      className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <div className={`flex items-center justify-center w-12 h-12 rounded-full border-4 border-toon-dark dark:border-white shrink-0 md:order-1 z-10 group-hover:scale-110 transition-all duration-300 shadow-comic ${colorMap[item.color] || colorMap.cobalt}`}>
        {index === 0 ? <Briefcase className="w-5 h-5" /> : <span className="text-xs font-black">{item.year}</span>}
      </div>
      <div
        className={`interactive-element w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white dark:bg-toon-dark p-6 md:p-8 rounded-3xl border-comic shadow-comic transition-all duration-300 card-comic ${rotateClass} ${
          active
            ? 'bg-toon-yellow/10 dark:bg-toon-purple/10 border-comic shadow-comic-lg -translate-y-2'
            : ''
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
          <div>
            <h3 className="text-xl md:text-2xl font-heading text-toon-dark dark:text-white transition-colors duration-300">{item.role}</h3>
            <span className="text-base font-extrabold text-toon-pink dark:text-toon-yellow">· {item.company}</span>
          </div>
          <div className="bg-white dark:bg-toon-dark px-3 py-1.5 border-2 border-toon-dark dark:border-white rounded-xl text-xs font-black text-toon-dark dark:text-white whitespace-nowrap self-start sm:self-auto shadow-comic-hover">
            {item.timeline || item.year} <span className="ml-1 text-toon-pink dark:text-toon-yellow">· {item.duration}</span>
          </div>
        </div>
        <p className="text-toon-dark dark:text-slate-200 font-bold text-base leading-relaxed">{item.body}</p>
      </div>
    </motion.div>
  );
}

