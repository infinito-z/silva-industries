import { brand } from "./content";

/** Arma un enlace de WhatsApp con el mensaje ya escrito. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${brand.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
