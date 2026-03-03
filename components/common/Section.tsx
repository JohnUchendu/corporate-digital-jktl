import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: "dark" | "navy" | "accent";
  id?: string;
}

export function Section({
  children,
  className = "",
  background = "dark",
  id,
}: SectionProps) {
  const bgColor = {
    dark: "bg-corporate-dark",
    navy: "bg-corporate-navy",
    accent: "bg-gradient-to-r from-corporate-dark to-corporate-navy",
  };

  return (
    <section
      id={id}
      className={`${bgColor[background]} py-section ${className}`}
    >
      {children}
    </section>
  );
}
