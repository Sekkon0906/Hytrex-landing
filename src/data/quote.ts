/**
 * Opciones del cotizador. Los precios son RANGOS DE EJEMPLO en COP:
 * ajústalos aquí cuando definan sus tarifas reales.
 */
export interface QuoteOption {
  id: string;
  label: string;
  hint?: string;
  /** Rango base en millones de pesos. */
  base?: [number, number];
  /** Suma a la estimación, en millones. */
  add?: number;
  /** Multiplica la estimación (urgencia). */
  factor?: number;
}

export const projectTypes: QuoteOption[] = [
  { id: "landing", label: "Landing o sitio web", hint: "Presencia y captación", base: [1.5, 4] },
  { id: "saas", label: "Plataforma web / SaaS", hint: "Usuarios, paneles, roles", base: [12, 40] },
  { id: "negocio", label: "Sistema de negocio", hint: "POS, inventario, citas", base: [8, 25] },
  { id: "movil", label: "App móvil", hint: "iOS y Android", base: [15, 45] },
  { id: "ia", label: "IA o automatización", hint: "Agentes, bots, flujos", base: [4, 20] },
  { id: "juego", label: "Videojuego o 3D", hint: "Experiencias interactivas", base: [10, 40] },
  { id: "otro", label: "Otro / no estoy seguro", hint: "Lo definimos juntos", base: [3, 30] },
];

export const features: QuoteOption[] = [
  { id: "login", label: "Inicio de sesión y roles", add: 2 },
  { id: "pagos", label: "Pagos en línea", add: 3 },
  { id: "admin", label: "Panel de administración", add: 3 },
  { id: "ia", label: "Asistente con IA", add: 4 },
  { id: "whatsapp", label: "Integración con WhatsApp", add: 2 },
  { id: "reportes", label: "Reportes y estadísticas", add: 2 },
  { id: "multi", label: "Varios idiomas", add: 1.5 },
  { id: "diseno", label: "Diseño de marca / UI desde cero", add: 2.5 },
];

export const timelines: QuoteOption[] = [
  { id: "flex", label: "Sin prisa", hint: "Más de 3 meses", factor: 0.95 },
  { id: "normal", label: "Normal", hint: "1 a 3 meses", factor: 1 },
  { id: "urgente", label: "Urgente", hint: "Menos de 1 mes", factor: 1.3 },
];

export const budgets: QuoteOption[] = [
  { id: "b1", label: "Menos de $5 M" },
  { id: "b2", label: "$5 M – $15 M" },
  { id: "b3", label: "$15 M – $40 M" },
  { id: "b4", label: "Más de $40 M" },
  { id: "b0", label: "Aún no lo sé" },
];
