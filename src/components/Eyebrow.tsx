import type { ReactNode } from "react";

/** Rótulo pequeno em mono e caixa alta, acima de títulos. */
export default function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-[13px] uppercase tracking-[0.08em] text-accent ${className}`}
    >
      {children}
    </p>
  );
}
