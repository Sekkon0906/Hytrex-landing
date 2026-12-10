/**
 * Proyectos del portafolio. Salen de los repositorios reales del equipo.
 * `category` alimenta los filtros de la sección de proyectos.
 */
export type ProjectCategory = "SaaS" | "Negocio" | "Móvil" | "IA" | "Web" | "3D";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  sector: string;
  summary: string;
  stack: string[];
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = ["SaaS", "Negocio", "IA", "Móvil", "Web", "3D"];

export const projects: Project[] = [
  {
    slug: "gestek",
    name: "GESTEK Event OS",
    category: "SaaS",
    sector: "Eventos",
    summary:
      "Plataforma de marca blanca para gestionar eventos: boletas con QR, pagos, equipo con roles y un agente de IA que ejecuta acciones reales.",
    stack: ["Next.js", "IA", "MercadoPago", "Webhooks"],
    featured: true,
  },
  {
    slug: "consultorio-estetico",
    name: "Consultorio estético",
    category: "Web",
    sector: "Salud",
    summary: "Sitio y panel clínico: agenda de citas, consentimientos firmados y copiloto de IA.",
    stack: ["Next.js", "Express", "PostgreSQL", "R2"],
  },
  {
    slug: "k-crunch-pos",
    name: "K-Crunch POS",
    category: "Negocio",
    sector: "Alimentos",
    summary: "Punto de venta con caja, cocina e inventario que sigue funcionando sin internet.",
    stack: ["React", "Offline-first", "Node.js"],
  },
  {
    slug: "coffeeops",
    name: "CoffeeOps",
    category: "Negocio",
    sector: "Café",
    summary: "Trazabilidad de lotes y calidad de taza para productores de café.",
    stack: ["React", "Express", "MySQL"],
  },
  {
    slug: "wallnut",
    name: "Wallnut",
    category: "Móvil",
    sector: "Educación",
    summary: "App universitaria que digitaliza las actividades del campus con una economía de puntos.",
    stack: ["React Native", "Expo", "Express"],
  },
  {
    slug: "ardy-ia",
    name: "Ardy IA",
    category: "IA",
    sector: "Educación",
    summary: "Tutor de idiomas por texto y voz con búsqueda web, RAG y memoria propia.",
    stack: ["FastAPI", "Llama 3.1", "Whisper", "ChromaDB"],
  },
  {
    slug: "piel-canela",
    name: "Piel Canela",
    category: "Negocio",
    sector: "Retail",
    summary: "Gestión de inventario para boutique, construida con arquitectura limpia.",
    stack: ["Vue 3", "Node.js", "MongoDB"],
  },
  {
    slug: "taberna-dnd",
    name: "Taberna 3D",
    category: "3D",
    sector: "Entretenimiento",
    summary: "Taberna en 3D para organizar partidas de rol, con CI/CD.",
    stack: ["3D", "Spring Boot", "CI/CD"],
  },
];
