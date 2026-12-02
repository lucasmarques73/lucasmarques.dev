/** Tipos dos conteúdos em /markdown. "Summary" não carrega HTML. */

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  /** ISO 8601, ou null se o frontmatter não tem data. */
  date: string | null;
  dateFormatted: string | null;
  readingTime: string;
  category: string | null;
  tags: string[];
  image: string | null;
};

export type Post = PostSummary & { content: string };

export type ProjectSummary = {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string | null;
  category: string | null;
  /** Tem screenshot própria e aparece na home. */
  featured: boolean;
};

export type Project = ProjectSummary & { content: string };

export type PageSummary = {
  slug: string;
  title: string;
  description: string;
};

export type Page = PageSummary & { content: string };
