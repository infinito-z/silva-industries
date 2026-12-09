import { brand, nav } from "../content";
import { whatsappLink } from "../whatsapp";

export default function Header() {
  return (
    <header className="site-header">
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

        <a className="btn btn--whatsapp btn--small" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </header>
  );
}
