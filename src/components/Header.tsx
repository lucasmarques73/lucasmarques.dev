"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteConfig, type NavItem } from "@/config/site";

type NavLinkProps = {
  item: NavItem;
  className: string;
};

function NavLink({ item, className }: NavLinkProps) {
  if (item.download) {
    return (
      <a href={item.href} download className={className}>
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

export default function Header() {
  const [collapsed, setCollapsed] = useState(true);

  const handleToggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  return (
    <nav className="bg-surface border-b border-line mb-12">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-evenly mx-auto p-8">
        <Link
          href="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <Image src="/logo.png" alt="Logo" width={150} height={50} />
        </Link>
        <button
          onClick={handleToggleSidebar}
          data-collapse-toggle="navbar-solid-bg"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden hover:bg-hover focus:outline-none"
          aria-controls="navbar-hamburger"
          aria-expanded={!collapsed}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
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
        <div className="w-full md:block md:w-auto hidden" id="navbar-solid-bg">
          <ul className="flex flex-col font-medium mt-4 rounded-lg bg-surface-alt md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent ">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NavLink item={item} className="block py-2 px-3 md:p-0" />
              </li>
            ))}
          </ul>
        </div>
        <div
          className={`${collapsed ? "hidden" : ""} w-full`}
          id="navbar-hamburger"
        >
          <ul className="flex flex-col font-medium mt-4 rounded-lg">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NavLink item={item} className="block py-2 px-3" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
