"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

/** En el servidor no hay preferencia que consultar: se asume movimiento. */
function getServerSnapshot(): boolean {
  return false;
}

/**
 * `true` cuando el sistema pide movimiento reducido.
 *
 * Los componentes lo usan para sustituir bucles y transformaciones por sus
 * estados finales, en lugar de limitarse a acelerarlos: con movimiento
 * reducido la página debe seguir completa, no vacía.
 *
 * Se lee con `useSyncExternalStore` porque `matchMedia` es exactamente eso,
 * una fuente externa; hacerlo con `useEffect` + `setState` provocaría un
 * render en cascada en cada montaje.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
