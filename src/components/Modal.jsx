import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Modal({ open, title, children, onClose, maxWidth = 'max-w-5xl' }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
            className={`w-full ${maxWidth} bg-white/96 dark:bg-slate-950/96 border border-black/5 dark:border-white/10 shadow-2xl overflow-hidden relative rounded-[1.75rem]`}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-black/5 dark:border-white/10 bg-paper/85 dark:bg-slate-900/80">
              <div className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">{title}</div>
              <button
                onClick={onClose}
                className="p-2 text-slate-500 hover:text-cobalt dark:hover:text-indigo-400 hover:rotate-90 transition-all duration-300 rounded-full hover:bg-black/5 dark:hover:bg-white/5"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 max-h-[80vh] overflow-y-auto">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

