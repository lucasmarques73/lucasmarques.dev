/**
 * Renderiza o HTML gerado a partir de Markdown (ver src/content/markdown.ts).
 * Componente de servidor: o realce de código já vem pronto do build.
 * A aparência do texto vem dos tokens --color-prose-* em globals.css.
 */
type ProseProps = {
  html: string;
  /** Idioma do conteúdo, quando diferente do site (ex.: "pt-BR" nos posts). */
  lang?: string;
};

export default function Prose({ html, lang }: ProseProps) {
  return (
    <article
      lang={lang}
      className="prose max-w-none text-[18px] [&_img]:my-0"
    >
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
