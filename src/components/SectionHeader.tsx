type Props = {
  id: string;
  title: string;
  lead: string;
};

/** Encabezado de sección: título grande y una frase en serif. */
export default function SectionHeader({ id, title, lead }: Props) {
  return (
    <header className="section__head">
      <h2 className="section__title" id={id}>
        {title}
      </h2>
      <p className="section__lead">{lead}</p>
    </header>
  );
}
