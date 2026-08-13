"use client";

import Image from "next/image";
import { useState } from "react";

import { FigurePlaceholder } from "@/components/team/FigurePlaceholder";

interface PortraitFrameProps {
  name: string;
  /** Retrato de medio cuerpo. Sin él se dibuja la silueta articulada. */
  src?: string;
}

/**
 * Retrato de la ficha individual.
 *
 * Mismo encuadre de medio cuerpo que la retícula del equipo y el mismo gesto
 * al pasar el cursor, pero a mayor tamaño y con los tubos de luz del estudio
 * a ambos lados. Basta con pasar `src` para sustituir la silueta.
 */
export function PortraitFrame({ name, src }: PortraitFrameProps) {
  const [active, setActive] = useState(false);

  return (
    <div
      className="relative aspect-[3/4] w-full overflow-hidden bg-hx-ink"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      {/* Tubos de luz del estudio */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-[8%] left-[16%] h-[62%] w-[3px] bg-gradient-to-b from-white/85 via-white/40 to-transparent blur-[1px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-[8%] right-[16%] h-[62%] w-[3px] bg-gradient-to-b from-white/85 via-white/40 to-transparent blur-[1px]"
      />

      {/* Estela roja detrás de la figura */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-[18%] top-[10%] bottom-0 rounded-full bg-[radial-gradient(ellipse_at_50%_45%,rgba(225,6,0,0.28),transparent_65%)] blur-2xl"
      />

      {src ? (
        <Image
          src={src}
          alt={`Retrato de ${name}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 40vw"
          className={`object-cover object-top transition-transform duration-[620ms] ease-[var(--ease-hx-step)] ${
            active ? "scale-[1.04]" : "scale-100"
          }`}
        />
      ) : (
        <FigurePlaceholder active={active} />
      )}

      {/* Fundido inferior */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-hx-ink to-transparent"
      />
    </div>
  );
}
