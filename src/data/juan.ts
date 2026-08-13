/**
 * Ficha completa de Juan Felipe Medina Orjuela.
 * Todo el contenido proviene de su hoja de vida y de la certificación
 * de Develovers Group S.A.S.
 */

export const juan = {
  /** Titular de la ficha: nombre corto, como en la maqueta. */
  name: "Juan",
  lastName: "Medina",
  /** Nombre legal completo, para la línea secundaria y los metadatos. */
  fullName: "Juan Felipe Medina Orjuela",
  displayName: "Juan Medina",
  role: "Founder & CEO",
  headline: "Ingeniero de Sistemas · Emprendedor · Desarrollador Full Stack",
  bio: "Apasionado por la tecnología y la creación de soluciones que generen impacto real. Me especializo en construir productos digitales escalables, integrar IA generativa en sistemas productivos y liderar equipos multidisciplinarios para convertir ideas en resultados.",
  location: "Ibagué, Colombia",
  phone: "+57 316 048 0641",
  email: "Juan.Medina@estudiantesunibague.edu.co",
  github: "https://github.com/Sekkon0906",
  portfolio: "https://portafoliojmo.vercel.app",
  linkedin: "#",
  whatsapp: "https://wa.me/573160480641",
} as const;

export interface Fact {
  label: string;
  value: string;
  detail?: string;
  icon: "calendar" | "briefcase" | "pin" | "flag" | "cap" | "code";
}

export const facts: Fact[] = [
  { label: "Experiencia", value: "+3 años", detail: "Desarrollo full-stack", icon: "briefcase" },
  { label: "Ubicación", value: "Ibagué, Colombia", icon: "pin" },
  {
    label: "Idiomas",
    value: "Español (Nativo)",
    detail: "Inglés (Intermedio)",
    icon: "flag",
  },
  {
    label: "Estudios",
    value: "Ingeniería de Sistemas",
    detail: "Universidad de Ibagué · Semestre 8 de 10",
    icon: "cap",
  },
  {
    label: "Especialidad",
    value: "Desarrollo Full Stack",
    detail: "Arquitectura de software e IA aplicada",
    icon: "code",
  },
  { label: "Proyectos", value: "7 entregados", detail: "5 en producción", icon: "calendar" },
];

export interface Skill {
  name: string;
  level: number;
}

export const skills: Skill[] = [
  { name: "JavaScript / TypeScript", level: 95 },
  { name: "React / Next.js", level: 92 },
  { name: "Node.js / Express", level: 88 },
  { name: "Supabase / PostgreSQL", level: 88 },
  { name: "IA Generativa (OpenAI, Groq, Gemini, Claude)", level: 85 },
  { name: "Angular 17", level: 78 },
  { name: "Python", level: 78 },
  { name: "Automatización (n8n, LangChain)", level: 80 },
  { name: "UI/UX & TailwindCSS", level: 82 },
  { name: "DevOps (Docker, Vercel, CI/CD)", level: 70 },
];

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Lenguajes",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C/C++", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks",
    items: [
      "React 18",
      "Next.js",
      "Angular 17",
      "TailwindCSS",
      "Flutter",
      "Laravel",
      "Three.js",
      "OpenGL",
      "TensorFlow",
      "Keras",
    ],
  },
  {
    title: "Backend / BD",
    items: [
      "Node.js (Express)",
      "Supabase",
      "PostgreSQL",
      "MySQL",
      "Firebase",
      "REST API",
      "Realtime",
    ],
  },
  {
    title: "IA / Automatización",
    items: ["OpenAI API", "Groq", "Gemini", "Anthropic Claude", "LangChain", "n8n"],
  },
  {
    title: "Integraciones",
    items: [
      "MercadoPago",
      "Whapi.cloud",
      "Web Push (VAPID)",
      "Cloudflare Turnstile",
      "Resend / Gmail SMTP",
    ],
  },
  {
    title: "Herramientas",
    items: ["Git", "GitHub", "Docker", "Vercel", "Postman", "Figma", "VS Code", "IntelliJ IDEA"],
  },
];

export interface Strength {
  title: string;
  description: string;
  icon: "strategy" | "leadership" | "problem" | "learning";
}

export const strengths: Strength[] = [
  {
    title: "Pensamiento estratégico",
    description: "Combino tecnología y negocio para crear soluciones con propósito.",
    icon: "strategy",
  },
  {
    title: "Liderazgo y gestión",
    description: "He liderado equipos y proyectos desde la ideación hasta la ejecución.",
    icon: "leadership",
  },
  {
    title: "Resolución de problemas",
    description: "Me apasiona resolver desafíos complejos con soluciones simples y escalables.",
    icon: "problem",
  },
  {
    title: "Aprendizaje constante",
    description: "Siempre en evolución, explorando nuevas tecnologías y metodologías.",
    icon: "learning",
  },
];

export interface Achievement {
  title: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    title: "Fundador de Hytrex",
    description:
      "Creé Hytrex con la visión de transformar ideas en productos digitales de impacto.",
  },
  {
    title: "Desarrollo de Gestek",
    description:
      "Lideré el desarrollo de una plataforma SaaS marca blanca para la gestión integral de eventos, certificada por Develovers Group S.A.S.",
  },
  {
    title: "Agentes de IA en producción",
    description:
      "Puse en marcha asistentes conversacionales con más de 50 acciones reales de negocio y failover entre tres proveedores de IA.",
  },
  {
    title: "Proyectos exitosos",
    description: "7 proyectos full-stack entregados, 5 de ellos actualmente en producción.",
  },
];

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  description: string;
  bullets?: string[];
}

export const experience: TimelineEntry[] = [
  {
    period: "2026 · Actualidad",
    title: "Founder & CEO",
    org: "Hytrex",
    description:
      "Lidero la estrategia, el desarrollo de productos y el crecimiento de la compañía.",
  },
  {
    period: "Mar. 2026 – Jul. 2026",
    title: "Desarrollo de plataforma Gestek",
    org: "Develovers Group S.A.S",
    description:
      "Análisis técnico, diseño, implementación e integración de la plataforma de gestión de eventos marca blanca, con flujos de desarrollo agéntico supervisado.",
  },
  {
    period: "2023 · Actualidad",
    title: "Desarrollador de Software Independiente",
    org: "Freelance · Ibagué, Colombia",
    description:
      "Diseño y entrega de proyectos full-stack para clientes y usuarios reales.",
    bullets: [
      "7 proyectos entregados, 5 en producción.",
      "IA generativa integrada en sistemas productivos: agentes de ventas por WhatsApp.",
      "Automatizaciones end-to-end con n8n e integraciones de pago con MercadoPago.",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    period: "Ene. 2022 – Dic. 2027",
    title: "Ingeniería de Sistemas",
    org: "Universidad de Ibagué",
    description:
      "Semestre 8 de 10. Estructuras de Datos, Algoritmos, POO, Bases de Datos, Sistemas Operativos, Redes, Ingeniería de Software, Inteligencia Artificial y Gráficas por Computador (OpenGL).",
  },
  {
    period: "2026",
    title: "Certificación de experiencia técnica",
    org: "Develovers Group S.A.S",
    description:
      "Certificación de participación en el desarrollo de la plataforma Gestek, expedida en Ibagué el 3 de agosto de 2026.",
  },
];

export interface Project {
  name: string;
  year: string;
  duration: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Enlace público al producto o al repositorio, si existe. */
  href?: string;
  linkLabel?: string;
  /** Color de acento del degradado de la miniatura. */
  accent: string;
}

export const projects: Project[] = [
  {
    name: "GESTEK Event OS",
    year: "2026",
    duration: "2 meses",
    summary: "SaaS marca blanca para la gestión integral de eventos, con asistente de IA.",
    highlights: [
      "Boletas con QR firmado (JWT), check-in y roles granulares.",
      "Gestbot: +50 acciones reales por lenguaje natural, con failover Groq → Gemini → Claude.",
      "Pagos con MercadoPago Checkout Pro y webhooks HMAC idempotentes.",
    ],
    stack: ["React 18", "Express 5", "Supabase", "PostgreSQL", "MercadoPago", "Web Push"],
    href: "https://gestor-eventos-frontend.vercel.app",
    linkLabel: "En producción",
    accent: "#6d3bff",
  },
  {
    name: "New Blood Premium BARF",
    year: "2026",
    duration: "1 mes",
    summary: "Panel administrativo y agente autónomo de ventas por WhatsApp.",
    highlights: [
      "Dashboard en tiempo real, ciclo completo de pedidos y descuento automático de stock.",
      "Agente «Diana»: saludo → cotización → pedido → pago → despacho, con audios e imágenes.",
      "Workflow diario de restock con recordatorio 3 días antes del agotamiento.",
    ],
    stack: ["React", "Supabase", "n8n", "LangChain", "GPT-4.1-mini", "Chart.js"],
    accent: "#e10600",
  },
  {
    name: "Wallnut",
    year: "2025",
    duration: "1 mes",
    summary: "Wallet universitaria gamificada para estudiantes, docentes y administradores.",
    highlights: [
      "Sistema de puntos Ardys para incentivar la participación en eventos académicos.",
      "Roles diferenciados con reglas propias de acumulación y canje.",
    ],
    stack: ["React", "Next.js", "TypeScript", "PostgreSQL"],
    accent: "#0f8f6b",
  },
  {
    name: "SorteosCCM",
    year: "2025",
    duration: "1 mes",
    summary: "Plataforma de rifas online para la comunidad de Caballos Colombianos de Paso.",
    highlights: [
      "Feature-Sliced + Clean Architecture sobre Angular 17 con SSR.",
      "Lógica de negocio en Supabase Edge Functions.",
    ],
    stack: ["Angular 17", "TypeScript", "Supabase", "PostgreSQL", "SSR"],
    href: "https://caballoscolombianosymas.com",
    linkLabel: "En producción",
    accent: "#b8860b",
  },
  {
    name: "Ardy-IA",
    year: "2024",
    duration: "4 meses",
    summary: "Aprendizaje de idiomas con IA: detecta el idioma y corrige en tiempo real.",
    highlights: [
      "Voz generada con Whisper e imágenes con DALL·E para práctica visual.",
      "Se adapta al nivel del usuario.",
    ],
    stack: ["Python", "OpenAI GPT-4", "Whisper", "DALL·E"],
    href: "https://github.com/Sekkon0906/Ardy-IA",
    linkLabel: "Ver código",
    accent: "#2563eb",
  },
  {
    name: "CoffeeOps",
    year: "2024",
    duration: "4 meses",
    summary: "SaaS de gestión para cafeterías y productores de café.",
    highlights: [
      "Inventarios, lotes, proveedores, documentos y equipo en un solo lugar.",
      "Analítica en tiempo real de la operación.",
    ],
    stack: ["React", "JavaScript", "SaaS"],
    href: "https://github.com/Sekkon0906/Coffee-management",
    linkLabel: "Ver código",
    accent: "#8b5e3c",
  },
  {
    name: "Consultorio Estético Dra. Juliet Medina",
    year: "2023",
    duration: "7 meses",
    summary: "Aplicación web full-stack para la gestión de una clínica estética.",
    highlights: [
      "Autenticación segura con NextAuth y panel de administración.",
      "Lideré el front-end completo en Next.js y la migración del back-end.",
    ],
    stack: ["React", "Next.js", "TypeScript", "NextAuth", "PostgreSQL"],
    accent: "#c2477f",
  },
];
