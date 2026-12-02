/** Selo de idioma do conteúdo (os posts estão em português). */
export default function LangBadge({ children }: { children: string }) {
  return (
    <span className="rounded-[3px] border border-line bg-surface px-1.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
