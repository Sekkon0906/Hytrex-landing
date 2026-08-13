/**
 * Sistema de movimiento Hytrex.
 * Curvas, duraciones y variantes compartidas por toda la página.
 * La especificación completa vive en docs/ANIMACIONES.md.
 */
import type { Transition, Variants } from "motion/react";

/** Curvas — las mismas que exponen los tokens CSS. */
export const EASE = {
  /** Salida suave: entradas, reveals, la mayoría de transiciones. */
  out: [0.16, 1, 0.3, 1],
  /** Simétrica: movimientos continuos y bucles. */
  inOut: [0.65, 0, 0.35, 1],
  /** Con un ligero rebase al final: el paso al frente del equipo. */
  step: [0.34, 1.32, 0.64, 1],
} as const;

export const DURATION = {
  fast: 0.18,
  base: 0.42,
  slow: 0.9,
} as const;

export const transitions = {
  base: { duration: DURATION.base, ease: EASE.out },
  slow: { duration: DURATION.slow, ease: EASE.out },
  step: { duration: 0.55, ease: EASE.step },
} satisfies Record<string, Transition>;

/** Aparición estándar: sube 24px y revela. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: transitions.base },
};

/** Aparición lateral, usada en bloques con imagen. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: transitions.slow },
};

/** Contenedor que escalona a sus hijos. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Viewport compartido: dispara una vez, un poco antes de entrar en pantalla. */
export const VIEWPORT = { once: true, amount: 0.25, margin: "0px 0px -80px 0px" } as const;
