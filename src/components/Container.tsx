import type { ElementType, ReactNode } from "react";

/**
 * Largura da coluna principal. É o único lugar onde ela é definida.
 * - "wide": home, header e footer.
 * - "reading": lista do blog, posts, projetos e currículo.
 */
const sizes = {
  wide: "max-w-[1160px]",
  reading: "max-w-[800px]",
} as const;

type ContainerProps = {
  children: ReactNode;
  size?: keyof typeof sizes;
  as?: ElementType;
  className?: string;
};

export default function Container({
  children,
  size = "reading",
  as: Tag = "div",
  className = "",
}: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full px-5 sm:px-8 ${sizes[size]} ${className}`}>
      {children}
    </Tag>
  );
}
