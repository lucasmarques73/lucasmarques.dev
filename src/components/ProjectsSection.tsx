import Link from "next/link";
import type { ProjectSummary } from "@/content";
import ProjectCard from "./ProjectCard";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export default function ProjectsSection({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  return (
    <Section id="projects" tone="raised">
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
    </Section>
  );
}
