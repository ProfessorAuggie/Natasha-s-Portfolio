import React from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, reverse = false, onOpen }) {
  const isDirectDocumentLink = /\.(pptx?|pdf)$/i.test(project.href);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
      className="group relative overflow-hidden border border-black/5 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md shadow-2xl transition-all duration-500 hover:shadow-glow dark:hover:shadow-[0_24px_55px_rgba(99,102,241,0.1)] rounded-[1.75rem]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cobalt/5 via-transparent to-transparent dark:from-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
        <div className="w-full md:w-5/12 relative min-h-[300px] sm:min-h-[400px] overflow-hidden bg-slate-100 dark:bg-slate-950 border-b md:border-b-0 md:border-r md:border-l-0 border-black/5 dark:border-white/10 flex items-center justify-center">
          <img
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-full absolute inset-0 grayscale-[65%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent group-hover:from-black/60 transition-all duration-700" />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 dark:bg-slate-900/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.35em] text-cobalt dark:text-indigo-400 shadow-lg backdrop-blur-md border border-black/5 dark:border-white/5 z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt dark:bg-indigo-400 animate-pulse" />
            {project.category}
          </div>
        </div>
        
        <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-12 flex flex-col justify-center relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-cobalt dark:bg-indigo-400" />
            <p className="uppercase tracking-[0.35em] text-xs font-black text-cobalt dark:text-indigo-400">{project.category}</p>
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white mb-6 tracking-tight group-hover:text-cobalt dark:group-hover:text-indigo-400 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-355 leading-relaxed mb-8 text-sm sm:text-base">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-paper dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-black border border-black/5 dark:border-white/10 hover:border-cobalt/20 dark:hover:border-indigo-400/20 transition-colors duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-6 items-center">
            {project.href.startsWith('http') || isDirectDocumentLink ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-cobalt dark:text-indigo-400 font-bold hover:text-cobaltDeep dark:hover:text-indigo-300 transition-colors group/link"
              >
                {project.cta}{' '}
                <ArrowUpRight className="ml-1 w-5 h-5 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
              </a>
            ) : (
              <button
                onClick={onOpen}
                className="inline-flex items-center text-cobalt dark:text-indigo-400 font-bold hover:text-cobaltDeep dark:hover:text-indigo-300 transition-colors group/link"
              >
                {project.cta}{' '}
                <ArrowUpRight className="ml-1 w-5 h-5 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
              </button>
            )}
            {project.secondaryHref ? (
              <a
                href={project.secondaryHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-cobalt dark:text-indigo-400 font-bold hover:text-cobaltDeep dark:hover:text-indigo-300 transition-colors group/link"
              >
                Instagram{' '}
                <Instagram className="ml-1.5 w-4 h-4 transform group-hover/link:scale-110 transition-transform duration-300" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

