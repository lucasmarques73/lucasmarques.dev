import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeStringify from "rehype-stringify";
import rehypeHighlightCode from "./rehype-highlight";

/**
 * Pipeline Markdown -> HTML. Para mudar como o HTML sai (classes, links,
 * imagens, blocos de código), adicione ou ajuste um plugin rehype aqui.
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  const file = await remark()
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypeHighlightCode)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);

  return file.toString();
}
