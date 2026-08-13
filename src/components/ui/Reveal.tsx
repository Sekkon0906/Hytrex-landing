"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Retraso extra antes de que arranque, en segundos. */
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header";
}

/** Revela un bloque cuando entra en pantalla. Se dispara una sola vez. */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** Separación entre la aparición de cada hijo, en segundos. */
  step?: number;
  delay?: number;
}

/**
 * Escalona la aparición de sus hijos.
 * Los hijos deben ser `RevealItem` (o cualquier `motion` con variantes
 * `hidden`/`show`) para heredar la orquestación.
 */
export function RevealGroup({ children, className, step = 0.08, delay = 0 }: RevealGroupProps) {
  return (
    <motion.div
      className={className}
      variants={stagger(step, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

/** Hijo de `RevealGroup`. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
