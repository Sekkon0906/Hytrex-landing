import { cn } from "@/lib/cn";

/**
 * Iconografía de línea del manual de marca: trazo fino, esquinas vivas y un
 * único acento rojo por icono. Se dibujan a mano en lugar de usar una
 * librería para poder animar el acento por separado.
 */
export type BrandIconName =
  | "horizon"
  | "yield"
  | "technology"
  | "research"
  | "engineering"
  | "execution"
  | "layers"
  | "pen"
  | "automation"
  | "cloud"
  | "rocket"
  | "strategy"
  | "leadership"
  | "problem"
  | "learning";

interface BrandIconProps {
  name: BrandIconName;
  className?: string;
}

/** Trazo base común a todos los iconos. */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** El acento rojo se marca aparte para poder animarlo. */
const accent = {
  ...stroke,
  stroke: "var(--color-hx-red)",
  strokeWidth: 1.6,
} as const;

const paths: Record<BrandIconName, React.ReactNode> = {
  // Horizon — mira que busca oportunidades.
  horizon: (
    <>
      <circle cx="12" cy="12" r="9" {...stroke} />
      <circle cx="12" cy="12" r="5" {...stroke} />
      <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" {...stroke} />
      <path d="M12 9.5 14.5 12 12 14.5 9.5 12Z" {...accent} />
    </>
  ),
  // Yield — cima alcanzada.
  yield: (
    <>
      <path d="M2 20h20L14.5 6l-4 7-2.5-3Z" {...stroke} />
      <path d="M15 6V2l5 1.6-5 1.8" {...accent} />
    </>
  ),
  // Technology — código.
  technology: (
    <>
      <path d="M8.5 8 4 12l4.5 4" {...stroke} />
      <path d="M15.5 8 20 12l-4.5 4" {...stroke} />
      <path d="M13.5 5.5 10.5 18.5" {...accent} />
    </>
  ),
  // Research — lupa sobre el problema.
  research: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" {...stroke} />
      <path d="m15.4 15.4 5 5" {...stroke} />
      <path d="M8 10.5h5M10.5 8v5" {...accent} />
    </>
  ),
  // Engineering — estructura sólida.
  engineering: (
    <>
      <path d="M12 2.6 20.5 7v10L12 21.4 3.5 17V7Z" {...stroke} />
      <path d="M3.5 7 12 11.6 20.5 7" {...stroke} />
      <path d="M12 11.6v9.8" {...accent} />
    </>
  ),
  // Execution — ciclo que se cierra.
  execution: (
    <>
      <path d="M20.5 12a8.5 8.5 0 1 1-3.4-6.8" {...stroke} />
      <path d="M14 4.6h4v4" {...accent} />
      <path d="m8.7 12 2.4 2.4 4.6-4.9" {...accent} />
    </>
  ),
  // Servicios
  layers: (
    <>
      <path d="M12 3 21 7.6 12 12.2 3 7.6Z" {...stroke} />
      <path d="m3 12.2 9 4.6 9-4.6" {...accent} />
      <path d="m3 16.6 9 4.6 9-4.6" {...stroke} />
    </>
  ),
  pen: (
    <>
      <path d="M4 20c3.6.6 6.4-.7 8.2-3.2" {...stroke} />
      <path d="M12.2 16.8c2.8-4 5.1-8.2 6.4-12.6-4 1.9-7.6 4.7-10.4 8.2" {...stroke} />
      <path d="M8.2 12.4c1.6.5 3 1.8 4 4.4" {...accent} />
    </>
  ),
  automation: (
    <>
      <circle cx="6" cy="6.5" r="2.5" {...stroke} />
      <circle cx="18" cy="6.5" r="2.5" {...stroke} />
      <circle cx="12" cy="18" r="2.5" {...accent} />
      <path d="M8.4 7.6 11 15.8M15.6 7.6 13 15.8M8.5 6.5h7" {...stroke} />
    </>
  ),
  cloud: (
    <>
      <path
        d="M7.4 18.5a4 4 0 0 1-.5-8 5.4 5.4 0 0 1 10.3 1 3.6 3.6 0 0 1-.7 7H7.4Z"
        {...stroke}
      />
      <path d="M12 10.5v5M9.8 13.2 12 15.4l2.2-2.2" {...accent} />
    </>
  ),
  rocket: (
    <>
      <path
        d="M12 2.5c3.2 2.4 5 5.8 5 9.6L14.4 15H9.6L7 12.1c0-3.8 1.8-7.2 5-9.6Z"
        {...stroke}
      />
      <circle cx="12" cy="10" r="1.9" {...accent} />
      <path d="M9.6 15 8 21l4-2.4 4 2.4-1.6-6" {...stroke} />
    </>
  ),
  // Fortalezas
  strategy: (
    <>
      <circle cx="6" cy="17.5" r="2.4" {...stroke} />
      <circle cx="18" cy="6.5" r="2.4" {...accent} />
      <path d="M8.2 15.9 15.8 8.1" {...stroke} />
      <path d="M6 15.1V9.4a3.4 3.4 0 0 1 3.4-3.4h3.2" {...stroke} />
    </>
  ),
  leadership: (
    <>
      <circle cx="12" cy="7.5" r="3.2" {...stroke} />
      <path d="M5 20a7 7 0 0 1 14 0" {...stroke} />
      <path d="M12 2.5 13 4.6l2.3.3-1.7 1.6.4 2.3L12 7.7 9.9 8.8l.4-2.3-1.7-1.6L11 4.6Z" {...accent} />
    </>
  ),
  problem: (
    <>
      <path d="M12 3.5a5.5 5.5 0 0 1 3.3 9.9c-.7.6-1.1 1.3-1.1 2.1H9.8c0-.8-.4-1.5-1.1-2.1A5.5 5.5 0 0 1 12 3.5Z" {...stroke} />
      <path d="M10 18.5h4M10.7 21h2.6" {...accent} />
    </>
  ),
  learning: (
    <>
      <path d="M2.8 8 12 4l9.2 4L12 12Z" {...stroke} />
      <path d="M6.5 10v5.2c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3V10" {...stroke} />
      <path d="M21.2 8v5.5" {...accent} />
    </>
  ),
};

export function BrandIcon({ name, className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("h-full w-full", className)}>
      {paths[name]}
    </svg>
  );
}
