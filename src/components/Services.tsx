import { services } from "../content";
import SectionHeader from "./SectionHeader";

export default function Services() {
  return (
    <section className="section" id="servicios" aria-labelledby="servicios-title">
      <div className="wrap">
        <SectionHeader id="servicios-title" index="01" title="Qué puedo construir para tu negocio" />

        <ul className="service-list">
          {services.map((service) => (
            <li className="service panel" key={service.title}>
              <h3 className="service__title">{service.title}</h3>
              <div className="service__body">
                <p>{service.description}</p>
                <p className="service__ideal">Ideal para: {service.idealFor}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
