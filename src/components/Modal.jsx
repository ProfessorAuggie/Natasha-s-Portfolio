import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, title, children, onClose, maxWidth = 'max-w-5xl' }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-2xl flex items-center justify-center p-4">
      <div className={`w-full ${maxWidth} bg-white/96 dark:bg-slate-950/96 border border-black/5 dark:border-white/10 shadow-2xl overflow-hidden rounded-[1.75rem]`}>
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-black/5 dark:border-white/10 bg-paper/85 dark:bg-slate-900/80">
          <div className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">{title}</div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-cobalt transition-colors" aria-label="Close modal">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
