import { about, brand, isPending } from "../content";

export default function About() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className="wrap about">
        <h2 className="section__title" id="about-title">
          {about.title}
        </h2>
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
