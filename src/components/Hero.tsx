import { useState } from "react";
import { brief, businesses, hero } from "../content";
import { BusinessMark, Sparkle, Squiggle } from "./Marks";
import SitePreview from "./SitePreview";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  const [businessId, setBusinessId] = useState("");
  const [need, setNeed] = useState("");

  const selected = businesses.find((item) => item.id === businessId);
  const noun = selected?.noun ?? "negocio";
  // Sin elección todavía, la vista previa muestra el primer ejemplo.
  const shown = selected ?? businesses[0];

  const message = [brief.greeting, selected && `Mi negocio es ${selected.inMessage}.`, need && `Necesito: ${need.toLowerCase()}.`]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <fieldset className="marks">
          <legend>{brief.businessLegend}</legend>
          <div className="marks__row">
            {businesses.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mark mark--${item.id}`}
                aria-pressed={businessId === item.id}
                onClick={() => setBusinessId(businessId === item.id ? "" : item.id)}
              >
                <span className="mark__circle">
                  <BusinessMark id={item.id} />
                </span>
                <span className="mark__label">{item.label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="hero__heading">
          <Sparkle className="doodle--left" />
          <h1 className="hero__title">
            {hero.titleStart}{" "}
            <span className={`highlight highlight--${businessId || "otro"}`} key={noun}>
              {noun}
            </span>
          </h1>
          <Squiggle className="doodle--right" />
        </div>
        <p className="hero__subtitle">{hero.subtitle}</p>

        <div className="hero__actions">
          <WhatsAppButton message={message} origin="hero">
            {hero.ctaWhatsapp}
          </WhatsAppButton>
          <a className="btn btn--tint" href="#servicios">
            {hero.ctaServices}
          </a>
        </div>

        <div className="demo" id="brief">
          <SitePreview business={shown} />

          <div className="brief" aria-labelledby="brief-title">
            <h2 className="brief__title" id="brief-title">
              {brief.title}
            </h2>
            <fieldset className="chips">
              <legend>{brief.needLabel}</legend>
              <div className="chips__list">
                {brief.needOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="chip"
                    aria-pressed={need === option}
                    onClick={() => setNeed(need === option ? "" : option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
            <p className="bubble__label">{brief.messageLabel}</p>
            <p className="bubble" aria-live="polite">
              {message}
            </p>
            <WhatsAppButton message={message} origin="selector" className="btn btn--tint btn--block">
              {brief.cta}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
