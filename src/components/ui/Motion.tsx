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
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true });
  return (
    <strong ref={ref} data-roll={visible}>
      {Array.from(value, (char, index) =>
        /[0-9]/.test(char) ? (
          <span key={index} className="digit">
            <span style={{ animationDelay: index * 42 + "ms" }}>
              <i
                aria-hidden
                data-reel={Array.from(
                  { length: 6 },
                  (_, n) => (Number(char) + n + 4) % 10,
                ).join("\n")}
              />
              {char}
            </span>
          </span>
        ) : (
          char
        ),
      )}
    </strong>
  );
}
