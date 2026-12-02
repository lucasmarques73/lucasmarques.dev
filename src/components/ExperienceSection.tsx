import { experience } from "@/config/profile";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

/** Experiência como timeline vertical conectada. */
export default function ExperienceSection() {
  const lastIndex = experience.length - 1;

  return (
    <Container size="wide" as="section" className="pb-16 pt-14 sm:pb-24 sm:pt-44">
      <div id="experience" className="flex scroll-mt-8 flex-wrap gap-x-20 gap-y-12">
        <div className="min-w-0 flex-[0_1_320px]">
          <SectionHeading eyebrow="Experience" title="Where I've built things">
            From teaching PHP to designing event-driven systems on AWS.
          </SectionHeading>
        </div>

        <ol className="min-w-0 flex-[1_1_480px]">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className="group flex gap-4 sm:gap-7">
              <div className="flex w-[18px] flex-none flex-col items-center">
                <span
                  className={`h-[18px] w-[18px] rounded-full ${
                    i === 0
                      ? "bg-accent ring-[5px] ring-accent-soft"
                      : "box-border border-2 border-accent bg-bg"
                  }`}
                />
                {i < lastIndex && (
                  <span className="seg mt-2 w-0.5 flex-1 bg-line" />
                )}
              </div>
              <div className={`min-w-0 flex-1 ${i < lastIndex ? "pb-14" : ""}`}>
                <p
                  className={`font-mono text-[13px] ${
                    i === 0 ? "text-accent" : "text-muted"
                  }`}
                >
                  {job.period}
                </p>
                <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.015em] transition-colors group-hover:text-accent">
                  {job.role} · {job.company}
                </h3>
                <p className="mt-2.5 max-w-[600px] text-muted">{job.summary}</p>
                <p className="mt-3.5 font-mono text-[13px] text-muted">
                  {job.tech}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  );
}
