import { profile, stats } from "@/config/profile";
import { siteConfig } from "@/config/site";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import EventDiagram from "./EventDiagram";

const linkedin = siteConfig.socials.find((s) => s.id === "linkedin");
const github = siteConfig.socials.find((s) => s.id === "github");

/** Hero da home: apresentação, diagrama e faixa de números. */
export default function Hero() {
  return (
    <div className="hero-grid relative border-b border-line-soft">
      <Container size="wide" className="relative z-10">
        <div className="flex flex-wrap items-center gap-12 pb-14 pt-10 sm:pt-[72px]">
          <div className="min-w-0 flex-[1_1_440px]">
            <Eyebrow className="mb-6">
              {/* A quebra de linha acontece antes de "Brazil", nunca no meio. */}
              {profile.role}&nbsp;·{" "}
              <span className="whitespace-nowrap">{profile.location}</span>
            </Eyebrow>
            <h1 className="text-[38px] font-semibold leading-[1.04] tracking-[-0.035em] [text-wrap:balance] sm:text-6xl">
              {profile.headline}
            </h1>
            <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-muted sm:text-[19px]">
              {profile.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-2 sm:gap-3">
              <ButtonLink
                variant="primary"
                href="/assets/resume/lucas-marques.en.pdf"
                download
              >
                Download CV
              </ButtonLink>
              {linkedin && (
                <ButtonLink href={linkedin.href} external>
                  LinkedIn
                </ButtonLink>
              )}
              {github && (
                <ButtonLink href={github.href} external>
                  GitHub
                </ButtonLink>
              )}
            </div>
          </div>
          <EventDiagram />
        </div>

        <dl className="mb-7 flex flex-wrap rounded-md border border-line bg-surface sm:-mb-px sm:translate-y-1/2">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="min-w-0 flex-[1_1_260px] border-b border-line-soft px-6 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-8 sm:py-7 sm:last:border-r-0"
            >
              <dt className="whitespace-nowrap text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[44px]">
                {stat.value}
              </dt>
              <dd className="mt-1.5 text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
