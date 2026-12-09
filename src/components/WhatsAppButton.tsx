import type { ReactNode } from "react";
import { track, whatsappLink } from "../whatsapp";

type Props = {
  /** Mensaje ya escrito (opcional). */
  message?: string;
  /** Dónde está el botón; sirve para medir de qué lugar llegan los clics. */
  origin: string;
  className?: string;
  children: ReactNode;
};

/** Enlace a WhatsApp con el aspecto de un botón. */
export default function WhatsAppButton({ message, origin, className = "btn btn--whatsapp", children }: Props) {
  return (
    <a
      className={className}
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { origen: origin })}
    >
      {children}
    </a>
  );
}
