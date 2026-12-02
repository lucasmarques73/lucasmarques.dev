import Image from "next/image";
import type { ProjectSummary } from "@/content";
import CardLink from "./CardLink";

export default function ProjectPreview(project: ProjectSummary) {
  return (
    <CardLink
      href={`/projects/${project.slug}`}
      className="flex justify-around gap-5 flex-col sm:flex-row items-center"
    >
      <Image
        className="rounded-full w-28 h-28"
        src={project.image}
        alt={project.description}
        width={120}
        height={120}
      />
      <div className="flex flex-col items-center sm:items-start">
        <h2 className="mb-4 text-2xl">{project.title}</h2>
        <p className="text-subtle">{project.description}</p>
      </div>
    </CardLink>
  );
}
