import { projects } from "../content";
import SectionHeader from "./SectionHeader";
import { whatsappLink } from "../whatsapp";

/** Maqueta del sitio de ejemplo, dibujada con CSS para no depender de imágenes. */
function DessertMockup() {
  const items = [
    { name: "Torta de lúcuma", price: "S/ 68" },
    { name: "Alfajores x12", price: "S/ 24" },
    { name: "Suspiro limeño", price: "S/ 9" },
  ];

  return (
    <div className="mock" role="img" aria-label="Vista previa del sitio conceptual Postres Lúcuma en una ventana de navegador">
      <div className="mock__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>postreslucuma.pe</em>
      </div>
      <div className="mock__page" aria-hidden="true">
        <div className="mock__nav">
          <strong>Postres Lúcuma</strong>
          <span>Carta</span>
          <span>Pedidos</span>
        </div>
        <div className="mock__hero">
          <strong>Dulces hechos en casa</strong>
          <span className="mock__button">Pedir por WhatsApp</span>
        </div>
        <div className="mock__grid">
          {items.map((item) => (
            <div className="mock__item" key={item.name}>
              <div className="mock__photo" />
              <span>{item.name}</span>
              <b>{item.price}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { featured, openSlot } = projects;

  return (
    <section className="section" id="proyectos" aria-labelledby="proyectos-title">
      <div className="wrap">
        <SectionHeader id="proyectos-title" index="03" title="Proyectos" />

        <div className="projects">
          <article className="project panel">
            <DessertMockup />
            <div className="project__body">
              <p className="tag">{featured.tag}</p>
              <h3 className="project__name">{featured.name}</h3>
              <p>{featured.summary}</p>
              <ul className="project__list">
                {featured.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="project__stack">Hecho con {featured.stack.join(", ")}.</p>
            </div>
          </article>

          <aside className="slot">
            <h3 className="slot__title">{openSlot.title}</h3>
            <p>{openSlot.description}</p>
            <a
              className="btn btn--ghost"
              href={whatsappLink("Hola, tengo un negocio y me interesa que trabajemos juntos.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbeme
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
