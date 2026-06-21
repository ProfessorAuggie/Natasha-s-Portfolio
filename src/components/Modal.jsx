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
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className={`w-full ${maxWidth} bg-white dark:bg-toon-dark border-comic shadow-comic-lg overflow-hidden relative rounded-3xl`}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b-4 border-toon-dark dark:border-white bg-toon-yellow text-toon-dark">
              <div className="font-heading text-lg sm:text-xl md:text-2xl tracking-wide">{title}</div>
              <button
                onClick={onClose}
                className="p-2 text-toon-dark hover:text-toon-pink hover:rotate-90 transition-all duration-300 rounded-full hover:bg-black/10 flex items-center justify-center"
                aria-label="Close modal"
              >
                <X className="w-6 h-6 stroke-[3]" />
              </button>
            </div>
            <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto bg-white dark:bg-toon-dark text-toon-dark dark:text-white font-body font-bold text-lg leading-relaxed">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


