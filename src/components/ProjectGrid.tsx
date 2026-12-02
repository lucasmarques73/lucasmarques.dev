import type { ProjectSummary } from "@/content";
import ProjectCard from "./ProjectCard";

type ProjectGridProps = {
  projects: ProjectSummary[];
  /** Carrega as imagens da primeira linha com prioridade (grade no topo da página). */
  priority?: boolean;
};

/** Grade de cartões de projeto (home e /projects): uma ou duas colunas. */
export default function ProjectGrid({
  projects,
  priority = false,
}: ProjectGridProps) {
  return (
    <div className="mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-2">
      {projects.map((project, i) => (
        <ProjectCard
          key={project.slug}
          project={project}
          priority={priority && i < 2}
        />
      ))}
    </div>
  );
}
