import type { ReactNode } from "react";

type ContentHeaderProps = {
  title: string;
  description: string;
  /** Linha pequena acima do título (data, categoria, selo de idioma). */
  meta?: ReactNode;
  lang?: string;
};

/** Cabeçalho das páginas de post e de projeto. */
export default function ContentHeader({
  title,
  description,
  meta,
  lang,
}: ContentHeaderProps) {
  return (
    <header className="mb-10 mt-8">
      {meta && (
        <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[13px] text-muted">
          {meta}
        </div>
      )}
      <h1
        lang={lang}
        className="[text-wrap:balance] text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl"
      >
        {title}
      </h1>
      <p lang={lang} className="mt-5 text-xl leading-relaxed text-muted">
        {description}
      </p>
    </header>
  );
}
