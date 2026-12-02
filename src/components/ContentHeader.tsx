type ContentHeaderProps = {
  title: string;
  description: string;
  /** Linha pequena acima do título (data e tempo de leitura, por exemplo). */
  meta?: string;
};

/** Cabeçalho das páginas de post e de projeto. */
export default function ContentHeader({
  title,
  description,
  meta,
}: ContentHeaderProps) {
  return (
    <div className="mb-14">
      {meta && <p className="text-sm text-muted">{meta}</p>}
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-2xl mt-2">{description}</p>
    </div>
  );
}
