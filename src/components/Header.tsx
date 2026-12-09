import { useEffect, useRef, useState } from "react";
import { brand, nav } from "../content";
import { whatsappLink } from "../whatsapp";

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Menú tipo "disclosure": Esc o clic fuera lo cierran. Esc devuelve el foco al botón.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpen(false);
    };
    // Si la pantalla se ensancha, la navegación vuelve a la barra y el menú se cierra.
    const wide = window.matchMedia("(min-width: 720px)");
    const onWide = () => wide.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="wrap site-header__inner">
        <a className="logo" href="#top" aria-label={`${brand.name}, inicio`}>
          <span className="logo__mark" aria-hidden="true">
            S
          </span>
          <span className="logo__name">{brand.name}</span>
        </a>

        <nav className="site-nav" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="btn btn--whatsapp btn--small" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle__icon" aria-hidden="true" />
            <span className="menu-toggle__label">{open ? "Cerrar" : "Menú"}</span>
          </button>
        </div>
      </div>

      <nav id="menu-movil" className="mobile-menu" aria-label="Menú móvil" hidden={!open}>
        <ul className="wrap">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
