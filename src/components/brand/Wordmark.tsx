import { cn } from "@/lib/cn";

interface WordmarkProps {
  className?: string;
  /** Muestra el descriptor «CLARITY. PURPOSE. IMPACT.». */
  tagline?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "text-base",
  md: "text-2xl",
  lg: "text-4xl sm:text-5xl",
} as const;

const taglineSizes = {
  sm: "text-[0.4rem]",
  md: "text-[0.5rem]",
  lg: "text-[0.6rem]",
} as const;

/**
 * Logotipo tipográfico. La X cierra la palabra en rojo, igual que en el
 * manual de marca; el degradado la funde desde el gris de la E.
 */
export function Wordmark({ className, tagline = false, size = "md" }: WordmarkProps) {
  return (
    <span className={cn("inline-flex flex-col", className)}>
      <span
        className={cn(
          "hx-wordmark leading-none whitespace-nowrap text-white",
          sizes[size],
        )}
      >
        HYTRE
        <span className="bg-gradient-to-r from-hx-300 via-hx-red to-hx-red-bright bg-clip-text text-transparent">
          X
        </span>
      </span>
      {tagline && (
        <span
          className={cn(
            "mt-1.5 font-semibold tracking-[0.3em] text-hx-200 uppercase",
            taglineSizes[size],
          )}
        >
          Clarity<span className="text-hx-red">.</span> Purpose
          <span className="text-hx-red">.</span> Impact
          <span className="text-hx-red">.</span>
        </span>
      )}
    </span>
  );
}
