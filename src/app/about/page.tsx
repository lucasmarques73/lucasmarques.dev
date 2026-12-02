import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Prose from "@/components/Prose";
import { getPage, getPageSummary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getPageSummary("about");
  if (!page) notFound();

  return buildMetadata({ ...page, path: "/about" });
}

export default async function About() {
  const page = await getPage("about");
  if (!page) notFound();

  return <Prose html={page.content} />;
}
