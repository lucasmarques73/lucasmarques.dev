import type { ReactNode } from "react";

/** Coluna principal do site. A largura de leitura é definida só aqui. */
export default function Container({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto sm:max-w-2xl px-6 max-w-full">{children}</main>
  );
}
