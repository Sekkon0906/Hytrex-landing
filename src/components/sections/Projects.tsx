"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

type Filter = "Todos" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const visible = projects.filter((p) => filter === "Todos" || p.category === filter);

  return (
    <section id="proyectos" className="relative border-t border-white/6 py-24">
      <div className="hx-container">
        <SectionHeading
          eyebrow="Proyectos"
          title={
            <>
              Ideas que se convierten en <span className="text-hx-red">resultados reales.</span>
            </>
          }
          subtitle="Eventos, salud, café, educación, retail, entretenimiento. Distintas industrias, el mismo rigor técnico."
        />

        <div role="tablist" aria-label="Filtrar proyectos" className="mt-12 flex flex-wrap gap-2">
          {(["Todos", ...projectCategories] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "border px-4 py-2 text-[0.65rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-300",
                filter === f
                  ? "border-hx-red bg-hx-red text-white"
                  : "border-white/12 text-hx-300 hover:border-white/40 hover:text-white",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EASE.out }}
                className={cn(
                  "group hx-card relative flex flex-col overflow-hidden p-7 transition-colors duration-500 hover:border-hx-red/45",
                  p.featured && "sm:col-span-2 lg:col-span-2",
                )}
              >
                <span className="flex items-center justify-between text-[0.6rem] font-semibold tracking-[0.2em] uppercase">
                  <span className="text-hx-red">{p.category}</span>
                  <span className="text-hx-400">{p.sector}</span>
                </span>
                <h3 className={cn("mt-5 font-bold text-white", p.featured ? "text-2xl" : "text-lg")}>
                  {p.name}
                </h3>
                <p className="mt-3 flex-1 text-[0.82rem] leading-relaxed text-hx-300">{p.summary}</p>
                <span className="mt-6 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="border border-white/10 px-2 py-1 text-[0.58rem] tracking-wider text-hx-300 uppercase">
                      {t}
                    </span>
                  ))}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-hx-red transition-transform duration-500 ease-[var(--ease-hx-out)] group-hover:scale-x-100"
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-12 flex justify-center">
          <Button href="/cotizar" variant="outline" arrow>
            Quiero un proyecto así
          </Button>
        </div>
      </div>
    </section>
  );
}
