export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: import("@/components/ui/BrandIcon").BrandIconName;
  /** Se muestran al desplegar la tarjeta. */
  capabilities: string[];
}

export const services: Service[] = [
  {
    slug: "landings-y-sitios-web",
    title: "Landings y sitios web",
    description: "Sitios rápidos, optimizados para SEO y pensados para convertir visitas en clientes.",
    icon: "pen",
    capabilities: ["Landing pages", "Sitios corporativos", "Portafolios", "SEO técnico"],
  },
  {
    slug: "plataformas-saas",
    title: "Plataformas y SaaS",
    description: "Productos web completos: usuarios, roles, pagos, paneles y marca blanca.",
    icon: "layers",
    capabilities: ["Web apps", "Multi-tenant", "Pasarelas de pago", "Paneles admin"],
  },
  {
    slug: "sistemas-de-negocio",
    title: "Sistemas de negocio",
    description: "Software a la medida para operar: punto de venta, inventario, citas y trazabilidad.",
    icon: "execution",
    capabilities: ["POS", "Inventario", "Agendamiento", "Trazabilidad"],
  },
  {
    slug: "apps-moviles",
    title: "Apps móviles",
    description: "Aplicaciones iOS y Android con una sola base de código y experiencia nativa.",
    icon: "rocket",
    capabilities: ["React Native / Expo", "Notificaciones", "Modo offline", "Publicación en tiendas"],
  },
  {
    slug: "ia-y-agentes",
    title: "Inteligencia artificial",
    description: "Asistentes y agentes que ejecutan acciones reales, entienden voz y consultan tus datos.",
    icon: "research",
    capabilities: ["Agentes con IA", "Chatbots", "RAG sobre documentos", "Voz y transcripción"],
  },
  {
    slug: "automatizacion",
    title: "Automatización e integraciones",
    description: "Conectamos tus herramientas y eliminamos el trabajo repetitivo.",
    icon: "automation",
    capabilities: ["Bots de WhatsApp", "Workflows n8n", "Webhooks y APIs", "Reportería"],
  },
  {
    slug: "arquitectura-y-backend",
    title: "Arquitectura y backend",
    description: "APIs, microservicios y bases de datos diseñadas para crecer sin rehacer todo.",
    icon: "engineering",
    capabilities: ["APIs REST", "Microservicios", "Bases de datos", "Cloud y DevOps"],
  },
  {
    slug: "videojuegos-y-3d",
    title: "Videojuegos y 3D",
    description: "Experiencias interactivas, juegos y entornos 3D para web y escritorio.",
    icon: "technology",
    capabilities: ["Juegos web", "Entornos 3D", "Gamificación", "Experiencias interactivas"],
  },
  {
    slug: "consultoria",
    title: "Consultoría tecnológica",
    description: "Te ayudamos a decidir qué construir, con qué y en qué orden.",
    icon: "strategy",
    capabilities: ["Auditoría técnica", "Arquitectura", "Roadmap", "Acompañamiento"],
  },
];
