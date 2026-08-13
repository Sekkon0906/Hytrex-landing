"use client";

import { cn } from "@/lib/cn";

/**
 * SILUETA DE RESPALDO — el "hueco" de cada integrante.
 *
 * Se dibuja mientras no exista foto ni clip real, y no es un relleno gris:
 * ejecuta exactamente el gesto que tendrán las fotografías definitivas, para
 * que la interacción se pueda revisar y aprobar antes de la sesión de fotos.
 *
 *   reposo → brazos a los costados
 *   hover  → da un paso al frente (escala con rebote) y cruza los brazos
 *
 * La articulación es real: cada brazo es un grupo que gira sobre el hombro y
 * contiene un antebrazo que gira sobre el codo.
 *
 * Signos de rotación (SVG gira en sentido horario porque el eje Y baja):
 *   · brazo izquierdo del espectador → negativo lo lleva hacia el centro
 *   · brazo derecho del espectador   → positivo lo lleva hacia el centro
 *
 * Los dos antebrazos terminan casi horizontales sobre el pecho, con unos
 * grados de diferencia entre ellos: así se leen cruzados y no superpuestos.
 */

interface FigurePlaceholderProps {
  /** El gesto se reproduce cuando la tarjeta está activa (hover o foco). */
  active: boolean;
  className?: string;
}

/* Articulaciones, en unidades del viewBox. */
const JOINTS = {
  left: { shoulder: { x: 92, y: 206 }, elbow: { x: 78, y: 292 } },
  right: { shoulder: { x: 208, y: 206 }, elbow: { x: 222, y: 292 } },
} as const;

/* Rotaciones del gesto. El antebrazo hereda la del hombro:
   izquierdo -22 + -46 =  -68 → cruza hacia la derecha, cayendo 22 grados
   derecho    22 +  78 =  100 → cruza hacia la izquierda, subiendo 10 grados
   Con esa separación cada mano queda junto al codo contrario y los dos
   antebrazos dibujan una X, en vez de solaparse en una única barra. */
const POSE = {
  left: { shoulder: -22, forearm: -46 },
  right: { shoulder: 22, forearm: 78 },
} as const;

/* Longitud del antebrazo. Corta lo justo para que la mano descanse sobre el
   bíceps opuesto y no sobresalga del torso. */
const FOREARM = 78;

const ARM_TRANSITION =
  "transition-transform duration-[620ms] ease-[var(--ease-hx-step)]";

/** Un brazo completo: húmero articulado en el hombro y antebrazo en el codo. */
function Arm({
  side,
  active,
}: {
  side: "left" | "right";
  active: boolean;
}) {
  const { shoulder, elbow } = JOINTS[side];
  const pose = POSE[side];
  // El antebrazo se dibuja hacia abajo y ligeramente hacia fuera.
  const wristDrift = side === "left" ? 4 : -4;

  return (
    <g
      className={ARM_TRANSITION}
      style={{
        transformBox: "view-box",
        transformOrigin: `${shoulder.x}px ${shoulder.y}px`,
        transform: `rotate(${active ? pose.shoulder : 0}deg)`,
      }}
    >
      {/* Húmero */}
      <path
        d={`M${shoulder.x} ${shoulder.y} L${elbow.x} ${elbow.y}`}
        stroke="url(#hx-figure-body)"
        strokeWidth="34"
        strokeLinecap="round"
        fill="none"
      />
      <g
        className={ARM_TRANSITION}
        style={{
          transformBox: "view-box",
          transformOrigin: `${elbow.x}px ${elbow.y}px`,
          transform: `rotate(${active ? pose.forearm : 0}deg)`,
        }}
      >
        {/* Antebrazo */}
        <path
          d={`M${elbow.x} ${elbow.y} L${elbow.x + wristDrift} ${elbow.y + FOREARM}`}
          stroke="url(#hx-figure-body)"
          strokeWidth="30"
          strokeLinecap="round"
          fill="none"
        />
        {/* Mano */}
        <ellipse
          cx={elbow.x + wristDrift + (side === "left" ? 1 : -1)}
          cy={elbow.y + FOREARM + 8}
          rx="13"
          ry="15"
          fill="url(#hx-figure-skin)"
        />
        {/* Filo de luz sobre el antebrazo: separa un brazo del otro
            cuando se superponen al cruzarse. */}
        <path
          d={`M${elbow.x} ${elbow.y} L${elbow.x + wristDrift} ${elbow.y + FOREARM}`}
          stroke="#454545"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          transform={`translate(${side === "left" ? -13 : 13} 0)`}
        />
      </g>
    </g>
  );
}

export function FigurePlaceholder({ active, className }: FigurePlaceholderProps) {
  return (
    <svg
      viewBox="0 0 300 420"
      className={cn("h-full w-full", className)}
      aria-hidden
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id="hx-figure-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#343434" />
          <stop offset="55%" stopColor="#1e1e1e" />
          <stop offset="100%" stopColor="#101010" />
        </linearGradient>
        <linearGradient id="hx-figure-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d3d3d" />
          <stop offset="100%" stopColor="#1d1d1d" />
        </linearGradient>
        {/* Luz de recorte por el borde izquierdo, como en la maqueta. */}
        <linearGradient id="hx-figure-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="20%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* El conjunto da el paso: crece desde la base del encuadre. */}
      <g
        className="transition-transform duration-[620ms] ease-[var(--ease-hx-step)]"
        style={{
          transformBox: "view-box",
          transformOrigin: "150px 420px",
          transform: active ? "scale(1.055)" : "scale(1)",
        }}
      >
        {/* --- TORSO ------------------------------------------------- */}
        {/* Cuello */}
        <path d="M134 140h32v42h-32z" fill="url(#hx-figure-skin)" />

        {/* Sudadera */}
        <path
          d="M150 168c-22 0-38 6-52 16-16 12-24 28-26 48l-6 188h168l-6-188c-2-20-10-36-26-48-14-10-30-16-52-16Z"
          fill="url(#hx-figure-body)"
        />

        {/* Luz de recorte sobre la sudadera */}
        <path
          d="M150 168c-22 0-38 6-52 16-16 12-24 28-26 48l-6 188h168l-6-188c-2-20-10-36-26-48-14-10-30-16-52-16Z"
          fill="url(#hx-figure-rim)"
        />

        {/* Capucha */}
        <path
          d="M108 176c10 16 25 24 42 24s32-8 42-24c-12-6-26-9-42-9s-30 3-42 9Z"
          fill="#1c1c1c"
        />
        {/* Cordones */}
        <path
          d="M136 196v54M164 196v54"
          stroke="#2c2c2c"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Emblema en el pecho */}
        <g opacity="0.9">
          <circle cx="150" cy="286" r="21" fill="none" stroke="#2a2a2a" strokeWidth="7" />
          <path
            d="M150 265a21 21 0 0 1 0 42"
            fill="none"
            stroke="var(--color-hx-red)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <text
            x="150"
            y="323"
            textAnchor="middle"
            fill="#6a6a6a"
            fontSize="11"
            letterSpacing="3.5"
            fontWeight="700"
          >
            HYTREX
          </text>
        </g>

        {/* --- CABEZA ------------------------------------------------ */}
        <ellipse cx="150" cy="94" rx="41" ry="49" fill="url(#hx-figure-skin)" />
        <path
          d="M109 88c0-25 18-42 41-42s41 17 41 42c-6-14-19-21-41-21s-35 7-41 21Z"
          fill="#101010"
        />
        <ellipse cx="150" cy="94" rx="41" ry="49" fill="url(#hx-figure-rim)" />

        {/* --- BRAZOS ------------------------------------------------
            Ambos van después del torso: al cruzarse, los antebrazos
            deben quedar POR DELANTE del pecho. El derecho se dibuja
            primero, así el izquierdo cae encima y cierra la cruz. */}
        <Arm side="right" active={active} />
        <Arm side="left" active={active} />
      </g>
    </svg>
  );
}
