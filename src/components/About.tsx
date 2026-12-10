import { about, brand, isPending } from "../content";

export default function About() {
  return (
    <section className="section" id="quien" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about card">
        <h2 className="about__title" id="about-title">
          {about.title}
        </h2>
        <div className="about__body">
          <p className="about__text">{about.text}</p>
          {isPending(brand.portfolioUrl) ? (
            <p className="pending-note">{brand.portfolioUrl}</p>
          ) : (
            <a className="btn btn--outline" href={brand.portfolioUrl} target="_blank" rel="noopener noreferrer">
              {about.linkLabel}
            </a>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
