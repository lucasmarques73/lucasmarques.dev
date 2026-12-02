import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import LangBadge from "@/components/LangBadge";
import Notice from "@/components/Notice";
import PostList from "@/components/PostList";
import { getPostSummaries } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Short write-ups of things I learn and solve at work: code, tests and infrastructure. Posts are written in Brazilian Portuguese.",
  path: "/blog",
});

export default function Blog() {
  const posts = getPostSummaries();
  const categories = Array.from(
    new Set(
      posts
        .map((post) => post.category)
        .filter((category): category is string => category !== null)
    )
  ).sort();

  return (
    <Container as="section" className="pt-10 sm:pt-14">
      <Eyebrow className="mb-4">Blog</Eyebrow>
      <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.035em] [text-wrap:balance] sm:text-[52px]">
        Notes on code, tests and infrastructure
      </h1>
      <p className="mt-5 max-w-[600px] text-lg text-muted">
        Short write-ups of things I learn and solve at work.
      </p>
      <Notice lang="pt-BR" className="mt-6 inline-block">
        <LangBadge>PT-BR</LangBadge>
        &nbsp; Todos os posts são escritos em português.
      </Notice>
      <PostList posts={posts} categories={categories} />
    </Container>
  );
}
