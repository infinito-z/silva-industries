import { sections, services } from "../content";
import SectionHeader from "./SectionHeader";

// Fragmentos de producto que ilustran cada servicio (decorativos).
const fragments = {
  web: (
    <div className="frag" aria-hidden="true">
      <p className="frag__title">Carta</p>
      <p className="frag__row">
        <span>Torta de lúcuma</span>
        <b>S/ 68</b>
      </p>
      <p className="frag__row">
        <span>Alfajores x12</span>
        <b>S/ 24</b>
      </p>
      <p className="frag__row">
        <span>Suspiro limeño</span>
        <b>S/ 9</b>
      </p>
      <p className="frag__button">Pedir por WhatsApp</p>
    </div>
  ),
  sistema: (
    <div className="board" aria-hidden="true">
      {[
        ["Nuevo", "Torta para sábado", "pill--coral"],
        ["Preparando", "Alfajores x24", "pill--marigold"],
        ["Entregado", "Suspiros x6", "pill--sky"],
      ].map(([status, order, color]) => (
        <div className="frag" key={status}>
          <span className={`pill ${color}`}>{status}</span>
          <p>{order}</p>
        </div>
      ))}
    </div>
  ),
  mejora: (
    <div className="before-after" aria-hidden="true">
      <div className="frag frag--cramped">
        <p className="frag__title">Antes</p>
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="frag">
        <p className="frag__title">Después</p>
        <i className="big" />
        <i />
        <p className="frag__button">Escribir</p>
      </div>
    </div>
  ),
};

export default function Services() {
  return (
    <section className="section" id="servicios" aria-labelledby="servicios-title">
      <div className="wrap">
        <SectionHeader id="servicios-title" {...sections.services} />

        <ul className="features">
          {services.map((service) => (
            <li className={`feature feature--${service.id}`} key={service.id}>
              <div className="feature__copy">
                <h3 className="feature__title">{service.title}</h3>
                <p>{service.description}</p>
                <p className="feature__ideal">Ideal para: {service.idealFor}</p>
              </div>
              {fragments[service.id]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
