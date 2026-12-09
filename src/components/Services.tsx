import { services } from "../content";

export default function Services() {
  return (
    <section className="section" id="servicios" aria-labelledby="servicios-title">
      <div className="wrap">
        <h2 className="section__title" id="servicios-title">
          Qué puedo construir para tu negocio
        </h2>

        <ul className="service-list">
          {services.map((service) => (
            <li className="service" key={service.title}>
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
