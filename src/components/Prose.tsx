/**
 * Renderiza o HTML gerado a partir de Markdown (ver src/content/markdown.ts).
 * Componente de servidor: o realce de código já vem pronto do build.
 * A aparência do texto vem dos tokens --color-prose-* em globals.css.
 */
type ProseProps = {
  html: string;
};

export default function Prose({ html }: ProseProps) {
  return (
    <article className="prose max-w-none [&_img]:my-0">
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
