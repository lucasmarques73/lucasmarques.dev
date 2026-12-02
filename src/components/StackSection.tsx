import { stack } from "@/config/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export default function StackSection() {
  return (
    <Section id="stack">
      <SectionHeading eyebrow="Stack" title="What I work with" />
      <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-8">
        {stack.map((group) => (
          <div key={group.title} className="min-w-0 flex-[1_1_200px]">
            <dt className="mb-2 font-semibold">{group.title}</dt>
            <dd className="text-muted">{group.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
