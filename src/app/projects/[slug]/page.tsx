import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import Container from "@/components/Container";
import ContentHeader from "@/components/ContentHeader";
import Prose from "@/components/Prose";
import {
  getProject,
  getProjectSummaries,
  getProjectSummary,
} from "@/content";
import { buildMetadata } from "@/lib/metadata";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSummaries().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectSummary(slug);
  if (!project) notFound();

  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <Container as="article" className="pt-10 sm:pt-12">
      <BackLink href="/projects">All projects</BackLink>
      <ContentHeader
        title={project.title}
        description={project.description}
        meta={<span className="uppercase tracking-[0.08em] text-accent">Project</span>}
      />
      <Prose html={project.content} />
    </Container>
  );
}
