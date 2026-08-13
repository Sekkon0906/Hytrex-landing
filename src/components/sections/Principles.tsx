import { principles } from "@/data/principles";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

/**
 * Los seis principios deletrean H-Y-T-R-E-X.
 * Al pasar el cursor, la inicial gigante emerge detrás de la tarjeta.
 */
export function Principles() {
  return (
    <section id="principios" className="relative border-t border-white/6 bg-hx-900 py-24">
      <div className="hx-container">
        <SectionHeading
          eyebrow="Nuestros principios"
          title="El marco que guía todo lo que hacemos."
        />

        <RevealGroup
          step={0.07}
          className="mt-16 grid gap-px overflow-hidden border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
        >
          {principles.map((principle) => (
            <RevealItem key={principle.title} className="h-full">
              <article className="group relative flex h-full flex-col items-center gap-4 bg-hx-900 px-5 py-10 text-center transition-colors duration-500 hover:bg-hx-800">
                {/* Inicial fantasma */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-[7rem] font-extrabold text-white/0 transition-all duration-700 ease-[var(--ease-hx-out)] select-none group-hover:text-white/4"
                >
                  {principle.letter}
                </span>

                {/* Filo rojo superior */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-hx-red transition-transform duration-500 ease-[var(--ease-hx-out)] group-hover:scale-x-100"
                />

                <span className="relative h-11 w-11 text-white transition-transform duration-500 ease-[var(--ease-hx-out)] group-hover:-translate-y-1 group-hover:scale-110">
                  <BrandIcon name={principle.icon} />
                </span>

                <h3 className="relative text-[0.72rem] font-bold tracking-[0.2em] text-white uppercase">
                  {principle.title}
                </h3>

                <p className="relative text-[0.78rem] leading-relaxed text-hx-400">
                  {principle.description}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
