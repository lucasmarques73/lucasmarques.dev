/**
 * Fonte única de verdade para dados do site.
 * Nome, URL, navegação e redes ficam aqui; componentes só leem daqui.
 */

export type NavItem = {
  label: string;
  href: string;
  /** Link para arquivo baixável: usa <a download> em vez de next/link. */
  download?: boolean;
};

export type SocialLink = {
  id: "github" | "twitter" | "linkedin";
  title: string;
  label: string;
  href: string;
};

type SiteConfig = {
  name: string;
  url: string;
  locale: string;
  email: string;
  nav: NavItem[];
  socials: SocialLink[];
};

export const siteConfig: SiteConfig = {
  name: "Lucas Marques",
  url: "https://lucasmarques.dev",
  locale: "en",
  email: "lucasmarques73@hotmail.com",
  nav: [
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Stack", href: "/#stack" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
    {
      label: "Download CV",
      href: "/assets/resume/lucas-marques.en.pdf",
      download: true,
    },
  ],
  socials: [
    {
      id: "github",
      title: "Github",
      label: "GitHub account",
      href: "https://github.com/lucasmarques73",
    },
    {
      id: "twitter",
      title: "Twitter",
      label: "Twitter page",
      href: "https://twitter.com/lucas_marques",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      label: "LinkedIn account",
      href: "https://linkedin.com/in/lucasmarques-dev",
    },
  ],
};
