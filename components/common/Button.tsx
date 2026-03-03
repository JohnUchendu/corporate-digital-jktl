import { ReactNode } from "react";
import Link from "next/link";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export function Button({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded transition-all duration-200 whitespace-nowrap";

  const variants = {
    primary:
      "bg-corporate-accent hover:bg-blue-700 text-corporate-dark disabled:opacity-50",
    secondary:
      "bg-corporate-slate hover:bg-blue-700 text-white disabled:opacity-50",
    outline:
      "border border-corporate-accent text-corporate-accent hover:bg-corporate-accent hover:text-corporate-dark disabled:opacity-50",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const width = fullWidth ? "w-full" : "";

  const className = `${baseStyles} ${variants[variant]} ${sizes[size]} ${width}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={className}
      type={type}
    >
      {children}
    </button>
  );
}
