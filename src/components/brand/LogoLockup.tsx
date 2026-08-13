import Link from "next/link";

import { HytrexOrb } from "@/components/brand/HytrexOrb";
import { Wordmark } from "@/components/brand/Wordmark";
import { cn } from "@/lib/cn";

interface LogoLockupProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  tagline?: boolean;
  href?: string;
}

const orbSizes = {
  sm: "h-8 w-8",
  md: "h-11 w-11",
  lg: "h-16 w-16",
} as const;

/** Variante horizontal del logotipo: símbolo + palabra. */
export function LogoLockup({
  className,
  size = "sm",
  tagline = false,
  href = "/",
}: LogoLockupProps) {
  return (
    <Link
      href={href}
      aria-label="Hytrex — Inicio"
      className={cn("group flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "shrink-0 transition-transform duration-500 ease-[var(--ease-hx-out)] group-hover:scale-110",
          orbSizes[size],
        )}
      >
        <HytrexOrb variant="mark" spinDuration={40} />
      </span>
      <Wordmark size={size === "lg" ? "md" : "sm"} tagline={tagline} />
    </Link>
  );
}
