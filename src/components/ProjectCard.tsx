import Image from "next/image";
import Link from "next/link";
import type { ProjectSummary } from "@/content";

/**
 * Cartão de projeto (home e /projects). Só a imagem se mexe no hover.
 * Projetos sem screenshot (featured = false) mostram o logo centralizado.
 */
export default function ProjectCard({
  project,
  priority = false,
}: {
  project: ProjectSummary;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card group block min-w-0"
    >
      <div className="shot relative aspect-[3/2] overflow-hidden rounded-md border border-line-soft bg-surface-alt transition-shadow group-hover:shadow-lg">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 560px, 100vw"
          className={project.featured ? "object-cover" : "object-contain p-16"}
        />
      </div>
      <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.02em] sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-2 text-muted">{project.description}</p>
      <p className="mt-3.5 font-mono text-[13px] text-accent">
        Read the story{" "}
        <span className="inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </p>
    </Link>
  );
}
