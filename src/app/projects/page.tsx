import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import ProjectCard from "@/components/ProjectCard";
import { getProjectSummaries } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Small products I design, build and run end to end: Goal Tracker, Planning Poker Cards, Ask a Feedback and more.",
  path: "/projects",
});

export default function Projects() {
  const projects = getProjectSummaries();

  return (
    <Container size="wide" as="section" className="pt-10 sm:pt-14">
      <Eyebrow className="mb-4">Projects</Eyebrow>
      <h1 className="max-w-[640px] text-4xl font-semibold leading-[1.06] tracking-[-0.035em] [text-wrap:balance] sm:text-[52px]">
        Things I build on my own time
      </h1>
      <p className="mt-5 max-w-[560px] text-lg text-muted">
        Small products I design, build and run end to end.
      </p>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-10">
        {projects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </Container>
  );
}
