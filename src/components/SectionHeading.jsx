import React from 'react';

export default function SectionHeading({ eyebrow, title }) {
  return (
    <div className="reveal inline-flex items-center gap-3 mb-10 md:mb-12">
      <span className="w-14 h-px bg-cobalt" />
      <span className="text-[10px] font-black uppercase tracking-[0.45em] text-cobalt">{eyebrow}</span>
      <h2 className="sr-only">{title}</h2>
    </div>
  );
}
