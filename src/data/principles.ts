/**
 * Los seis principios forman el acrónimo H-Y-T-R-E-X.
 * `letter` es la inicial que la sección resalta al pasar el cursor.
 */
export interface Principle {
  letter: string;
  title: string;
  description: string;
  icon: "horizon" | "yield" | "technology" | "research" | "engineering" | "execution";
}

export const principles: Principle[] = [
  {
    letter: "H",
    title: "Horizon",
    description:
      "Exploramos nuevos horizontes para encontrar oportunidades donde otros no ven.",
    icon: "horizon",
  },
  {
    letter: "Y",
    title: "Yield",
    description:
      "Generamos resultados de valor que producen impacto real y sostenible en el tiempo.",
    icon: "yield",
  },
  {
    letter: "T",
    title: "Technology",
    description:
      "Usamos la tecnología como herramienta para crear soluciones escalables y eficientes.",
    icon: "technology",
  },
  {
    letter: "R",
    title: "Research",
    description:
      "Entendemos a fondo cada problema antes de diseñar cualquier solución.",
    icon: "research",
  },
  {
    letter: "E",
    title: "Engineering",
    description:
      "Construimos software sólido, mantenible y preparado para crecer.",
    icon: "engineering",
  },
  {
    letter: "X",
    title: "Execution",
    description:
      "Ejecutamos con disciplina y excelencia hasta entregar resultados que superan expectativas.",
    icon: "execution",
  },
];
