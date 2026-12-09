import { useState } from "react";
import { brief, hero } from "../content";
import WhatsAppButton from "./WhatsAppButton";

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
        <p className="hero__eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__title">{hero.title}</h1>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__subtitle">{hero.subtitle}</p>
            <div className="hero__actions">
              <WhatsAppButton origin="hero">{hero.ctaWhatsapp}</WhatsAppButton>
              <a className="btn btn--ghost" href="#proyectos">
                {hero.ctaExample}
              </a>
            </div>
          </div>

          <div className="brief panel" id="brief" aria-labelledby="brief-title">
            <h2 className="brief__title" id="brief-title">
              {brief.title}
            </h2>
            <p className="brief__lead">{brief.lead}</p>

            <ChipGroup label={brief.businessLabel} options={brief.businessOptions} value={business} onChange={setBusiness} />
            <ChipGroup label={brief.needLabel} options={brief.needOptions} value={need} onChange={setNeed} />

            <WhatsAppButton message={message} origin="selector" className="btn btn--whatsapp btn--block">
              {brief.cta}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
