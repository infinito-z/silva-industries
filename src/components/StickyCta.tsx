import { useEffect, useState } from "react";
import { sticky } from "../content";
import WhatsAppButton from "./WhatsAppButton";

/** Barra fija con WhatsApp para móvil: aparece cuando el selector del hero ya salió de pantalla. */
export default function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("brief");
    if (!target || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      // Visible solo cuando el selector quedó arriba (ya pasó), no cuando aún falta llegar.
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky-cta" data-visible={visible}>
      <WhatsAppButton origin="barra-fija" className="btn btn--whatsapp btn--block">
        {sticky.label}
      </WhatsAppButton>
    </div>
  );
}
