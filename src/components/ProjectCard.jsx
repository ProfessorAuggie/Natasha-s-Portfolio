import React from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, reverse = false, onOpen }) {
  const isDirectDocumentLink = /\.(pptx?|pdf)$/i.test(project.href);
  const isNykaa = project.title.toLowerCase().includes('divine') || project.title.toLowerCase().includes('nykaa');

  // Determine floating comic star graphic details
  const floatingBadge = isNykaa ? (
    <div className="absolute top-4 right-4 bg-toon-yellow border-comic rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-comic transform rotate-12 z-10 font-heading text-lg text-toon-dark">
      <span>3X</span>
      <span className="text-xs">ROI</span>
    </div>
  ) : (
    <div className="absolute top-4 right-4 bg-toon-green border-comic rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-comic transform -rotate-12 z-10 font-heading text-sm text-toon-dark leading-tight text-center">
      <span>+200%</span>
      <span className="text-[10px]">LEADS</span>
    </div>
  );

  const borderLayout = reverse
    ? 'md:border-l-4 md:border-r-0 border-b-4 md:border-b-0 border-toon-dark dark:border-white'
    : 'md:border-r-4 md:border-l-0 border-b-4 md:border-b-0 border-toon-dark dark:border-white';

  const bgContainer = isNykaa ? 'bg-toon-pink' : 'bg-toon-blue';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
      className="group relative overflow-hidden bg-white dark:bg-toon-dark border-comic rounded-3xl shadow-comic transition-all duration-300 card-comic"
    >
      <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
        <div className={`w-full md:w-5/12 relative min-h-[300px] sm:min-h-[400px] overflow-hidden flex items-center justify-center ${bgContainer} ${borderLayout}`}>
          <img
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-full absolute inset-0 grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent group-hover:from-black/60 transition-all duration-700" />
          {floatingBadge}
        </div>
        
        <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-12 flex flex-col justify-center relative z-10">
          <div className="absolute -top-4 left-8 bg-toon-dark dark:bg-white text-white dark:text-toon-dark font-heading text-sm px-4 py-1.5 rounded-full border-2 border-white dark:border-toon-dark shadow-comic-hover">
            {project.category}
          </div>
          
          <h3 className="text-3xl md:text-4xl font-heading text-toon-dark dark:text-white mb-6 mt-4 tracking-wide group-hover:text-toon-pink dark:group-hover:text-toon-yellow transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-toon-dark dark:text-slate-200 font-bold text-lg mb-8 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-white dark:bg-toon-dark text-toon-dark dark:text-white border-2 border-toon-dark dark:border-white rounded-xl text-xs font-black shadow-comic-hover"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            {isNykaa ? (
              <button
                onClick={onOpen}
                className="flex-1 py-3 text-center bg-white dark:bg-toon-dark text-toon-dark dark:text-white border-comic rounded-xl font-heading text-xl shadow-comic btn-comic hover:bg-toon-yellow dark:hover:bg-toon-pink flex items-center justify-center"
              >
                {project.cta} <i className="fas fa-book-open ml-2"></i>
              </button>
            ) : (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 text-center bg-white dark:bg-toon-dark text-toon-dark dark:text-white border-comic rounded-xl font-heading text-xl shadow-comic btn-comic hover:bg-toon-yellow dark:hover:bg-toon-pink flex items-center justify-center"
              >
                {project.cta} <i className="fas fa-book-open ml-2"></i>
              </a>
            )}
            {project.secondaryHref ? (
              <a
                href={project.secondaryHref}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 text-center bg-toon-pink text-white border-comic rounded-xl font-heading text-xl shadow-comic btn-comic hover:bg-toon-yellow flex items-center justify-center"
              >
                Instagram <i className="fab fa-instagram ml-2 text-white"></i>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

