import type { ReactNode } from "react";
import Container from "./Container";

type SectionProps = {
  id: string;
  children: ReactNode;
  /** "raised" cria uma faixa branca com bordas, separando-a das vizinhas. */
  tone?: "plain" | "raised";
};

/** Seção da home com espaçamento padrão e faixa opcional de separação. */
export default function Section({
  id,
  children,
  tone = "plain",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-8 ${
        tone === "raised" ? "border-y border-line-soft bg-surface" : ""
      }`}
    >
      <Container size="wide" className="py-16 sm:py-24">
        {children}
      </Container>
    </section>
  );
}
