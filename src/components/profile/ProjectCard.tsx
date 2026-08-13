import Link from "next/link";

import type { Project } from "@/data/juan";

/**
 * Tarjeta de proyecto del portafolio.
 * La miniatura es un degradado generado a partir del color de acento del
 * proyecto: no depende de capturas de pantalla que todavía no existen, y
 * mantiene la retícula coherente.
 */
export function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      {/* Miniatura */}
      <span className="relative block aspect-[16/10] overflow-hidden">
        <span
          aria-hidden
          className="absolute inset-0 transition-transform duration-[900ms] ease-[var(--ease-hx-out)] group-hover:scale-110"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 25%, ${project.accent}bb, transparent 62%), linear-gradient(140deg, ${project.accent}55, #0a0a0a 68%)`,
          }}
        />
        {/* Retícula técnica */}
        <span
          aria-hidden
          className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:26px_26px]"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-hx-900 via-transparent to-transparent"
        />

        <span className="absolute top-3 left-3 flex gap-2">
          <span className="bg-black/55 px-2 py-1 text-[0.55rem] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-sm">
            {project.year}
          </span>
          <span className="bg-black/55 px-2 py-1 text-[0.55rem] tracking-[0.14em] text-hx-200 uppercase backdrop-blur-sm">
            {project.duration}
          </span>
        </span>

        {project.linkLabel && (
          <span className="absolute right-3 bottom-3 flex items-center gap-1.5 bg-hx-red px-2 py-1 text-[0.55rem] font-bold tracking-[0.14em] text-white uppercase">
            <span aria-hidden className="relative flex h-1.5 w-1.5">
              <span
                className="absolute inset-0 rounded-full bg-white"
                style={{ animation: "hx-ping 2s var(--ease-hx-out) infinite" }}
              />
              <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            {project.linkLabel}
          </span>
        )}
      </span>

      {/* Cuerpo */}
      <span className="flex flex-1 flex-col p-5">
        <span className="flex items-start justify-between gap-3">
          <span className="text-sm leading-snug font-semibold text-white">
            {project.name}
          </span>
          {project.href && (
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hx-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-hx-red"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          )}
        </span>

        <span className="mt-2 text-[0.76rem] leading-relaxed text-hx-400">
          {project.summary}
        </span>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 text-[0.72rem] leading-relaxed text-hx-300"
            >
              <span aria-hidden className="mt-[7px] h-px w-2 shrink-0 bg-hx-red" />
              {highlight}
            </li>
          ))}
        </ul>

        <span className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-white/10 px-2 py-1 text-[0.58rem] tracking-wider text-hx-300 uppercase"
            >
              {tech}
            </span>
          ))}
        </span>
      </span>
    </>
  );

  const className =
    "group relative flex h-full flex-col overflow-hidden border border-white/8 bg-hx-900 transition-all duration-500 ease-[var(--ease-hx-out)] hover:-translate-y-1.5 hover:border-hx-red/45";

  if (project.href) {
    return (
      <Link
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
      </Link>
    );
  }

  return <article className={className}>{body}</article>;
}
