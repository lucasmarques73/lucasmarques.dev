import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentHeader from "@/components/ContentHeader";
import Prose from "@/components/Prose";
import {
  getProject,
  getProjectSummaries,
  getProjectSummary,
} from "@/content";
import { buildMetadata } from "@/lib/metadata";

type ProjectPageProps = {
  params: { slug: string };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSummaries().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProjectSummary(params.slug);
  if (!project) notFound();

  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);
  if (!project) notFound();

  return (
    <>
      <ContentHeader title={project.title} description={project.description} />
      <Prose html={project.content} />
    </>
  );
}
