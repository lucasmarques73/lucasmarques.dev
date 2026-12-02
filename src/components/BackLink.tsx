import Link from "next/link";

export default function BackLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Link
      href={href}
      className="text-[15px] text-muted transition-colors hover:text-accent"
    >
      ← {children}
    </Link>
  );
}
