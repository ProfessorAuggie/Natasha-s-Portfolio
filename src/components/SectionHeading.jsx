import React from 'react';

export default function SectionHeading({ eyebrow, title }) {
  return (
    <div className="reveal mb-10 md:mb-12 flex flex-col gap-3">
      <div className="inline-flex items-center gap-3">
        <span className="w-14 h-px bg-cobalt" />
        <span className="text-[10px] font-black uppercase tracking-[0.45em] text-cobalt">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white max-w-3xl">{title}</h2>
    </div>
  );
}
