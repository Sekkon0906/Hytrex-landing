"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

interface ParticleFieldProps {
  className?: string;
  /** Densidad de la malla: separación entre puntos, en píxeles CSS. */
  gap?: number;
  color?: string;
}

/**
 * Malla de puntos rojos que ondula, como en el estilo visual del manual.
 * Es decorativa: se dibuja en un canvas al margen del árbol accesible y se
 * congela por completo si el sistema pide movimiento reducido.
 */
export function ParticleField({
  className,
  gap = 26,
  color = "225, 6, 0",
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / gap);
      const rows = Math.ceil(height / gap);
      const t = time / 2600;

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * gap;
          const y = j * gap;

          // Onda diagonal: dos senos desfasados dan un movimiento orgánico.
          const wave = Math.sin(i * 0.32 + t) * Math.cos(j * 0.28 - t * 0.7);

          // Se desvanece hacia arriba y hacia la derecha, dejando la esquina
          // inferior izquierda como foco, igual que en la maqueta.
          const falloff =
            (1 - x / Math.max(width, 1)) * 0.75 + (y / Math.max(height, 1)) * 0.55;

          const alpha = Math.max(0, (wave * 0.5 + 0.5) * falloff * 0.85);
          if (alpha < 0.015) continue;

          const radius = 0.7 + wave * 0.55;
          ctx.beginPath();
          ctx.arc(x, y + wave * 5, Math.max(0.35, radius), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      if (!running) return;
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    resize();

    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    observer.observe(canvas);

    if (reduced) {
      // Un único fotograma: la textura permanece, el movimiento no.
      draw(0);
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [gap, color, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
