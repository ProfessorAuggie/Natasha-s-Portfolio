"use client";

import { ArrowUpRight } from "lucide-react";
import { numberStrip, results } from "@/data";
import { CountUp } from "@/components/motion/Reveal";
import Comparison from "./Comparison";
import { ResultMark } from "./Ink";

export default function Impact() {
  return (
    <section id="impact" className="frame impact-strip" aria-label="Results">
      <h2 className="sr-only">Results</h2>
      <div className="stats-strip" data-count={numberStrip.length}>
        {numberStrip.map(({ value, label, slug, mark }) => (
          <a key={label} href={"/work/" + slug} className="stat-item">
            <div className="stat-top">
              <CountUp value={value} />
              <ResultMark kind={mark} />
            </div>
            <span className="stat-label">{label}</span>
          </a>
        ))}
      </div>
      <div className="impact-comparisons">
        {results.map((result) => (
          <div key={result.slug} className="impact-card">
            <a href={"/work/" + result.slug}>
              <span className="micro">
                {result.brand}
                <span>
                  Case study <ArrowUpRight size={16} aria-hidden />
                </span>
              </span>
            </a>
            <Comparison slug={result.slug} />
          </div>
        ))}
      </div>
    </section>
  );
}
