import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentHeader from "@/components/ContentHeader";
import Notice from "@/components/Notice";
import Prose from "@/components/Prose";
import { getPost, getPostSummaries, getPostSummary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

type PostPageProps = {
  params: { slug: string };
};

// Só os posts de /markdown/posts existem; qualquer outro caminho é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSummaries().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PostPageProps): Metadata {
  const post = getPostSummary(params.slug);
  if (!post) notFound();

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/${post.slug}`,
  });
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <ContentHeader
        title={post.title}
        description={post.description}
        meta={`${post.dateFormatted ?? ""} • ${post.readingTime}`}
      />
      <Notice className="mb-6">
        This post is available in Brazilian Portuguese (PT-BR).
      </Notice>
      <Prose html={post.content} />
    </>
  );
}
