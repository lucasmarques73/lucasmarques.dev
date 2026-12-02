import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type BuildMetadataInput = {
  title: string;
  description: string;
  /** Caminho da página, começando com "/". Ex.: "/blog". */
  path?: string;
};

/** Acrescenta " | Lucas Marques" ao título, se ainda não terminar com o nome. */
export function withSiteName(title: string): string {
  return title.endsWith(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;
}

/** Metadados de página (title, description e Open Graph) em um só lugar. */
export function buildMetadata({
  title,
  description,
  path = "/",
}: BuildMetadataInput): Metadata {
  const fullTitle = withSiteName(title);

  return {
    title: fullTitle,
    description,
    openGraph: {
      url: `${siteConfig.url}${path}`,
      title: fullTitle,
      description,
      images: [
        {
          url: `${siteConfig.url}/api/og?title=${encodeURIComponent(fullTitle)}`,
          alt: fullTitle,
        },
      ],
    },
  };
}
