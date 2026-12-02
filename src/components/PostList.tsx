"use client";

import Link from "next/link";
import { useState } from "react";
import type { PostSummary } from "@/content";
import LangBadge from "./LangBadge";

const ALL = "all";

type PostListProps = {
  posts: PostSummary[];
  categories: string[];
};

/** Lista de posts com filtro por categoria (filtra no navegador). */
export default function PostList({ posts, categories }: PostListProps) {
  const [active, setActive] = useState(ALL);
  const visible = posts.filter(
    (post) => active === ALL || post.category === active
  );

  return (
    <div>
      <div className="mb-4 mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {[ALL, ...categories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-[13px] transition-colors ${
              active === category
                ? "border-accent bg-accent text-inverse"
                : "border-line bg-surface text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className="mt-4 border-b border-line-soft">
        {visible.map((post) => (
          <li key={post.slug} className="border-t border-line-soft">
            <Link href={`/${post.slug}`} className="group block py-7">
              <p className="flex flex-wrap items-center gap-2 font-mono text-[13px] text-muted">
                <span>{post.dateFormatted}</span>
                {post.category && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-accent">{post.category}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <LangBadge>PT-BR</LangBadge>
              </p>
              <h2
                lang="pt-BR"
                className="mt-1.5 text-[22px] font-semibold leading-tight tracking-[-0.015em] transition-colors group-hover:text-accent"
              >
                {post.title}
              </h2>
              <p lang="pt-BR" className="mt-2.5 max-w-[640px] text-muted">
                {post.description}
              </p>
              <p className="mt-3.5 font-mono text-[13px] text-accent">
                {post.tags.length > 0 && <>{post.tags.join(" · ")} &nbsp; </>}
                Read post{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
