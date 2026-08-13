import type { TimelineEntry } from "@/data/juan";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

/**
 * Línea de tiempo vertical.
 * El hilo rojo une los hitos y cada punto crece al pasar el cursor.
 */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <RevealGroup step={0.1} className="relative">
      {/* Hilo */}
      <span
        aria-hidden
        className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-hx-red via-hx-red/35 to-transparent"
      />

      <ol className="space-y-9">
        {entries.map((entry) => (
          <RevealItem key={`${entry.period}-${entry.title}`}>
            <li className="group relative pl-8">
              {/* Punto */}
              <span
                aria-hidden
                className="absolute top-1.5 left-0 block h-[11px] w-[11px] rounded-full border-2 border-hx-red bg-hx-ink transition-all duration-400 ease-[var(--ease-hx-out)] group-hover:scale-125 group-hover:bg-hx-red"
              />

              <p className="text-[0.62rem] font-bold tracking-[0.18em] text-hx-red uppercase">
                {entry.period}
              </p>
              <h4 className="mt-2 text-sm font-semibold text-white">{entry.title}</h4>
              <p className="text-[0.72rem] text-hx-400">{entry.org}</p>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-hx-300">
                {entry.description}
              </p>

              {entry.bullets && (
                <ul className="mt-3 space-y-1.5">
                  {entry.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2 text-[0.75rem] leading-relaxed text-hx-400"
                    >
                      <span aria-hidden className="mt-[7px] h-px w-2.5 shrink-0 bg-hx-red" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </RevealItem>
        ))}
      </ol>
    </RevealGroup>
  );
}
