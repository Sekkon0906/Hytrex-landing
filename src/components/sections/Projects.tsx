import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Proyectos que generan impacto.
 *
 * Los logotipos de los clientes quedan PENDIENTES a propósito: hay que
 * solicitarlos y confirmar que se pueden usar. Mientras tanto se reservan
 * las seis casillas con su marco definitivo, de modo que sustituirlos sea
 * sólo cambiar el contenido de cada celda.
 */
const CLIENT_SLOTS = 6;

export function Projects() {
  return (
    <section id="proyectos" className="relative border-t border-white/6 py-24">
      <div className="hx-container grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading
            eyebrow="Proyectos que generan impacto"
            title={
              <>
                Ideas que se convierten
                <br />
                en <span className="text-hx-red">resultados reales.</span>
              </>
            }
            subtitle="Hemos trabajado con startups, empresas y organizaciones de diferentes industrias para construir productos que marcan la diferencia."
          />

          <Reveal delay={0.2} className="mt-10">
            <Button href="/equipo/juan-medina" variant="outline" arrow>
              Ver proyectos
            </Button>
          </Reveal>
        </div>

        {/* Retícula de clientes — a la espera de los logotipos */}
        <Reveal delay={0.12}>
          <div>
            <ul className="grid grid-cols-2 gap-px overflow-hidden border border-white/8 bg-white/8 sm:grid-cols-3">
              {Array.from({ length: CLIENT_SLOTS }).map((_, index) => (
                <li
                  key={index}
                  className="group flex aspect-[16/9] items-center justify-center bg-hx-900 transition-colors duration-500 hover:bg-hx-800"
                >
                  <span className="flex flex-col items-center gap-2 opacity-40 transition-opacity duration-500 group-hover:opacity-70">
                    {/* Marco vacío: mantiene la composición hasta tener el logo. */}
                    <svg
                      viewBox="0 0 40 40"
                      aria-hidden
                      className="h-7 w-7 text-hx-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <rect x="4" y="4" width="32" height="32" strokeDasharray="4 4" />
                      <path d="M14 22.5 18.5 18l4 4 3.5-3 4 4.5" strokeLinecap="round" />
                      <circle cx="15.5" cy="14.5" r="2" />
                    </svg>
                    <span className="text-[0.55rem] tracking-[0.2em] text-hx-400 uppercase">
                      Logo pendiente
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[0.7rem] leading-relaxed text-hx-400">
              Los logotipos de clientes se incorporarán una vez confirmemos con
              cada empresa la autorización para usar su marca.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
