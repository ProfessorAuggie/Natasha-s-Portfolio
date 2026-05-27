import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-10 md:mb-12 flex flex-col gap-3"
    >
      <div className="inline-flex items-center gap-3">
        <span className="w-14 h-px bg-cobalt dark:bg-indigo-400" />
        <span className="text-[10px] font-black uppercase tracking-[0.45em] text-cobalt dark:text-indigo-400">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white max-w-3xl">{title}</h2>
    </motion.div>
  );
}

