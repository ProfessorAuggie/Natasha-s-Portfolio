"use client";
import { type ReactNode, useRef } from "react";
import { useInView } from "framer-motion";

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  return (
    <div ref={ref} data-revealed={visible}>
      {children}
    </div>
  );
}

export function CountUp({ value }: { value: string }) {
  return <strong data-countup={value}>{value}</strong>;
}
