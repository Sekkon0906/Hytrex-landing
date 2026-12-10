"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { MemberFigure } from "@/components/team/MemberFigure";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/cn";

interface TeamMemberCardProps {
  member: TeamMember;
}

/**
 * Un integrante dentro del pasillo de luz.
 *
 * En la retícula sólo se pinta el NOMBRE; el cargo queda reservado para la
 * ficha individual. El estado activo se dispara tanto con el cursor como con
 * el teclado, así que el gesto también existe para quien navega con tabulador.
 */
export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const [active, setActive] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);
  const hasProfile = Boolean(member.href);

  /**
   * En pantallas táctiles no hay cursor, así que el gesto no llegaría a verse
   * nunca. Ahí se dispara solo cuando la tarjeta queda centrada en pantalla:
   * al recorrer la sección, cada integrante da su paso al pasar por el medio.
   * En equipos con ratón no se activa: manda el hover.
   */
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;

    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "-42% 0px -42% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const body = (
    <>
      {/* --- Escenografía --------------------------------------------- */}
      {/* Haz cenital: un cono ancho y difuso que se abre y se enrojece.
          Va desenfocado para que no recorte la silueta con un borde duro. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-6 left-1/2 h-[86%] w-[78%] -translate-x-1/2 blur-xl",
          "[clip-path:polygon(30%_0,70%_0,104%_100%,-4%_100%)]",
          "transition-all duration-700 ease-[var(--ease-hx-out)]",
          active
            ? "bg-gradient-to-b from-hx-red/22 via-hx-red/6 to-transparent opacity-100"
            : "bg-gradient-to-b from-white/6 to-transparent opacity-70",
          member.featured && !active && "from-white/12",
        )}
      />

      {/* Tubos de luz verticales del pasillo, entre calle y calle. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-[6%] -left-px h-[76%] w-px transition-all duration-700",
          active
            ? "bg-hx-red/80 shadow-[0_0_18px_3px_rgba(225,6,0,0.5)]"
            : "bg-white/18 shadow-[0_0_10px_1px_rgba(255,255,255,0.12)]",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-[6%] -right-px h-[76%] w-px transition-all duration-700",
          active
            ? "bg-hx-red/80 shadow-[0_0_18px_3px_rgba(225,6,0,0.5)]"
            : "bg-white/18 shadow-[0_0_10px_1px_rgba(255,255,255,0.12)]",
        )}
      />

      {/* Charco de luz en el suelo, bajo la figura. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-[22%] left-1/2 h-16 w-[85%] -translate-x-1/2 rounded-[50%] blur-2xl transition-all duration-700",
          active ? "bg-hx-red/25" : "bg-white/6",
        )}
      />

      {/* --- Figura de medio cuerpo ----------------------------------- */}
      <span className="relative block aspect-[3/4] w-full overflow-hidden">
        <span className={cn("block h-full w-full", member.vacant && "opacity-25 grayscale")}>
          <MemberFigure media={member.media} name={member.name} active={active} />
        </span>

        {/* Sombra en el suelo: crece con el paso al frente. */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-4 bottom-0 h-8 rounded-[50%] blur-md transition-all duration-[620ms] ease-[var(--ease-hx-step)]",
            active ? "bg-black/85 scale-x-110" : "bg-black/60 scale-x-100",
          )}
        />
        {/* Difuminado inferior que funde la figura con el suelo. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-hx-ink to-transparent"
        />
      </span>

      {/* --- Nombre --------------------------------------------------- */}
      <span className="relative mt-5 block text-center">
        <span
          className={cn(
            "block text-[0.78rem] font-bold tracking-[0.22em] uppercase transition-colors duration-500",
            active || member.featured ? "text-hx-red" : "text-white",
          )}
        >
          {member.name}
        </span>
        <span className="mt-1.5 block text-[0.6rem] tracking-[0.16em] text-hx-400 uppercase">
          {member.role}
        </span>

        {/* Subrayado que se abre desde el centro. */}
        <span
          aria-hidden
          className={cn(
            "mx-auto mt-2 block h-px bg-hx-red transition-all duration-500 ease-[var(--ease-hx-out)]",
            active ? "w-10 opacity-100" : "w-0 opacity-0",
          )}
        />

        {/* Sólo los perfiles ya desarrollados anuncian su ficha. */}
        {hasProfile && (
          <span
            className={cn(
              "mt-2 block text-[0.55rem] tracking-[0.2em] text-hx-400 uppercase transition-all duration-500",
              active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            )}
          >
            Ver perfil
          </span>
        )}
      </span>
    </>
  );

  const shared = {
    ref: (node: HTMLElement | null) => {
      elementRef.current = node;
    },
    className: cn(
      "group relative flex flex-col justify-end outline-offset-8",
      hasProfile && "cursor-pointer",
    ),
    onMouseEnter: () => setActive(true),
    onMouseLeave: () => setActive(false),
    onFocus: () => setActive(true),
    onBlur: () => setActive(false),
  };

  if (hasProfile && member.href) {
    return (
      <Link href={member.href} aria-label={`Ver el perfil de ${member.name}`} {...shared}>
        {body}
      </Link>
    );
  }

  return (
    <div tabIndex={0} role="group" aria-label={member.name} {...shared}>
      {body}
    </div>
  );
}
