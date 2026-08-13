import { services } from "@/data/services";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="servicios" className="relative border-t border-white/6 bg-hx-900 py-24">
      <div className="hx-container">
        <SectionHeading
          eyebrow="Servicios"
          align="center"
          title="Soluciones digitales de extremo a extremo."
        />

        <RevealGroup
          step={0.08}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {services.map((service) => (
            <RevealItem key={service.slug} className="h-full">
              <article className="group hx-card relative flex h-full flex-col overflow-hidden p-7 transition-all duration-500 ease-[var(--ease-hx-out)] hover:-translate-y-1.5 hover:border-hx-red/45">
                {/* Resplandor que sigue al hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-16 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-hx-red/22 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <span className="relative h-10 w-10 text-white transition-transform duration-500 ease-[var(--ease-hx-out)] group-hover:scale-110">
                  <BrandIcon name={service.icon} />
                </span>

                <h3 className="relative mt-7 text-base leading-snug font-semibold text-white">
                  {service.title}
                </h3>

                <p className="relative mt-3 text-[0.8rem] leading-relaxed text-hx-400">
                  {service.description}
                </p>

                {/* Capacidades: se despliegan al pasar el cursor */}
                <ul className="relative grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[var(--ease-hx-out)] group-hover:grid-rows-[1fr]">
                  <li className="overflow-hidden">
                    <span className="mt-5 flex flex-wrap gap-1.5">
                      {service.capabilities.map((capability) => (
                        <span
                          key={capability}
                          className="border border-white/10 px-2 py-1 text-[0.6rem] tracking-wider text-hx-300 uppercase"
                        >
                          {capability}
                        </span>
                      ))}
                    </span>
                  </li>
                </ul>

                {/* Filo inferior */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-hx-red transition-transform duration-500 ease-[var(--ease-hx-out)] group-hover:scale-x-100"
                />
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.2} className="mt-14 flex justify-center">
          <Button href="/#contacto" variant="outline" arrow>
            Ver todos los servicios
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
