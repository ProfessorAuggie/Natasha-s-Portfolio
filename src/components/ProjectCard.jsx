import React from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';

export default function ProjectCard({ project, reverse = false, onOpen }) {
  return (
    <div className="reveal group relative overflow-hidden border border-black/5 dark:border-white/10 bg-white/80 dark:bg-slate-950/75 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
      <div className="absolute inset-0 bg-gradient-to-br from-cobalt/10 via-transparent to-ink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
        <div className="w-full md:w-5/12 relative min-h-[280px] sm:min-h-[380px] overflow-hidden bg-paper border-b md:border-b-0 md:border-r md:border-l-0 border-black/5 dark:border-white/10 flex items-center justify-center group/img">
          <img src={project.image} alt={project.title} className="object-cover w-full h-full absolute inset-0 grayscale-[65%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.35em] text-cobalt shadow-lg backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
            {project.category}
          </div>
          <div className="relative z-10 text-white text-center px-4">
            <p className="text-[10px] uppercase tracking-[0.4em] font-black mb-3 text-white/80">Selected Case Study</p>
            <h4 className="font-display text-2xl sm:text-3xl font-black tracking-tight">{project.title}</h4>
          </div>
        </div>
        <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-12 flex flex-col justify-center relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-cobalt" />
            <p className="uppercase tracking-[0.35em] text-xs font-black text-cobalt">{project.category}</p>
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white mb-6 tracking-tight">{project.title}</h3>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-paper text-slate-700 dark:text-slate-200 rounded-none text-xs font-black border border-black/5 dark:border-white/10">{tag}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-6 items-center">
            {project.href.startsWith('http') ? (
              <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex items-center text-cobalt font-bold hover:text-cobaltDeep transition-colors">
                {project.cta} <ArrowUpRight className="ml-1 w-5 h-5" />
              </a>
            ) : (
              <button onClick={onOpen} className="inline-flex items-center text-cobalt font-bold hover:text-cobaltDeep transition-colors">
                {project.cta} <ArrowUpRight className="ml-1 w-5 h-5" />
              </button>
            )}
            {project.secondaryHref ? (
              <a href={project.secondaryHref} target="_blank" rel="noreferrer" className="inline-flex items-center text-cobalt font-bold hover:text-cobaltDeep transition-colors">
                Instagram <Instagram className="ml-1.5 w-4 h-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
