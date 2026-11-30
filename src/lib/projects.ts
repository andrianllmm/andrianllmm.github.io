import type { Project } from "@data/projects";

/** The published project an archived project continues as, if any. */
export function resolveSuccessor(
  project: Project,
  projects: Project[],
): Project | undefined {
  if (!project.supersededBy) return undefined;
  return projects.find((p) => p.id === project.supersededBy && !p.draft);
}

/** Splits published projects into active and archived, keeping their order. */
export function partitionArchived(projects: Project[]): {
  active: Project[];
  archived: Project[];
} {
  const published = projects.filter((p) => !p.draft);
  return {
    active: published.filter((p) => !p.archived),
    archived: published.filter((p) => p.archived),
  };
}
