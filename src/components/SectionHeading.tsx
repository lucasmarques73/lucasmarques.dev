import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

/** Cabeçalho de seção da home: rótulo, título e texto de apoio opcional. */
export default function SectionHeading({
  eyebrow,
  title,
  children,
}: SectionHeadingProps) {
  return (
    <div>
      <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
      <h2 className="[text-wrap:balance] text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[40px]">
        {title}
      </h2>
      {children && <p className="mt-4 text-[17px] text-muted">{children}</p>}
    </div>
  );
}
