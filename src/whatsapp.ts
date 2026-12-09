import { brand } from "./content";

/** Arma un enlace de WhatsApp con el mensaje ya escrito. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${brand.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Punto único para medir eventos (por ejemplo, clics en WhatsApp).
 * Hoy no hace nada. Cuando elijas una analítica sin cookies (GoatCounter, Plausible, Umami),
 * conéctala aquí y todos los botones quedan medidos sin tocar los componentes.
 */
export function track(_event: string, _detail?: Record<string, string>): void {
  // sin analítica todavía
}
