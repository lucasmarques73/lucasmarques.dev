import Link from "next/link";
import type { ReactNode } from "react";

type CardLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** Cartão clicável das listas (posts e projetos). */
export default function CardLink({
  href,
  children,
  className = "",
}: CardLinkProps) {
  return (
    <Link href={href}>
      <div
        className={`border border-line-soft hover:border-2 rounded-md shadow-sm p-4 m-2 ${className}`}
      >
        {children}
      </div>
    </Link>
  );
}
