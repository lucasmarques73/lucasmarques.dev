import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { getPage, getPageSummary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getPageSummary("404");

  return buildMetadata({
    title: page?.title ?? "Content Not Found",
    description: page?.description ?? "It looks like this page does not exist.",
    path: "/",
  });
}

export default async function NotFound() {
  const page = await getPage("404");

  return <Prose html={page?.content ?? ""} />;
}
