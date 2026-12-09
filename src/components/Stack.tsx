import { stack } from "../content";
import SectionHeader from "./SectionHeader";

export default function Stack() {
  return (
    <section className="section" id="tecnologias" aria-labelledby="stack-title">
      <div className="wrap">
        <SectionHeader id="stack-title" index="04" title="Tecnologías con las que trabajo" />

        <dl className="stack">
          {stack.map((block) => (
            <div className="stack__block" key={block.group}>
              <dt>{block.group}</dt>
              <dd>{block.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
