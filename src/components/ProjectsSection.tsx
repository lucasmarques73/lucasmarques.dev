import Link from "next/link";
import type { ProjectSummary } from "@/content";
import ProjectGrid from "./ProjectGrid";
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
      <ProjectGrid projects={projects} />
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
