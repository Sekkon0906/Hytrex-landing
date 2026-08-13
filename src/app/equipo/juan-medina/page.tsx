import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Code,
  Flag,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PortraitFrame } from "@/components/profile/PortraitFrame";
import { ProjectCard } from "@/components/profile/ProjectCard";
import { SkillBars } from "@/components/profile/SkillBars";
import { Timeline } from "@/components/profile/Timeline";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SocialIcon, type SocialName } from "@/components/ui/SocialIcon";
import {
  achievements,
  education,
  experience,
  facts,
  juan,
  projects,
  skillGroups,
  skills,
  strengths,
  type Fact,
} from "@/data/juan";

export const metadata: Metadata = {
  title: "Juan Medina — Founder & CEO",
  description: juan.bio,
};

const factIcons: Record<Fact["icon"], typeof Calendar> = {
  calendar: Calendar,
  briefcase: Briefcase,
  pin: MapPin,
  flag: Flag,
  cap: GraduationCap,
  code: Code,
};

const contactLinks: Array<{ label: string; href: string; icon: SocialName }> = [
  { label: "LinkedIn", href: juan.linkedin, icon: "linkedin" },
  { label: "GitHub", href: juan.github, icon: "github" },
  { label: "WhatsApp", href: juan.whatsapp, icon: "whatsapp" },
];

/** Panel con el marco común de la ficha. */
function Panel({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`border border-white/8 bg-hx-900 p-7 ${className ?? ""}`}
    >
      <h2 className="text-[0.68rem] font-bold tracking-[0.2em] text-white uppercase">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function JuanMedinaPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-28 pb-4">
        <div className="hx-container space-y-5">
          {/* ---- Volver ------------------------------------------- */}
          <Reveal>
            <Link
              href="/#equipo"
              className="group inline-flex items-center gap-2 text-[0.62rem] font-bold tracking-[0.2em] text-hx-300 uppercase transition-colors hover:text-white"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ease-hx-out)] group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              Volver al equipo
            </Link>
          </Reveal>

          {/* ---- Cabecera ----------------------------------------- */}
          <Reveal>
            <section className="grid gap-10 border border-white/8 bg-hx-900 p-6 lg:grid-cols-[0.72fr_1.28fr] lg:p-8">
              <PortraitFrame name={juan.displayName} />

              <div className="flex flex-col justify-center">
                <p className="hx-eyebrow">{juan.role}</p>

                <h1 className="mt-4 text-4xl leading-none font-extrabold tracking-tight uppercase sm:text-5xl lg:text-6xl">
                  {juan.name} <span className="text-hx-red">{juan.lastName}</span>
                </h1>

                <p className="mt-3 text-[0.72rem] tracking-[0.14em] text-hx-400 uppercase">
                  {juan.fullName}
                </p>

                <p className="mt-5 text-sm text-hx-200">{juan.headline}</p>

                <p className="mt-5 max-w-2xl text-[0.82rem] leading-relaxed text-hx-300">
                  {juan.bio}
                </p>

                {/* Datos */}
                <dl className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {facts.map((fact) => {
                    const Icon = factIcons[fact.icon];
                    return (
                      <div key={fact.label} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-white/12 text-hx-300">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <div>
                          <dt className="text-[0.56rem] font-bold tracking-[0.18em] text-hx-400 uppercase">
                            {fact.label}
                          </dt>
                          <dd className="mt-1 text-[0.8rem] font-medium text-white">
                            {fact.value}
                          </dd>
                          {fact.detail && (
                            <dd className="text-[0.72rem] text-hx-400">{fact.detail}</dd>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </dl>

                {/* Contacto */}
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  {contactLinks.map(({ label, href, icon }) => (
                    <Link
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center border border-white/12 text-hx-300 transition-all duration-300 ease-[var(--ease-hx-out)] hover:-translate-y-0.5 hover:border-hx-red hover:text-white"
                    >
                      <SocialIcon name={icon} className="h-4 w-4" />
                    </Link>
                  ))}
                  <Link
                    href={`mailto:${juan.email}`}
                    aria-label="Correo"
                    className="flex h-11 w-11 items-center justify-center border border-white/12 text-hx-300 transition-all duration-300 ease-[var(--ease-hx-out)] hover:-translate-y-0.5 hover:border-hx-red hover:text-white"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                  <Link
                    href={juan.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 text-[0.68rem] font-semibold tracking-[0.14em] text-hx-300 uppercase underline-offset-4 transition-colors hover:text-hx-red hover:underline"
                  >
                    portafoliojmo.vercel.app
                  </Link>
                </div>
              </div>
            </section>
          </Reveal>

          {/* ---- Habilidades · Fortalezas · Logros ---------------- */}
          <div className="grid gap-5 lg:grid-cols-3">
            <Reveal>
              <Panel title="Habilidades principales" className="h-full">
                <SkillBars skills={skills} />

                <details className="group mt-7">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-2 border border-white/15 px-5 py-2.5 text-[0.62rem] font-bold tracking-[0.16em] text-white uppercase transition-colors hover:border-hx-red">
                    Ver todas las habilidades
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="h-3 w-3 transition-transform duration-300 group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>

                  <div className="mt-6 space-y-5">
                    {skillGroups.map((group) => (
                      <div key={group.title}>
                        <h3 className="text-[0.56rem] font-bold tracking-[0.18em] text-hx-red uppercase">
                          {group.title}
                        </h3>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="border border-white/10 px-2 py-1 text-[0.6rem] text-hx-300"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              </Panel>
            </Reveal>

            <Reveal delay={0.08}>
              <Panel title="Enfoque y fortalezas" className="h-full">
                <RevealGroup step={0.08} className="space-y-6">
                  {strengths.map((strength) => (
                    <RevealItem key={strength.title}>
                      <div className="group flex gap-4">
                        <span className="h-7 w-7 shrink-0 text-hx-red transition-transform duration-400 ease-[var(--ease-hx-out)] group-hover:scale-110">
                          <BrandIcon name={strength.icon} />
                        </span>
                        <div>
                          <h3 className="text-[0.82rem] font-semibold text-white">
                            {strength.title}
                          </h3>
                          <p className="mt-1.5 text-[0.76rem] leading-relaxed text-hx-400">
                            {strength.description}
                          </p>
                        </div>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </Panel>
            </Reveal>

            <Reveal delay={0.16}>
              <Panel title="Logros destacados" className="h-full">
                <RevealGroup step={0.08} className="space-y-6">
                  {achievements.map((achievement) => (
                    <RevealItem key={achievement.title}>
                      <div className="group flex gap-4">
                        <span
                          aria-hidden
                          className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center border border-hx-red/45 transition-colors duration-400 group-hover:bg-hx-red/12"
                        >
                          <span className="h-1.5 w-1.5 bg-hx-red" />
                        </span>
                        <div>
                          <h3 className="text-[0.82rem] font-semibold text-white">
                            {achievement.title}
                          </h3>
                          <p className="mt-1.5 text-[0.76rem] leading-relaxed text-hx-400">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </Panel>
            </Reveal>
          </div>

          {/* ---- Experiencia y formación -------------------------- */}
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <Panel title="Experiencia" className="h-full">
                <Timeline entries={experience} />
              </Panel>
            </Reveal>
            <Reveal delay={0.08}>
              <Panel title="Formación" className="h-full">
                <Timeline entries={education} />
              </Panel>
            </Reveal>
          </div>

          {/* ---- Portafolio --------------------------------------- */}
          <section id="portafolio" className="pt-14">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Reveal>
                  <p className="hx-eyebrow">Mi portafolio</p>
                </Reveal>
                <Reveal delay={0.06}>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    Proyectos que he construido.
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.12}>
                <Button href={juan.portfolio} variant="outline" arrow>
                  Ver todos los proyectos
                </Button>
              </Reveal>
            </div>

            <RevealGroup
              step={0.07}
              className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
            >
              {projects.map((project) => (
                <RevealItem key={project.name} className="h-full">
                  <ProjectCard project={project} />
                </RevealItem>
              ))}
            </RevealGroup>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
