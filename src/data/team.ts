/**
 * EQUIPO HYTREX
 *
 * En la retícula del equipo sólo se muestra el NOMBRE. El resto de la
 * información vive en la ficha individual (por ahora sólo Juan Medina la
 * tiene desarrollada).
 *
 * Cada integrante reserva un HUECO DE MEDIA con tres capas opcionales.
 * Mientras no existan los archivos reales se dibuja una silueta de respaldo,
 * así la maqueta ya tiene su composición definitiva:
 *
 *   poster  → foto fija de medio cuerpo (estado de reposo)
 *   clip    → vídeo del gesto: da un paso al frente y cruza los brazos
 *   sprite  → alternativa al vídeo: sprite sheet horizontal del mismo gesto
 *
 * Especificaciones de captura y recorte: docs/ASSETS-EQUIPO.md
 */

export interface MemberSprite {
  /** Ruta a la hoja de sprites (fotogramas en una sola fila). */
  src: string;
  /** Número de fotogramas de la hoja. */
  frames: number;
  /** Duración de la reproducción completa, en milisegundos. */
  durationMs: number;
}

export interface MemberMedia {
  poster?: string;
  clip?: string;
  sprite?: MemberSprite;
}

export interface TeamMember {
  id: string;
  /** Lo único que se pinta bajo la figura. */
  name: string;
  /** Se reserva para la ficha individual, no para la retícula. */
  role: string;
  /** Sólo los perfiles desarrollados enlazan a su ficha. */
  href?: string;
  /** Destaca al integrante con foco propio dentro de la fila. */
  featured?: boolean;
  media: MemberMedia;
}

export const team: TeamMember[] = [
  {
    id: "julian-r",
    name: "Julián R.",
    role: "Full Stack Engineer",
    media: {},
  },
  {
    id: "maria-p",
    name: "María P.",
    role: "UX/UI Designer",
    media: {},
  },
  {
    id: "juan-medina",
    name: "Juan M.",
    role: "Founder & CEO",
    href: "/equipo/juan-medina",
    featured: true,
    media: {},
  },
  {
    id: "carlos-v",
    name: "Carlos V.",
    role: "DevOps Engineer",
    media: {},
  },
  {
    id: "laura-g",
    name: "Laura G.",
    role: "QA Engineer",
    media: {},
  },
];
