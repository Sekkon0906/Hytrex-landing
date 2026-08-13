export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: "layers" | "pen" | "automation" | "cloud" | "rocket";
  /** Se muestran al desplegar la tarjeta. */
  capabilities: string[];
}

export const services: Service[] = [
  {
    slug: "desarrollo-de-software",
    title: "Desarrollo de Software",
    description:
      "Aplicaciones web y móviles a la medida con tecnologías modernas y escalables.",
    icon: "layers",
    capabilities: ["Web apps", "Apps móviles", "APIs y microservicios", "Integraciones"],
  },
  {
    slug: "diseno-ui-ux",
    title: "Diseño UI/UX",
    description:
      "Experiencias digitales intuitivas, atractivas y centradas en el usuario.",
    icon: "pen",
    capabilities: ["Investigación", "Design systems", "Prototipado", "Accesibilidad"],
  },
  {
    slug: "automatizacion",
    title: "Automatización",
    description: "Procesos inteligentes que optimizan operaciones y ahorran tiempo.",
    icon: "automation",
    capabilities: ["Agentes con IA", "Workflows n8n", "Bots de WhatsApp", "Reportería"],
  },
  {
    slug: "consultoria-tecnologica",
    title: "Consultoría Tecnológica",
    description: "Estrategia y arquitectura para transformar tu visión en productos exitosos.",
    icon: "cloud",
    capabilities: ["Auditoría técnica", "Arquitectura", "Roadmap", "Acompañamiento"],
  },
  {
    slug: "productos-propios",
    title: "Productos Propios",
    description: "SaaS y herramientas que resuelven problemas específicos de industrias.",
    icon: "rocket",
    capabilities: ["Gestek Event OS", "Marca blanca", "Licenciamiento", "Soporte"],
  },
];
