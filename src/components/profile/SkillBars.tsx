"use client";

import { motion } from "motion/react";

import type { Skill } from "@/data/juan";
import { EASE, VIEWPORT } from "@/lib/motion";

/**
 * Barras de nivel. Crecen desde la izquierda al entrar en pantalla, con un
 * escalonado que hace que la lista se "escriba" de arriba abajo.
 */
export function SkillBars({ skills }: { skills: Skill[] }) {
  return (
    <ul className="space-y-5">
      {skills.map((skill, index) => (
        <li key={skill.name}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[0.78rem] text-hx-200">{skill.name}</span>
            <span className="text-[0.7rem] font-semibold text-hx-400 tabular-nums">
              {skill.level}%
            </span>
          </div>

          <div className="mt-2 h-[3px] w-full overflow-hidden bg-white/8">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-hx-red-deep to-hx-red"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: skill.level / 100 }}
              viewport={VIEWPORT}
              transition={{
                duration: 1.1,
                delay: 0.06 * index,
                ease: EASE.out,
              }}
              style={{ width: "100%" }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
