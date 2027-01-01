import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import Container from "@/components/Container";
import ContentHeader from "@/components/ContentHeader";
import LangBadge from "@/components/LangBadge";
import Notice from "@/components/Notice";
import Prose from "@/components/Prose";
import {
  getPost,
  getPostSummaries,
  getPostSummary,
  type PostSummary,
} from "@/content";
import { buildMetadata } from "@/lib/metadata";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

// Só os posts de /markdown/posts existem; qualquer outro caminho é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSummaries().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostSummary(slug);
  if (!post) notFound();

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/${post.slug}`,
  });
}

function AdjacentPost({
  label,
  post,
  align = "left",
}: {
  label: string;
  post: PostSummary;
  align?: "left" | "right";
}) {
  return (
    <Link
      href={`/${post.slug}`}
      lang="pt-BR"
      className={`block min-w-0 flex-[1_1_280px] rounded-md border border-line-soft bg-surface px-6 py-5 transition-colors hover:border-accent ${
        align === "right" ? "sm:text-right" : ""
      }`}
    >
      <span
        lang="en"
        className="block font-mono text-xs uppercase tracking-[0.06em] text-muted"
      >
        {label}
      </span>
      <span className="mt-1.5 block font-semibold">{post.title}</span>
    </Link>
  );
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  // Lista ordenada do mais novo para o mais antigo.
  const all = getPostSummaries();
  const index = all.findIndex((item) => item.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : null;
  const older = index >= 0 && index < all.length - 1 ? all[index + 1] : null;

  return (
    <Container as="article" className="pt-10 sm:pt-12">
      <BackLink href="/blog">All posts</BackLink>
      <ContentHeader
        lang="pt-BR"
        title={post.title}
        description={post.description}
        meta={
          <>
            <span>{post.dateFormatted}</span>
            {post.category && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-accent">{post.category}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
            <LangBadge>PT-BR</LangBadge>
          </>
        }
      />
      <Notice lang="pt-BR" className="mb-8">
        Este post está em português (pt-BR).
      </Notice>
      <Prose html={post.content} lang="pt-BR" />
      {(newer || older) && (
        <nav
          aria-label="More posts"
          className="mt-14 flex flex-wrap gap-4"
        >
          {newer && <AdjacentPost label="← Newer" post={newer} />}
          {older && <AdjacentPost label="Older →" post={older} align="right" />}
        </nav>
      )}
    </Container>
  );
}
