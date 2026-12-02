import { stack } from "@/config/profile";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

export default function StackSection() {
  return (
    <Container size="wide" as="section" className="pb-6 pt-16 sm:pt-24">
      <div id="stack" className="scroll-mt-8">
        <SectionHeading eyebrow="Stack" title="What I work with" />
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-8">
          {stack.map((group) => (
            <div key={group.title} className="min-w-0 flex-[1_1_200px]">
              <dt className="mb-2 font-semibold">{group.title}</dt>
              <dd className="text-muted">{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  );
}
