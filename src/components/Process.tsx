import { process } from "../content";
import SectionHeader from "./SectionHeader";

export default function Process() {
  return (
    <section className="section" id="proceso" aria-labelledby="proceso-title">
      <div className="wrap">
        <SectionHeader id="proceso-title" index="02" title="Cómo trabajamos" />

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
