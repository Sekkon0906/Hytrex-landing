import { HytrexOrb } from "@/components/brand/HytrexOrb";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";

interface ComingSoonProps {
  eyebrow: string;
  title: string;
  description: string;
}

/**
 * Página en preparación.
 *
 * La navegación y el pie de la maqueta enlazan a secciones que todavía no
 * existen. En lugar de dejar enlaces rotos —o de retirarlos y perder fidelidad
 * con el diseño— apuntan aquí, con el mismo lenguaje visual del resto.
 */
export function ComingSoon({ eyebrow, title, description }: ComingSoonProps) {
  return (
    <>
      <Navbar />

      <main className="relative flex flex-1 items-center overflow-hidden py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-hx-red/6 blur-[130px]"
        />

        <div className="hx-container relative flex flex-col items-center text-center">
          <div className="h-32 w-32 sm:h-40 sm:w-40">
            <HytrexOrb variant="hero" spinDuration={36} />
          </div>

          <p className="hx-eyebrow mt-12">{eyebrow}</p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight uppercase sm:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-hx-300">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/" arrow>
              Volver al inicio
            </Button>
            <Button href="/#contacto" variant="ghost" arrow>
              Escríbenos
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
