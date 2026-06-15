import React from 'react';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const colorMap = {
  cobalt: 'bg-cobalt shadow-cobalt/30 text-white',
  rose: 'bg-rose-500 shadow-rose-500/30 text-white',
  fuchsia: 'bg-fuchsia-600 shadow-fuchsia-500/30 text-white',
  indigo: 'bg-indigo-600 shadow-indigo-500/30 text-white',
  emerald: 'bg-emerald-600 shadow-emerald-500/30 text-white',
  yellow: 'bg-yellow-500 shadow-yellow-500/30 text-white',
  slate: 'bg-slate-700 shadow-slate-500/30 text-white',
};

export default function TimelineItem({ item, index, active, onClick, onOpenProject }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: [0.215, 0.61, 0.355, 1] }}
      className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
    >
      <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-paper dark:border-slate-950 shrink-0 md:order-1 z-10 group-hover:scale-125 transition-all duration-300 ${colorMap[item.color] || colorMap.cobalt}`}>
        {index === 0 ? <Briefcase className="w-4 h-4" /> : <span className="text-[10px] font-black">{item.year}</span>}
      </div>

      <div
        className={`interactive-element w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] backdrop-blur-md p-6 md:p-8 rounded-[1.75rem] border transition-all duration-500 ${
          active
            ? 'bg-white/90 dark:bg-slate-900/90 border-cobalt/30 dark:border-indigo-500/30 shadow-glow dark:shadow-[0_20px_50px_rgba(99,102,241,0.15)] -translate-y-1.5'
            : 'bg-white/60 dark:bg-slate-900/50 border-black/5 dark:border-white/5 hover:shadow-glow hover:-translate-y-1 hover:bg-white/80 dark:hover:bg-slate-900/70 hover:border-black/10 dark:hover:border-white/10'
        }`}
        onClick={onClick}
        role="button"
        tabIndex={0}
      >
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white group-hover:text-cobalt dark:group-hover:text-indigo-400 transition-colors duration-300">{item.role}</h3>
            <span className="text-sm mt-1 inline-block font-bold text-cobalt dark:text-indigo-400">· {item.company}</span>
          </div>
          <div className="bg-paper dark:bg-slate-800/80 px-3 py-1.5 rounded-none text-xs font-black text-slate-500 dark:text-slate-400 whitespace-nowrap border border-black/5 dark:border-white/10 self-start md:self-auto">
            {item.year} <span className="ml-1 text-cobalt dark:text-indigo-400">· {item.duration}</span>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base">{item.body}</p>

        {item.projects && item.projects.length > 0 ? (
          <div className={`nested-projects mt-6 space-y-6 ${active ? 'open' : ''}`}>
            {item.projects.map((project, idx) => (
              <div key={`${project.title}-${idx}`} className="pl-4 border-l-2 border-cobalt/20">
                <ProjectCard project={project} reverse={idx % 2 === 1} onOpen={() => onOpenProject && onOpenProject(project)} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
