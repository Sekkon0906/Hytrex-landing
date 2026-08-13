import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

/**
 * HYTREX ORB — el símbolo de marca, vivo.
 *
 * Anatomía (de dentro hacia fuera):
 *
 *  1. FLUIDO      Segmentos de color que recorren la circunferencia animando
 *                 `stroke-dashoffset`. Todos comparten exactamente el mismo
 *                 path circular, así que los colores "fluyen" siguiendo el
 *                 mismo camino a distintas velocidades. Un desenfoque los
 *                 funde entre sí.
 *  2. MÁSCARA     Un anillo (annulus) recorta el grupo del fluido. Como en SVG
 *                 el filtro se aplica ANTES que la máscara, el desenfoque nunca
 *                 se derrama: el color jamás sale del margen del círculo.
 *  3. CERDAS      Arcos con `stroke-dasharray` irregular que imitan el trazo de
 *                 pincel del logotipo. Giran en grupos a distintas velocidades
 *                 y sentidos, dando la sensación de rotación sobre su eje.
 *  4. HALO        Resplandor rojo exterior que respira, fuera de la máscara.
 *
 * Todo es SVG + CSS: se renderiza en el servidor, no necesita JavaScript y se
 * detiene por completo con `prefers-reduced-motion`.
 */

type OrbVariant = "hero" | "ambient" | "mark";

interface HytrexOrbProps {
  /** Cuánta materia dibujar. `mark` es la versión mínima para navbar/footer. */
  variant?: OrbVariant;
  /** Segundos que tarda el anillo base en dar una vuelta completa. */
  spinDuration?: number;
  className?: string;
  /** Decorativo por defecto; pásale una etiqueta si sustituye a un logo. */
  label?: string;
}

/** Radio del anillo y grosor de la banda pintada, en unidades del viewBox. */
const R = 140;
const BAND = 52;
const CIRCUMFERENCE = 2 * Math.PI * R;

/**
 * Capas del fluido. Todas comparten el mismo círculo (mismo camino);
 * cambian el color, el patrón de corte y la velocidad del recorrido.
 */
const FLUID_LAYERS = [
  // Masa de color. Se pintan en orden: el rojo profundo abajo, los brillos
  // encima.
  { color: "#8f0400", width: 54, dash: "430 450", duration: 22, delay: -8, opacity: 0.9 },
  { color: "#e10600", width: 46, dash: "330 550", duration: 14, delay: 0, opacity: 0.95 },
  { color: "#ff2a1f", width: 26, dash: "150 730", duration: 9, delay: -3, opacity: 0.7 },
  { color: "#e8e8e8", width: 46, dash: "190 690", duration: 19, delay: -11, opacity: 0.72 },
  { color: "#8a8a8a", width: 34, dash: "150 730", duration: 26, delay: -5, opacity: 0.5 },
  { color: "#ffffff", width: 11, dash: "60 820", duration: 7, delay: -2, opacity: 0.6 },

  // Vacíos. Trazos casi negros que viajan por el mismo camino y recortan la
  // masa de color: son los que dan al símbolo su contraste de pincel, en vez
  // de un anillo relleno y plano.
  { color: "#000000", width: 58, dash: "120 760", duration: 24, delay: -6, opacity: 0.9 },
  { color: "#000000", width: 40, dash: "70 810", duration: 13, delay: -9, opacity: 0.75 },
  { color: "#050505", width: 22, dash: "45 835", duration: 31, delay: -17, opacity: 0.8 },
] as const;

/**
 * Periodo del patrón de corte de cada capa (dash + gap = 880).
 * Coincide con la circunferencia del anillo (2·PI·140 = 879.6), así que el
 * patrón tesela el círculo y el recorrido empalma sin salto al reiniciar.
 */
const FLOW_PERIOD = 880;

/**
 * Cerdas del pincel. `r` desplaza cada arco dentro de la banda para que el
 * borde quede deshilachado como en el logotipo original.
 */
const BRISTLES = [
  { r: 166, width: 1.5, dash: "3 9 22 5 40 14 7 30", color: "#cccccc", opacity: 0.5, duration: 46, reverse: false },
  { r: 160, width: 2.5, dash: "60 18 8 26 120 40", color: "#ffffff", opacity: 0.7, duration: 38, reverse: true },
  { r: 154, width: 1, dash: "2 7 15 4 28 11", color: "#999999", opacity: 0.45, duration: 52, reverse: false },
  { r: 148, width: 3, dash: "150 60 30 90", color: "#ffffff", opacity: 0.55, duration: 30, reverse: true },
  { r: 132, width: 2, dash: "5 12 33 8 70 20", color: "#e10600", opacity: 0.65, duration: 34, reverse: false },
  { r: 124, width: 1.5, dash: "90 30 12 44", color: "#ff2a1f", opacity: 0.5, duration: 42, reverse: true },
  { r: 118, width: 1, dash: "3 8 18 6 36 10", color: "#666666", opacity: 0.4, duration: 58, reverse: false },
  { r: 112, width: 2, dash: "200 120 40 60", color: "#8f0400", opacity: 0.55, duration: 26, reverse: true },
] as const;

export function HytrexOrb({
  variant = "hero",
  spinDuration = 28,
  className,
  label,
}: HytrexOrbProps) {
  const isMark = variant === "mark";
  const bristles = isMark ? BRISTLES.filter((_, i) => i % 2 === 0) : BRISTLES;
  const fluid = isMark ? [...FLUID_LAYERS.slice(0, 4), FLUID_LAYERS[6]] : FLUID_LAYERS;

  // `id` únicos por variante: evita que dos orbes en la misma página
  // compartan máscara o filtro por accidente.
  const uid = `hx-orb-${variant}`;

  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("h-full w-full overflow-visible", className)}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        {/* El anillo que confina al fluido. */}
        <mask id={`${uid}-ring`} maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="400" height="400" fill="black" />
          <circle
            cx="200"
            cy="200"
            r={R}
            fill="none"
            stroke="white"
            strokeWidth={BAND}
          />
        </mask>

        {/* Funde los segmentos de color entre sí. */}
        <filter id={`${uid}-fluid`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        {/* Resplandor exterior. */}
        <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>

        {/* Luz que se acumula en el interior del anillo. */}
        <radialGradient id={`${uid}-core`}>
          <stop offset="55%" stopColor="#e10600" stopOpacity="0" />
          <stop offset="88%" stopColor="#e10600" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#e10600" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ---- 4. HALO ------------------------------------------------ */}
      {variant !== "mark" && (
        <g filter={`url(#${uid}-glow)`} style={{ mixBlendMode: "screen" }}>
          <circle
            cx="200"
            cy="200"
            r={R}
            fill="none"
            stroke="#e10600"
            strokeWidth={BAND * 0.55}
            opacity="0.17"
            style={{
              animation: "hx-breathe 7s var(--ease-hx-in-out) infinite",
              transformBox: "view-box",
              transformOrigin: "200px 200px",
            }}
          />
        </g>
      )}

      {/* ---- 1 + 2. FLUIDO DENTRO DE LA MÁSCARA --------------------- */}
      <g mask={`url(#${uid}-ring)`}>
        {/* Fondo del anillo: sin él, el desenfoque se ve translúcido. */}
        <circle
          cx="200"
          cy="200"
          r={R}
          fill="none"
          stroke="#0a0a0a"
          strokeWidth={BAND}
        />

        <g filter={`url(#${uid}-fluid)`}>
          {fluid.map((layer, i) => (
            <circle
              key={i}
              cx="200"
              cy="200"
              r={R}
              fill="none"
              stroke={layer.color}
              strokeWidth={layer.width}
              strokeLinecap="round"
              strokeDasharray={layer.dash}
              opacity={layer.opacity}
              style={
                {
                  // El recorrido: los segmentos avanzan justo un periodo del
                  // patrón, de modo que el bucle es visualmente continuo.
                  animation: `hx-flow ${layer.duration}s linear infinite`,
                  animationDelay: `${layer.delay}s`,
                  "--hx-flow-distance": `-${FLOW_PERIOD}px`,
                } as CSSProperties
              }
            />
          ))}
        </g>

        {/* Brillo especular que gira con el conjunto. */}
        <g
          style={{
            animation: `hx-spin ${spinDuration * 0.6}s linear infinite`,
            transformBox: "view-box",
            transformOrigin: "200px 200px",
          }}
        >
          <circle
            cx="200"
            cy="200"
            r={R}
            fill="none"
            stroke="#ffffff"
            strokeWidth={BAND}
            strokeLinecap="round"
            strokeDasharray={`${CIRCUMFERENCE * 0.06} ${CIRCUMFERENCE}`}
            opacity="0.16"
            style={{ filter: "blur(14px)" }}
          />
        </g>
      </g>

      {/* Luz interior contenida. */}
      <circle cx="200" cy="200" r={R + BAND / 2} fill={`url(#${uid}-core)`} />

      {/* ---- 3. CERDAS DEL PINCEL ----------------------------------- */}
      {bristles.map((b, i) => (
        <g
          key={i}
          style={{
            animation: `${b.reverse ? "hx-spin-reverse" : "hx-spin"} ${
              b.duration
            }s linear infinite`,
            transformBox: "view-box",
            transformOrigin: "200px 200px",
          }}
        >
          <circle
            cx="200"
            cy="200"
            r={b.r}
            fill="none"
            stroke={b.color}
            strokeWidth={b.width}
            strokeDasharray={b.dash}
            strokeLinecap="round"
            opacity={b.opacity}
          />
        </g>
      ))}
    </svg>
  );
}
