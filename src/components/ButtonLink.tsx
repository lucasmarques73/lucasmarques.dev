import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-accent text-inverse hover:bg-accent-hover border border-accent",
  secondary: "bg-surface text-fg border border-line hover:border-accent",
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  /** Link externo: abre em nova aba. */
  external?: boolean;
  /** Arquivo para baixar. */
  download?: boolean;
};

/** Botão em forma de link (CTAs do hero). */
export default function ButtonLink({
  href,
  children,
  variant = "secondary",
  external = false,
  download = false,
}: ButtonLinkProps) {
  const className = `inline-block rounded px-3 py-3 text-sm font-medium transition-colors sm:px-6 sm:py-3.5 sm:text-base ${variants[variant]}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
