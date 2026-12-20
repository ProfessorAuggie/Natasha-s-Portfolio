import React, { useState } from "react";
import ProjectCard from "./ProjectCard";

export default function ProjectShowcase({
  projects,
  onOpen,
}: {
  projects: typeof import("../data").projects;
  onOpen: () => void;
}) {
  const [filter, setFilter] = useState("All");
  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];
  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);
  return (
    <>
      <div
        className="flex flex-wrap gap-3 mb-10"
        role="group"
        aria-label="Filter projects"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={`px-5 py-2 rounded-full border-2 border-toon-dark dark:border-white font-bold ${filter === category ? "bg-toon-dark text-white dark:bg-white dark:text-toon-dark" : "bg-white text-toon-dark dark:bg-toon-dark dark:text-white"}`}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} projects shown
      </p>
      <div className="space-y-12">
        {visible.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            reverse={index % 2 === 1}
            onOpen={onOpen}
          />
        ))}
      </div>
    </>
  );
}
