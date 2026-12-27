"use client";
import { motion, useReducedMotion } from "framer-motion";
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <>
      <motion.div
        aria-hidden
        className="wipe"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: [0, 1, 0] }}
        transition={{ duration: reduced ? 0 : 0.65 }}
      />
      <div className="page-enter">{children}</div>
    </>
  );
}
