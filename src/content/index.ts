import fs from "fs";
import { join } from "path";
import matter from "gray-matter";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { markdownToHtml } from "./markdown";
import type {
  Page,
  PageSummary,
  Post,
  PostSummary,
  Project,
  ProjectSummary,
} from "./types";

export type {
  Page,
  PageSummary,
  Post,
  PostSummary,
  Project,
  ProjectSummary,
} from "./types";

/**
 * Camada de conteúdo. Lê os arquivos de /markdown.
 *
 * - getXSummary / getXSummaries: só frontmatter, sem converter Markdown.
 * - getX: inclui o HTML (content). Use só na página do item.
 * - Item inexistente devolve null; a página decide chamar notFound().
 */

type Collection = "posts" | "projects" | "pages";

type Entry = { data: Record<string, unknown>; body: string };

const ROOT = join(process.cwd(), "markdown");

// Slugs vêm da URL: aceita só o formato dos nomes de arquivo do projeto.
const SAFE_SLUG = /^[a-z0-9-]+$/i;

function readEntry(collection: Collection, slug: string): Entry | null {
  if (!SAFE_SLUG.test(slug)) return null;

  const path = join(ROOT, collection, `${slug}.md`);
  if (!fs.existsSync(path)) return null;

  const { data, content } = matter(fs.readFileSync(path, "utf8"));
  return { data, body: content };
}

function listSlugs(collection: Collection): string[] {
  return fs
    .readdirSync(join(ROOT, collection))
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function optionalText(value: unknown): string | null {
  return typeof value === "string" && value ? value : null;
}

function parseDate(value: unknown): Date | null {
  if (!value) return null;
  const date = new Date(value as string | number | Date);
  return Number.isNaN(date.getTime()) ? null : date;
}

function byDateDesc<T extends { date: string | null }>(a: T, b: T): number {
  const timeA = a.date ? Date.parse(a.date) : 0;
  const timeB = b.date ? Date.parse(b.date) : 0;
  return timeB - timeA;
}

function readingTime(body: string): string {
  const minutes = Math.ceil(body.split(" ").length / 200);
  return `${minutes} min de leitura`;
}

// ---------- Posts ----------

function toPostSummary(slug: string, { data, body }: Entry): PostSummary {
  const date = parseDate(data.date);

  return {
    slug,
    title: text(data.title),
    description: text(data.description),
    date: date ? date.toISOString() : null,
    dateFormatted: date
      ? format(date, "dd 'de' MMMM 'de' yyyy", { locale: pt })
      : null,
    readingTime: readingTime(body),
    category: optionalText(data.category),
    tags: Array.isArray(data.tags) ? data.tags.filter(Boolean).map(String) : [],
    image: optionalText(data.image),
  };
}

export function getPostSummary(slug: string): PostSummary | null {
  const entry = readEntry("posts", slug);
  return entry ? toPostSummary(slug, entry) : null;
}

export function getPostSummaries(): PostSummary[] {
  return listSlugs("posts")
    .map((slug) => getPostSummary(slug))
    .filter((post): post is PostSummary => post !== null)
    .sort(byDateDesc);
}

export async function getPost(slug: string): Promise<Post | null> {
  const entry = readEntry("posts", slug);
  if (!entry) return null;

  return {
    ...toPostSummary(slug, entry),
    content: await markdownToHtml(entry.body),
  };
}

// ---------- Projects ----------

function toProjectSummary(slug: string, { data }: Entry): ProjectSummary {
  const date = parseDate(data.date);

  return {
    slug,
    title: text(data.title),
    description: text(data.description),
    image: text(data.image),
    date: date ? date.toISOString() : null,
    category: optionalText(data.category),
    featured: data.featured === true,
  };
}

export function getProjectSummary(slug: string): ProjectSummary | null {
  const entry = readEntry("projects", slug);
  return entry ? toProjectSummary(slug, entry) : null;
}

export function getProjectSummaries(): ProjectSummary[] {
  return listSlugs("projects")
    .map((slug) => getProjectSummary(slug))
    .filter((project): project is ProjectSummary => project !== null)
    .sort(byDateDesc);
}

export async function getProject(slug: string): Promise<Project | null> {
  const entry = readEntry("projects", slug);
  if (!entry) return null;

  return {
    ...toProjectSummary(slug, entry),
    content: await markdownToHtml(entry.body),
  };
}

// ---------- Pages (home, about, 404) ----------

function toPageSummary(slug: string, { data }: Entry): PageSummary {
  return {
    slug,
    title: text(data.title),
    description: text(data.description),
  };
}

export function getPageSummary(slug: string): PageSummary | null {
  const entry = readEntry("pages", slug);
  return entry ? toPageSummary(slug, entry) : null;
}

export async function getPage(slug: string): Promise<Page | null> {
  const entry = readEntry("pages", slug);
  if (!entry) return null;

  return {
    ...toPageSummary(slug, entry),
    content: await markdownToHtml(entry.body),
  };
}
