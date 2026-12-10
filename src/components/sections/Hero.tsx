"use client";

import { motion } from "motion/react";

import { HytrexOrb } from "@/components/brand/HytrexOrb";
import { Button } from "@/components/ui/Button";
import { ParticleField } from "@/components/ui/ParticleField";
import { EASE } from "@/lib/motion";

/** Cada línea del titular entra por debajo de una máscara. */
const headline = [
  [{ text: "Ingeniería digital" }],
  [{ text: "con " }, { text: "propósito.", accent: true }],
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-20"
    >
      {/* Fondos ambientales */}
      <ParticleField className="opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[42rem] w-[42rem] rounded-full bg-hx-red/8 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black to-transparent"
      />

      <div className="hx-container relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Símbolo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE.out }}
          className="order-2 mx-auto aspect-square w-full max-w-[22rem] lg:order-1 lg:max-w-none"
        >
          <HytrexOrb variant="hero" label="Símbolo de Hytrex" />
        </motion.div>

        {/* Titular */}
        <div className="order-1 lg:order-2">
          <h1 className="text-[2.6rem] leading-[1.05] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-[4.2rem]">
            {headline.map((line, lineIndex) => (
              <span key={lineIndex} className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.12 + lineIndex * 0.11,
                    ease: EASE.out,
                  }}
                >
                  {line.map((part, partIndex) => (
                    <span
                      key={partIndex}
                      className={part.accent ? "text-hx-red" : undefined}
                    >
                      {part.text}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE.out }}
            className="mt-7 max-w-xl text-sm leading-relaxed text-hx-300 sm:text-base"
          >
            Desarrollo de software a la medida: sitios web, plataformas, apps
            móviles, inteligencia artificial y sistemas para tu negocio. Lo
            diseñamos, lo construimos y lo mantenemos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.64, ease: EASE.out }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/cotizar" arrow>
              Cotiza tu proyecto
            </Button>
            <Button href="/#proyectos" variant="ghost" arrow>
              Ver proyectos
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Indicador de desplazamiento */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute inset-x-0 bottom-7 hidden justify-center lg:flex"
        aria-hidden
      >
        <span className="relative h-12 w-px overflow-hidden bg-white/12">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-hx-red"
            animate={{ y: ["-100%", "300%"] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: EASE.inOut }}
          />
        </span>
      </motion.div>
    </section>
  );
}
