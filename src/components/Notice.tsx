import type { ReactNode } from "react";

type NoticeProps = {
  children: ReactNode;
  className?: string;
  /** Idioma do texto do aviso, quando diferente do site. */
  lang?: string;
};

/** Faixa de aviso (ex.: idioma do conteúdo). Cores vêm dos tokens notice-*. */
export default function Notice({
  children,
  className = "",
  lang,
}: NoticeProps) {
  return (
    <div
      lang={lang}
      className={`rounded border border-notice-border bg-notice-bg px-3 py-2 text-[15px] text-notice-fg ${className}`}
    >
      {children}
    </div>
  );
}
