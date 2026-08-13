import Link from "next/link";
import { HytrexOrb } from "@/components/brand/HytrexOrb";
import { Wordmark } from "@/components/brand/Wordmark";
import { SocialIcon, type SocialName } from "@/components/ui/SocialIcon";

const columns = [
  {
    title: "Navegación",
    links: [
      { label: "Inicio", href: "/#inicio" },
      { label: "Servicios", href: "/#servicios" },
      { label: "Proyectos", href: "/#proyectos" },
      { label: "Equipo", href: "/#equipo" },
      { label: "Blog", href: "/blog" },
      { label: "Contacto", href: "/#contacto" },
    ],
  },
  {
    title: "Servicios",
    links: [
      { label: "Desarrollo de Software", href: "/#servicios" },
      { label: "UI/UX Design", href: "/#servicios" },
      { label: "Automatización", href: "/#servicios" },
      { label: "Consultoría", href: "/#servicios" },
      { label: "Productos Propios", href: "/#servicios" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Nosotros", href: "/#nosotros" },
      { label: "Trabaja con nosotros", href: "/#contacto" },
      { label: "Políticas", href: "/politicas" },
      { label: "Términos y condiciones", href: "/terminos" },
      { label: "Privacidad", href: "/privacidad" },
    ],
  },
];

const socials: Array<{ label: string; href: string; icon: SocialName }> = [
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "X", href: "#", icon: "x" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "GitHub", href: "https://github.com/Sekkon0906", icon: "github" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-hx-ink pt-20 pb-10">
      <div className="hx-container">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Identidad */}
          <div>
            <div className="flex items-center gap-4">
              <span className="h-14 w-14 shrink-0">
                <HytrexOrb variant="mark" spinDuration={44} />
              </span>
              <Wordmark size="md" tagline />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-hx-400">
              Transformamos ideas en soluciones tecnológicas de alto impacto que
              impulsan negocios y mejoran vidas.
            </p>
          </div>

          {/* Enlaces */}
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[0.68rem] font-bold tracking-[0.2em] text-white uppercase">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-hx-400 transition-colors duration-300 hover:text-white"
                    >
                      <span
                        aria-hidden
                        className="h-px w-0 bg-hx-red transition-all duration-300 ease-[var(--ease-hx-out)] group-hover:w-3"
                      />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Redes */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-xs text-hx-400">
            © {new Date().getFullYear()} Hytrex. Todos los derechos reservados.
          </p>

          <ul className="flex items-center gap-3">
            {socials.map(({ label, href, icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/12 text-hx-300 transition-all duration-300 ease-[var(--ease-hx-out)] hover:-translate-y-0.5 hover:border-hx-red hover:text-white"
                >
                  <SocialIcon name={icon} className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
