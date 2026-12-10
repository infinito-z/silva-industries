import { process, sections } from "../content";
import SectionHeader from "./SectionHeader";

const colors = ["pill--coral", "pill--marigold", "pill--sky", "pill--mocha"];

export default function Process() {
  return (
    <section className="section" id="proceso" aria-labelledby="proceso-title">
      <div className="wrap">
        <SectionHeader id="proceso-title" {...sections.process} />

        {/* Tablero tipo kanban: las columnas son los pasos, en orden. */}
        <ol className="kanban">
          {process.map((step, index) => (
            <li className="column" key={step.title}>
              <h3 className="column__title">
                <span className={`pill ${colors[index % colors.length]}`}>
                  {index + 1}. {step.title}
                </span>
              </h3>
              <div className="task">
                <p>{step.description}</p>
                <p className="task__tag">{step.tag}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
