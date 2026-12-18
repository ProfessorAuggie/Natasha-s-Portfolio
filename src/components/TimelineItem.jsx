import React, { useEffect, useState } from 'react';
import { Briefcase, ChevronDown, ExternalLink, Instagram, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const colorMap = {
  cobalt: 'bg-toon-blue text-toon-dark border-toon-dark',
  rose: 'bg-toon-pink text-white border-toon-dark',
  fuchsia: 'bg-toon-purple text-toon-dark border-toon-dark',
  indigo: 'bg-toon-blue text-toon-dark border-toon-dark',
  emerald: 'bg-toon-green text-toon-dark border-toon-dark',
  yellow: 'bg-toon-yellow text-toon-dark border-toon-dark',
  slate: 'bg-toon-orange text-toon-dark border-toon-dark',
};

export default function TimelineItem({ item, index, active, onClick }) {
  const rotateClass = index % 2 === 0 ? 'transform rotate-1' : 'transform -rotate-1';
  const hasProjects = item.projects && item.projects.length > 0;
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.05, ease: [0.215, 0.61, 0.355, 1] }}
        className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group cursor-pointer"
        onClick={onClick}
        onKeyDown={handleKeyDown}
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

          {item.contributions && item.contributions.length > 0 && (
            <div className="mt-5 pt-4 border-t-2 border-dashed border-toon-dark/30 dark:border-white/30">
              <h4 className="text-xs uppercase tracking-widest font-black text-toon-pink dark:text-toon-yellow mb-3">
                Key Contributions &amp; Achievements
              </h4>
              <ul className="space-y-2.5 text-sm leading-relaxed text-toon-dark dark:text-slate-200">
                {item.contributions.map((entry) => (
                  <li key={entry.title} className="flex items-start gap-2.5">
                    <span className="mt-2 w-2 h-2 rounded-full bg-toon-pink dark:bg-toon-yellow shrink-0" />
                    <span>
                      <strong className="font-extrabold text-toon-dark dark:text-white">{entry.title}:</strong>{' '}
                      <span className="font-bold">{entry.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Expand/collapse hint */}
          {hasProjects && (
            <div className="mt-3 flex items-center gap-1.5 text-toon-blue dark:text-toon-blue text-xs font-black uppercase tracking-wider select-none">
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${active ? 'rotate-180' : ''}`} />
              {active ? 'Hide Work' : 'View Work'}
            </div>
          )}

          {/* Expandable project panel */}
          <AnimatePresence>
            {active && hasProjects && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.45, ease: [0.215, 0.61, 0.355, 1] }}
                className="overflow-hidden"
              >
                {item.projects.map((proj) => (
                  <div key={proj.name} className="border-t-2 border-dashed border-toon-dark dark:border-white pt-4">

                    {/* Project header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div>
                        <p className="text-xs uppercase tracking-widest font-black text-toon-dark dark:text-toon-yellow mb-0.5">📁 Freelance Project</p>
                        <span className="font-heading text-lg text-toon-dark dark:text-white">{proj.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {proj.instagram && (
                          <a
                            href={proj.instagram}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1 text-xs font-black px-3 py-1.5 rounded-xl border-2 border-toon-pink text-toon-pink hover:bg-toon-pink hover:text-white transition-all"
                          >
                            <Instagram className="w-3.5 h-3.5" /> Instagram
                          </a>
                        )}
                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1 text-xs font-black px-3 py-1.5 rounded-xl border-2 border-toon-blue text-toon-blue hover:bg-toon-blue hover:text-white transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Visit Site
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-toon-dark dark:text-slate-300 font-bold text-sm leading-relaxed mb-4">{proj.detail}</p>

                    {/* Gallery grid */}
                    {proj.gallery && proj.gallery.length > 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {proj.gallery.map((img, i) => (
                          <motion.button
                            key={i}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={(e) => { e.stopPropagation(); setLightbox(img); }}
                            className="aspect-square overflow-hidden rounded-xl border-2 border-toon-dark dark:border-white shadow-comic-hover group relative"
                          >
                            <img
                              src={img}
                              alt={`${proj.name} work ${i + 1}`}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-toon-dark/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <ExternalLink className="w-5 h-5 text-white stroke-[2.5]" />
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox} alt="Orvana work" className="w-full max-h-[80vh] object-contain rounded-3xl border-comic shadow-comic-lg" />
              <button
                onClick={() => setLightbox(null)}
                aria-label="Close image preview"
                className="absolute -top-4 -right-4 w-10 h-10 bg-toon-yellow border-comic rounded-full flex items-center justify-center shadow-comic hover:bg-toon-pink hover:text-white transition-colors text-toon-dark"
              >
                <X className="w-5 h-5 stroke-[3]" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

