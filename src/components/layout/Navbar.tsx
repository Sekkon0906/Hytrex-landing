"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { LogoLockup } from "@/components/brand/LogoLockup";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

interface NavLink {
  label: string;
  href: string;
  /** id de la sección en la portada, para resaltar el enlace activo. */
  section?: string;
}

const links: NavLink[] = [
  { label: "Inicio", href: "/#inicio", section: "inicio" },
  { label: "Servicios", href: "/#servicios", section: "servicios" },
  { label: "Proyectos", href: "/#proyectos", section: "proyectos" },
  { label: "Proceso", href: "/#proceso", section: "proceso" },
  { label: "Equipo", href: "/#equipo", section: "equipo" },
  { label: "Contacto", href: "/#contacto", section: "contacto" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);

  // Fondo sólido en cuanto la página se despega del tope.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Enlace activo según la sección visible.
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = links
      .map((link) => link.section)
      .filter((id): id is string => Boolean(id))
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // El menú móvil bloquea el desplazamiento del fondo.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (link: NavLink) =>
    pathname === "/" ? link.section === active : pathname.startsWith(link.href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-hx-out)]",
        scrolled
          ? "border-b border-white/8 bg-black/85 py-3 backdrop-blur-xl"
          : "border-b border-transparent py-5",
      )}
    >
      <nav className="hx-container flex items-center justify-between gap-6">
        <LogoLockup />

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "group relative py-2 text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300",
                  isActive(link) ? "text-white" : "text-hx-300 hover:text-white",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-hx-red transition-all duration-400 ease-[var(--ease-hx-out)]",
                    isActive(link) ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/cotizar"
            className="hidden border border-hx-red/70 px-6 py-2.5 text-[0.68rem] font-bold tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:bg-hx-red sm:inline-block"
          >
            Cotizar
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={cn(
                "h-px w-6 bg-white transition-transform duration-300 ease-[var(--ease-hx-out)]",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-white transition-transform duration-300 ease-[var(--ease-hx-out)]",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE.out }}
            className="fixed inset-0 -z-10 bg-black/97 backdrop-blur-xl lg:hidden"
          >
            <ul className="hx-container flex h-full flex-col justify-center gap-2">
              {[...links, { label: "Cotizar", href: "/cotizar" }].map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + index * 0.05, ease: EASE.out }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/8 py-5 text-2xl font-bold tracking-tight text-white"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
