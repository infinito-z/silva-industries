import { projects, type Case, type RealCase } from "../content";
import SectionHeader from "./SectionHeader";
import WhatsAppButton from "./WhatsAppButton";

/** Maqueta del sitio de ejemplo, dibujada con CSS para no depender de imágenes. */
function DessertMockup() {
  const items = [
    { name: "Torta de lúcuma", price: "S/ 68" },
    { name: "Alfajores x12", price: "S/ 24" },
    { name: "Suspiro limeño", price: "S/ 9" },
  ];

  return (
    <div className="mock" role="img" aria-label="Diseño de ejemplo del sitio Postres Lúcuma en una ventana de navegador. No es un cliente real.">
      <p className="mock__badge" aria-hidden="true">
        Ejemplo · no es un cliente real
      </p>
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

// Maquetas dibujadas a mano para casos conceptuales (clave = id del caso).
const mockups: Record<string, () => React.JSX.Element> = {
  "postres-lucuma": DessertMockup,
};

function RealCaseDetails({ item }: { item: RealCase }) {
  return (
    <dl className="project__facts">
      <div>
        <dt>Problema</dt>
        <dd>{item.problem}</dd>
      </div>
      <div>
        <dt>Solución</dt>
        <dd>{item.solution}</dd>
      </div>
      {item.result && (
        <div>
          <dt>Resultado</dt>
          <dd>{item.result}</dd>
        </div>
      )}
    </dl>
  );
}

function CaseCard({ item }: { item: Case }) {
  const Mockup = item.status === "conceptual" ? mockups[item.id] : undefined;

  return (
    <article className="project panel">
      {item.status === "real" && item.image ? (
        <img className="project__image" src={item.image.src} alt={item.image.alt} loading="lazy" decoding="async" />
      ) : (
        Mockup && <Mockup />
      )}

      <div className="project__body">
        <p className="tag">{item.status === "conceptual" ? "Proyecto conceptual" : `Cliente real · ${item.sector}`}</p>
        <h3 className="project__name">{item.name}</h3>
        <p>{item.summary}</p>
        {item.status === "real" && <RealCaseDetails item={item} />}
        <ul className="project__list">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        {item.stack.length > 0 && <p className="project__stack">Hecho con {item.stack.join(", ")}.</p>}
        {item.status === "real" && item.href && (
          <a className="btn btn--primary btn--small" href={item.href} target="_blank" rel="noopener noreferrer">
            Ver el sitio
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const { cases, openSlot } = projects;
  const hasRealCase = cases.some((item) => item.status === "real");

  return (
    <section className="section" id="proyectos" aria-labelledby="proyectos-title">
      <div className="wrap">
        <SectionHeader id="proyectos-title" index="03" title="Proyectos" />

        <div className="projects">
          {cases.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}

          {!hasRealCase && (
            <aside className="slot">
              <h3 className="slot__title">{openSlot.title}</h3>
              <p>{openSlot.description}</p>
              <WhatsAppButton
                origin="proyectos"
                className="btn btn--ghost"
                message="Hola, tengo un negocio y me interesa que trabajemos juntos."
              >
                Escríbeme
              </WhatsAppButton>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
