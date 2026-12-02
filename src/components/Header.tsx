"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig, type NavItem } from "@/config/site";
import Container from "./Container";

function NavLink({
  item,
  active,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  onClick: () => void;
}) {
  if (item.download) {
    return (
      <a
        href={item.href}
        download
        className="rounded border border-fg bg-surface px-4 py-2 font-medium transition-colors hover:border-accent hover:text-accent"
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`transition-colors hover:text-accent ${
        active ? "border-b-2 border-accent font-semibold text-accent" : ""
      }`}
    >
      {item.label}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header>
      <Container size="wide">
        <nav className="flex flex-wrap items-center justify-between gap-4 py-4 sm:min-h-[72px] sm:py-0">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="grid h-9 w-9 place-items-center rounded-[3px] bg-fg font-mono text-sm font-medium text-inverse">
              LM
            </span>
            <span className="font-mono text-sm">lucasmarques.dev</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-hover md:hidden"
            aria-controls="main-nav"
            aria-expanded={open}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="h-5 w-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>

          <ul
            id="main-nav"
            className={`${
              open ? "flex" : "hidden"
            } w-full flex-col items-start gap-4 text-[15px] md:flex md:w-auto md:flex-row md:items-center md:gap-6`}
          >
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  item={item}
                  active={item.href === "/blog" && pathname === "/blog"}
                  onClick={() => setOpen(false)}
                />
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
