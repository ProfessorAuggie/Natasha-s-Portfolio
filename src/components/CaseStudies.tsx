import React from "react";
import { caseStudies } from "../caseStudies";

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
      aria-labelledby="case-study-title"
    >
      <p className="text-sm font-bold uppercase tracking-widest text-toon-pink">
        Strategy in action
      </p>
      <h2
        id="case-study-title"
        className="font-heading text-5xl md:text-7xl mb-8"
      >
        Case studies.
      </h2>
      <div className="grid gap-4">
        {caseStudies.map((study) => (
          <details
            key={study.slug}
            id={"case-" + study.slug}
            className="group border-t border-current"
          >
            <summary className="cursor-pointer py-6">
              <span className="text-xs font-bold uppercase tracking-widest">
                {study.category} / {study.brand}
              </span>
              <span className="block font-heading text-3xl mt-2">
                {study.title}
              </span>
            </summary>
            <div className="border-t border-toon-dark/20 dark:border-white/20 p-6 grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold mb-2">The brief</h3>
                <p>{study.context}</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Strategy</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {study.approach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-2">
                  {study.slug === "nykaa" ? "Concept deliverables" : "Results"}
                </h3>
                <p>{study.outcome}</p>
              </div>
            </div>
            <a
              href={`/work/${study.slug}`}
              className="inline-block mx-6 mb-6 font-bold underline"
            >
              Explore case study
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}
