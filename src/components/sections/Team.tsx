import { team } from "@/data/team";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * El pasillo del equipo.
 * Fondo oscuro con luz cenital; cada integrante ocupa una calle y reacciona
 * de forma independiente al cursor.
 */
export function Team() {
  return (
    <section
      id="equipo"
      className="relative overflow-hidden border-t border-white/6 bg-hx-ink py-24"
    >
      {/* Suelo y neblina del pasillo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgba(225,6,0,0.09),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.9),transparent_35%,transparent_70%,rgba(0,0,0,0.95))]"
      />

      <div className="hx-container relative">
        <SectionHeading
          eyebrow="El equipo"
          align="center"
          title={
            <>
              Los ingenieros detrás de <span className="text-hx-red">Hytrex</span>.
            </>
          }
          subtitle={
            <>
              {/* El texto se adapta al dispositivo: con ratón el gesto lo
                  dispara el cursor; en pantallas táctiles, el propio scroll. */}
              <span className="hidden [@media(hover:hover)]:inline">
                Pasa el cursor sobre cada ingeniero para verlos avanzar.
              </span>
              <span className="[@media(hover:hover)]:hidden">
                Desliza para ver avanzar a cada ingeniero.
              </span>
            </>
          }
        />

        <RevealGroup
          step={0.1}
          className="mt-20 mx-auto grid max-w-4xl grid-cols-1 gap-x-6 gap-y-14 min-[420px]:grid-cols-2 sm:grid-cols-3"
        >
          {team.map((member) => (
            <RevealItem key={member.id} className="h-full">
              <TeamMemberCard member={member} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
