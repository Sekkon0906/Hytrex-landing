import { HytrexOrb } from "@/components/brand/HytrexOrb";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stats = [
  { value: 10, suffix: "+", label: "Proyectos lanzados" },
  { value: 98, suffix: "%", label: "Clientes satisfechos" },
  { value: null, display: "24/7", label: "Comprometidos con tu éxito" },
] as const;

export function About() {
  return (
    <section id="nosotros" className="relative overflow-hidden border-t border-white/6 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-0 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full bg-hx-red/6 blur-[140px]"
      />

      <div className="hx-container relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Somos Hytrex"
            title={
              <>
                Más que código,
                <br />
                construimos <span className="text-hx-red">futuro.</span>
              </>
            }
            subtitle="Somos un estudio de ingeniería digital que combina estrategia, diseño, ingeniería y automatización para crear productos que resuelven problemas reales y generan crecimiento."
          />

          <dl className="mt-12 grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <Reveal key={stat.label} delay={0.1}>
                <div>
                  <dt className="text-3xl font-extrabold text-hx-red sm:text-4xl">
                    {stat.value === null ? (
                      stat.display
                    ) : (
                      <Counter to={stat.value} suffix={stat.suffix} />
                    )}
                  </dt>
                  <dd className="mt-2 text-xs leading-snug text-hx-400">{stat.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2} className="mt-10">
            <Button href="/equipo/juan-medina" variant="outline">
              Conoce nuestra historia
            </Button>
          </Reveal>
        </div>

        {/* Escenografía del símbolo */}
        <Reveal delay={0.12}>
          <div className="relative mx-auto aspect-square w-full max-w-lg">
            {/* Niebla */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_60%,rgba(225,6,0,0.16),transparent_62%)] blur-2xl"
            />
            <div className="relative h-full w-full [transform:perspective(1200px)_rotateX(6deg)]">
              <HytrexOrb variant="hero" spinDuration={44} />
            </div>
            {/* Suelo reflectante */}
            <div
              aria-hidden
              className="absolute inset-x-10 bottom-2 h-24 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(225,6,0,0.22),transparent_70%)] blur-xl"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
