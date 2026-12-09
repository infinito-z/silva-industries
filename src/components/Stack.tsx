import { stack } from "../content";

export default function Stack() {
  return (
    <section className="section section--tint" aria-labelledby="stack-title">
      <div className="wrap">
        <h2 className="section__title" id="stack-title">
          Tecnologías con las que trabajo
        </h2>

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
