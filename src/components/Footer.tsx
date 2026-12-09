import { brand } from "../content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <p>
          © {new Date().getFullYear()} {brand.name}. {brand.slogan}.
        </p>
        <a href="#top">Volver arriba</a>
      </div>
    </footer>
  );
}
