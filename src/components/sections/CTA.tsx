import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section id="contacto" className="hx-container py-16">
      <Reveal>
        <div className="group relative isolate overflow-hidden bg-gradient-to-r from-hx-red-deep via-hx-red to-hx-red-deep px-8 py-14 sm:px-14">
          {/* Barrido de luz que cruza el bloque al pasar el cursor. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/12 transition-transform duration-[1100ms] ease-[var(--ease-hx-out)] group-hover:translate-x-[420%]"
          />
          {/* Textura de puntos */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(0,0,0,0.55)_1px,transparent_1px)] [background-size:14px_14px]"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
                ¿Tienes un proyecto en mente?
              </h2>
              <p className="mt-3 max-w-lg text-sm text-white/85">
                Hablemos y construyamos algo extraordinario juntos.
              </p>
            </div>

            <Button
              href="https://wa.me/573160480641"
              variant="outline"
              arrow
              className="shrink-0 border-white/70 bg-black/10 hover:border-white hover:bg-black/25"
            >
              Hablemos
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
