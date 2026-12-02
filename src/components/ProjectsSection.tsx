import Link from "next/link";
import type { ProjectSummary } from "@/content";
import Container from "./Container";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

export default function ProjectsSection({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  return (
    <Container size="wide" as="section" className="pb-6 pt-16 sm:pt-24">
      <div id="projects" className="scroll-mt-8">
        <SectionHeading eyebrow="Projects" title="Things I build on my own time">
          Small products I design, build and run end to end. Open one to read how
          it was made.
        </SectionHeading>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-10">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
        <p className="mt-10">
          <Link
            href="/projects"
            className="font-mono text-[13px] text-accent hover:underline"
          >
            All projects →
          </Link>
        </p>
      </div>
    </Container>
  );
}
