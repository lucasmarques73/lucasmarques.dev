import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import StackSection from "@/components/StackSection";
import { getProjectSummaries } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Senior Software Engineer",
  description:
    "Senior Software Engineer focused on backend, software architecture and AI. 8+ years building scalable cloud-native applications with Node.js, TypeScript and AWS.",
  path: "/",
});

export default function Home() {
  const projects = getProjectSummaries().filter((project) => project.featured);

  return (
    <>
      <Hero />
      <ExperienceSection />
      <ProjectsSection projects={projects} />
      <StackSection />
      <ContactSection />
    </>
  );
}
