import { about, brand, isPending } from "../content";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section className="section" id="quien" aria-labelledby="about-title">
      <div className="wrap about">
        <SectionHeader id="about-title" index="05" title={about.title} />
        <div className="about__body">
          <p className="about__text">{about.text}</p>
          {isPending(brand.portfolioUrl) ? (
            <p className="pending-note">{brand.portfolioUrl}</p>
          ) : (
            <a className="btn btn--ghost" href={brand.portfolioUrl} target="_blank" rel="noopener noreferrer">
              {about.linkLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
