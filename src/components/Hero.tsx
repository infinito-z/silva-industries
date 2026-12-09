import { useState } from "react";
import { brief, hero } from "../content";
import { whatsappLink } from "../whatsapp";

type ChipGroupProps = {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

function ChipGroup({ label, options, value, onChange }: ChipGroupProps) {
  return (
    <fieldset className="chips">
      <legend>{label}</legend>
      <div className="chips__list">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className="chip"
            aria-pressed={value === option}
            onClick={() => onChange(value === option ? "" : option)}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Hero() {
  const [business, setBusiness] = useState("");
  const [need, setNeed] = useState("");

  const message = [
    "Hola, vi Silva Industries y quisiera cotizar un proyecto.",
    business && `Mi negocio es: ${business}.`,
    need && `Necesito: ${need}.`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <h1 className="hero__title">{hero.title}</h1>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__subtitle">{hero.subtitle}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#proyectos">
                Ver un proyecto de ejemplo
              </a>
              <a className="btn btn--ghost" href="#servicios">
                Qué hago
              </a>
            </div>
          </div>

          <div className="brief panel" aria-labelledby="brief-title">
            <h2 className="brief__title" id="brief-title">
              {brief.title}
            </h2>
            <p className="brief__lead">{brief.lead}</p>

            <ChipGroup label={brief.businessLabel} options={brief.businessOptions} value={business} onChange={setBusiness} />
            <ChipGroup label={brief.needLabel} options={brief.needOptions} value={need} onChange={setNeed} />

            <a className="btn btn--whatsapp btn--block" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
              {brief.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
