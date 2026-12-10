import { cn } from "@/lib/cn";

/**
 * HYTREX ORB — el símbolo oficial de la marca.
 *
 * Usa el archivo real del logotipo (public/brand/hytrex-symbol.png, con
 * fondo transparente) en lugar de una recreación dibujada en código, para
 * que el símbolo sea siempre idéntico al de la marca.
 *
 * El movimiento es sutil: un giro lento del trazo y, en la variante `hero`,
 * un halo rojo que respira detrás. Todo se detiene con
 * `prefers-reduced-motion`.
 */

type OrbVariant = "hero" | "ambient" | "mark";

interface HytrexOrbProps {
  variant?: OrbVariant;
  /** Segundos que tarda el símbolo en dar una vuelta completa. */
  spinDuration?: number;
  className?: string;
  /** Decorativo por defecto; pásale una etiqueta si sustituye a un logo. */
  label?: string;
}

export function HytrexOrb({
  variant = "hero",
  spinDuration = 60,
  className,
  label,
}: HytrexOrbProps) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("relative block aspect-square h-full w-full", className)}
    >
      {variant !== "mark" && (
        <span className="hx-orb-halo pointer-events-none absolute inset-[12%] rounded-full bg-hx-red/25 blur-3xl" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/hytrex-symbol.png"
        alt=""
        draggable={false}
        className="hx-orb-spin relative h-full w-full object-contain select-none"
        style={{ animationDuration: `${spinDuration}s` }}
      />
    </span>
  );
}
