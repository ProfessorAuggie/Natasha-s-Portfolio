import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
      className="mb-12 md:mb-16 flex flex-col items-center text-center gap-4"
    >
      <div className="inline-block bg-white dark:bg-toon-dark border-comic px-5 py-2 rounded-xl transform -rotate-1 shadow-comic hover:rotate-1 transition-transform duration-300">
        <span className="text-sm font-extrabold uppercase tracking-widest text-toon-dark dark:text-toon-yellow">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-toon-dark dark:text-white max-w-3xl leading-tight">
        {title}
      </h2>
    </motion.div>
  );
}


