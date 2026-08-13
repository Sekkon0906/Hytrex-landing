"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

interface CounterProps {
  to: number;
  suffix?: string;
  durationSeconds?: number;
}

/** Cuenta desde 0 hasta `to` la primera vez que entra en pantalla. */
export function Counter({ to, suffix = "", durationSeconds = 1.6 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = usePrefersReducedMotion();
  const [animated, setAnimated] = useState(0);

  // Con movimiento reducido la cifra final se deriva en el render: no hace
  // falta animarla ni escribirla en el estado desde el efecto.
  const value = reduced ? to : animated;

  useEffect(() => {
    if (!inView || reduced) return;

    const controls = animate(0, to, {
      duration: durationSeconds,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setAnimated(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, to, durationSeconds, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
