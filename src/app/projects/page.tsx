import type { Metadata } from "next";
import ProjectPreview from "@/components/ProjectPreview";
import { getProjectSummaries } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Projetos | Lucas Marques",
  description:
    "Desenvolvedor de Software com conhecimento em diversas linguagens de programação, atualmente com foco no ecossistema Javascript utilizando React e NodeJS.",
  path: "/projects",
});

export default function Projects() {
  const projects = getProjectSummaries();

  return (
    <>
      {projects.map((project) => (
        <ProjectPreview key={project.slug} {...project} />
      ))}
    </>
  );
}
