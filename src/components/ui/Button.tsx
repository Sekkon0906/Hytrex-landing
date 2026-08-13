import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost";

interface ButtonProps extends Omit<ComponentProps<typeof Link>, "children"> {
  children: ReactNode;
  variant?: Variant;
  /** Añade una flecha que se desliza al pasar el cursor. */
  arrow?: boolean;
}

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden " +
  "px-7 py-3.5 text-[0.7rem] font-bold tracking-[0.18em] uppercase " +
  "transition-colors duration-300 ease-[var(--ease-hx-out)]";

const variants: Record<Variant, string> = {
  solid: "bg-hx-red text-white hover:bg-hx-red-bright",
  outline:
    "border border-white/25 text-white hover:border-hx-red hover:text-white",
  ghost: "text-hx-200 hover:text-white",
};

export function Button({
  children,
  variant = "solid",
  arrow = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {/* Barrido de relleno en las variantes sin fondo. */}
      {variant === "outline" && (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 origin-left scale-x-0 bg-hx-red/15 transition-transform duration-400 ease-[var(--ease-hx-out)] group-hover/btn:scale-x-100"
        />
      )}
      <span className="relative">{children}</span>
      {arrow && (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="relative h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ease-hx-out)] group-hover/btn:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </Link>
  );
}
