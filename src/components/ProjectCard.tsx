import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({
  project,
  reverse = false,
  onOpen,
}: {
  project: (typeof import("../data").projects)[number];
  reverse?: boolean;
  onOpen: () => void;
}) {
  const isNykaa = /divine|nykaa/i.test(project.title);
  return (
    <article className="group grid md:grid-cols-2 border border-toon-dark dark:border-white bg-white dark:bg-toon-dark overflow-hidden">
      <div
        className={`relative min-w-0 bg-toon-light ${reverse ? "md:order-2" : ""}`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full aspect-[4/3] object-contain"
        />
        <span className="absolute top-4 left-4 bg-toon-dark text-white px-3 py-2 text-xs font-bold uppercase tracking-widest">
          {isNykaa ? "Concept project" : "Fashion marketing"}
        </span>
      </div>
      <div className="p-6 md:p-10 flex flex-col justify-center">
        <p className="editorial-kicker">{project.category}</p>
        <h3 className="font-heading text-4xl md:text-6xl leading-none mb-5">
          {project.title}
        </h3>
        <p className="text-base md:text-lg leading-relaxed mb-6">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-current rounded-full px-3 py-1 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={isNykaa ? "/work/nykaa" : "/work/orvana"}
            className="editorial-cta bg-toon-pink text-white"
          >
            Case study <ArrowUpRight size={18} />
          </a>
          {isNykaa ? (
            <button
              type="button"
              onClick={onOpen}
              className="underline font-bold"
            >
              View pitch deck
            </button>
          ) : (
            project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="underline font-bold"
              >
                Visit website
              </a>
            )
          )}
          {project.secondaryHref && (
            <a
              href={project.secondaryHref}
              target="_blank"
              rel="noreferrer"
              className="underline font-bold"
            >
              Instagram
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
