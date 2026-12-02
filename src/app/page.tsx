import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Prose from "@/components/Prose";
import { getPage, getPageSummary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getPageSummary("home");
  if (!page) notFound();

  return buildMetadata({ ...page, path: "/" });
}

export default async function Home() {
  const page = await getPage("home");
  if (!page) notFound();

  return <Prose html={page.content} />;
}
