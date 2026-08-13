"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { FigurePlaceholder } from "@/components/team/FigurePlaceholder";
import type { MemberMedia } from "@/data/team";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

interface MemberFigureProps {
  media: MemberMedia;
  name: string;
  active: boolean;
}

/**
 * EL HUECO DE MEDIA de cada integrante.
 *
 * Elige la mejor representación disponible, en este orden:
 *
 *   1. clip    → vídeo del gesto real. Avanza al entrar el cursor y RETROCEDE
 *                al salir, de modo que la persona vuelve a su postura de
 *                reposo en lugar de cortar de golpe.
 *   2. sprite  → hoja de fotogramas. Mismo gesto, mismo ida y vuelta, con
 *                `steps()` para que los saltos entre fotogramas sean limpios.
 *   3. poster  → sólo foto fija: se aplica el empuje de profundidad.
 *   4. ninguna → silueta articulada de respaldo.
 *
 * Basta con rellenar `media` en src/data/team.ts para pasar de una a otra;
 * no hay que tocar este componente.
 */
export function MemberFigure({ media, name, active }: MemberFigureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rewindFrame = useRef<number | null>(null);
  const reduced = usePrefersReducedMotion();

  // Reproducción del clip: hacia delante al activar, hacia atrás al soltar.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;

    const stopRewind = () => {
      if (rewindFrame.current !== null) {
        cancelAnimationFrame(rewindFrame.current);
        rewindFrame.current = null;
      }
    };

    if (active) {
      stopRewind();
      void video.play().catch(() => {
        // Autoplay bloqueado: el póster sigue siendo un estado válido.
      });
      return stopRewind;
    }

    // Rebobinado manual: `playbackRate` negativo no está implementado
    // en los navegadores, así que retrocedemos el tiempo a mano.
    video.pause();
    let last = performance.now();

    const rewind = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      const next = video.currentTime - delta * 1.35;

      if (next <= 0) {
        video.currentTime = 0;
        rewindFrame.current = null;
        return;
      }

      video.currentTime = next;
      rewindFrame.current = requestAnimationFrame(rewind);
    };

    rewindFrame.current = requestAnimationFrame(rewind);
    return stopRewind;
  }, [active, reduced]);

  /* ---- 1. Clip de vídeo ------------------------------------------ */
  if (media.clip) {
    return (
      <video
        ref={videoRef}
        src={media.clip}
        poster={media.poster}
        muted
        playsInline
        preload="metadata"
        aria-label={`${name}, integrante del equipo Hytrex`}
        className={cn(
          "h-full w-full object-cover object-top transition-transform duration-[620ms] ease-[var(--ease-hx-step)]",
          active && "scale-[1.055]",
        )}
      />
    );
  }

  /* ---- 2. Hoja de sprites ---------------------------------------- */
  if (media.sprite) {
    const { src, frames, durationMs } = media.sprite;
    return (
      <div
        role="img"
        aria-label={`${name}, integrante del equipo Hytrex`}
        className="h-full w-full overflow-hidden"
      >
        <div
          className="h-full w-full bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(${src})`,
            // La hoja es una fila: ancho total = fotogramas x ancho de cuadro.
            backgroundSize: `${frames * 100}% 100%`,
            backgroundPositionX: active ? "100%" : "0%",
            // `steps` recorre los fotogramas sin interpolar entre ellos.
            transition: reduced
              ? "none"
              : `background-position-x ${durationMs}ms steps(${frames - 1})`,
          }}
        />
      </div>
    );
  }

  /* ---- 3. Sólo fotografía ---------------------------------------- */
  if (media.poster) {
    return (
      <Image
        src={media.poster}
        alt={`${name}, integrante del equipo Hytrex`}
        fill
        sizes="(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 20vw"
        className={cn(
          "object-cover object-top transition-transform duration-[620ms] ease-[var(--ease-hx-step)]",
          active && "scale-[1.055]",
        )}
      />
    );
  }

  /* ---- 4. Silueta de respaldo ------------------------------------ */
  return <FigurePlaceholder active={active && !reduced} />;
}
