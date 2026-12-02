import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPostSummaries, getProjectSummaries } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/blog", "/projects", "/about"];
  const posts = getPostSummaries().map((post) => `/${post.slug}`);
  const projects = getProjectSummaries().map(
    (project) => `/projects/${project.slug}`
  );

  return [...pages, ...posts, ...projects].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "daily",
    priority: 0.7,
  }));
}
