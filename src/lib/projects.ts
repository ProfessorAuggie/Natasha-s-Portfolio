import { dossiers, projectOrder } from "@/data";

export type Project = (typeof dossiers)[number];

const projectsBySlug = new Map<string, Project>(
  dossiers.map((project) => [project.slug, project]),
);

export function findProject(slug: string) {
  return projectsBySlug.get(slug);
}

export const orderedProjects = projectOrder.map((slug) => {
  const project = findProject(slug);
  if (!project) throw new Error("Unknown project in projectOrder: " + slug);
  return project;
});
