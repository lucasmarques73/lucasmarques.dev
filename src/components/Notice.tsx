import type { ReactNode } from "react";

type NoticeProps = {
  children: ReactNode;
  className?: string;
};

/** Faixa de aviso (ex.: idioma do conteúdo). Cores vêm dos tokens notice-*. */
export default function Notice({ children, className = "" }: NoticeProps) {
  return (
    <div
      className={`border border-notice-border bg-notice-bg text-notice-fg rounded-md p-4 ${className}`}
    >
      {children}
    </div>
  );
}
