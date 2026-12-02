import { sideProjectStack, stack } from "@/config/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export default function StackSection() {
  return (
    <Section id="stack">
      <SectionHeading eyebrow="Stack" title="What I work with" />
      <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group) => (
          <div key={group.title} className="min-w-0">
            <dt className="mb-2 font-semibold">{group.title}</dt>
            <dd className="text-muted">{group.items}</dd>
          </div>
        ))}
        <div className="min-w-0 border-t border-line-soft pt-8 sm:col-span-full">
          <dt className="mb-2 font-semibold">{sideProjectStack.title}</dt>
          <dd className="text-muted">{sideProjectStack.items}</dd>
        </div>
      </dl>
    </Section>
  );
}
