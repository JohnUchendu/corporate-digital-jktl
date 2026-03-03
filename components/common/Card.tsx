import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-corporate-navy rounded-lg p-8 border border-corporate-slate ${
        hover ? "hover:border-corporate-accent transition duration-300" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
