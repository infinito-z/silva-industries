import { brief, type Business } from "../content";

/** Maqueta de la web de un rubro, dibujada con HTML y CSS. Siempre rotulada como ejemplo. */
export default function SitePreview({ business }: { business: Business }) {
  const { preview, id } = business;

  return (
    <div
      className={`site site--${id}`}
      role="img"
      aria-label={`${brief.exampleNote}: web de ${preview.siteName} con el titular "${preview.headline}".`}
    >
      <div className="site__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>{preview.domain}</em>
      </div>
      <div className="site__body" aria-hidden="true">
        <p className="site__name">{preview.siteName}</p>
        <div className="site__hero">
          <p className="site__headline">{preview.headline}</p>
          <span className="site__action">{preview.action}</span>
        </div>
        <ul className="site__items">
          {preview.items.map((item) => (
            <li key={item.name}>
              <i />
              <span>{item.name}</span>
              <b>{item.detail}</b>
            </li>
          ))}
        </ul>
        <p className="site__note">{brief.exampleNote}</p>
      </div>
    </div>
  );
}
