import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projectCovers } from "@/data";
import { orderedProjects, type Project } from "@/lib/projects";

function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const { slug, brand, category, title } = project;
  return (
    <article id={"case-" + slug}>
      <Link href={"/work/" + slug}>
        <div className={"cover cover-" + slug}>
          <Image
            src={projectCovers[slug]}
            alt=""
            fill
            sizes={
              compact
                ? "112px"
                : "(max-width: 759px) 90vw, (max-width: 959px) 40vw, (max-width: 1422px) 29vw, 410px"
            }
          />
        </div>
        <div className="project-caption">
          <small>{category}</small>
          <h3>
            {brand}
            <ArrowUpRight aria-hidden />
          </h3>
          <p>{title}</p>
        </div>
      </Link>
    </article>
  );
}

export default function ProjectGrid() {
  const featured = orderedProjects.slice(0, 3);
  const more = orderedProjects.slice(3);
  return (
    <div id="case-studies">
      <div className="project-grid">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      {more.length > 0 && (
        <details className="more-projects">
          <summary>
            More projects <ChevronDown aria-hidden />
          </summary>
          <div className="project-grid">
            {more.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
