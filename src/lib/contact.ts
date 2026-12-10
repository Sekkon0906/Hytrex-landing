/** Canales de contacto. Cambia aquí el número y se actualiza toda la página. */
export const WHATSAPP_NUMBER = "573160480641";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
