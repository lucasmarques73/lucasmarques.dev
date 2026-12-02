import type { Metadata } from "next";
import Notice from "@/components/Notice";
import PostPreview from "@/components/PostPreview";
import { getPostSummaries } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Blog | Lucas Marques",
  description:
    "Software Engineer with experience in several programming languages, currently focused on the JavaScript ecosystem using React and Node.js.",
  path: "/blog",
});

export default function Blog() {
  const posts = getPostSummaries();

  return (
    <>
      <Notice className="m-2">
        Blog posts are currently published in Brazilian Portuguese (PT-BR).
      </Notice>
      {posts.map((post) => (
        <PostPreview key={post.slug} {...post} />
      ))}
    </>
  );
}
