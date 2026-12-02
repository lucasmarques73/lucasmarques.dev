import { profile } from "@/config/profile";
import { siteConfig } from "@/config/site";
import Container from "./Container";

const links = siteConfig.socials.filter((s) => s.id !== "twitter");

/** Bloco escuro de contato no fim da home. */
export default function ContactSection() {
  return (
    <Container size="wide" as="section" className="pb-4 sm:pb-8">
      <div
        id="contact"
        className="flex scroll-mt-8 flex-wrap items-end justify-between gap-x-16 gap-y-8 rounded-md bg-fg px-6 py-10 text-inverse sm:px-12 sm:py-16"
      >
        <h2 className="min-w-0 flex-[1_1_380px] text-3xl font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] sm:text-[44px]">
          {profile.contactHeadline}
        </h2>
        <div className="flex min-w-0 flex-[0_1_330px] flex-col gap-3 font-mono text-[15px]">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all hover:underline focus-visible:outline-inverse"
            >
              {link.href.replace("https://", "").replace("www.", "")}
            </a>
          ))}
          <a href={`mailto:${siteConfig.email}`} className="break-all hover:underline focus-visible:outline-inverse">
            {siteConfig.email}
          </a>
        </div>
      </div>
    </Container>
  );
}
