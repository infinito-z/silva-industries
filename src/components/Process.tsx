import { process } from "../content";

export default function Process() {
  return (
    <section className="section section--tint" id="proceso" aria-labelledby="proceso-title">
      <div className="wrap">
        <h2 className="section__title" id="proceso-title">
          Cómo trabajamos
        </h2>

        <ol className="steps">
          {process.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step__number" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="step__title">{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
