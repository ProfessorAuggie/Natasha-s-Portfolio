"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { dossiers, projectCovers, projectOrder, results } from "@/data";
export default function ProjectGrid() {
  const [filter, set] = useState("All");
  const items = projectOrder
    .map((slug) => dossiers.find((x) => x.slug === slug)!)
    .filter((x) => filter === "All" || x.group === filter);
  return (
    <div id="case-studies">
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", ...new Set(dossiers.map((x) => x.group))].map((x) => (
          <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {items.length} projects
      </p>
      <div className="project-grid">
        {items.map(({ slug, brand, category, title }) => (
          <article key={slug} id={"case-" + slug}>
            <a href={"/work/" + slug}>
              <div className={"cover cover-" + slug} aria-hidden="true">
                {slug === "grafiti" ? (
                  <div>
                    <small>r/AskStatistics</small>
                    <strong>
                      {
                        results.find((result) => result.slug === "grafiti")
                          ?.display
                      }
                    </strong>
                    <span>Organic views across two posts</span>
                  </div>
                ) : (
                  projectCovers[slug].map((src) => (
                    <Image
                      width={320}
                      height={320}
                      sizes="(max-width: 650px) 40vw, (max-width: 960px) 21vw, (max-width: 1500px) 19vw, 280px"
                      key={src}
                      src={src}
                      loading="lazy"
                      alt=""
                    />
                  ))
                )}
              </div>
              <div className="project-caption">
                <small>{category}</small>
                <h3>
                  {brand}
                  <ArrowUpRight aria-hidden="true" />
                </h3>
                <p>{title}</p>
              </div>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
