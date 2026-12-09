type Props = {
  id: string;
  index: string;
  title: string;
};

/** Encabezado de sección: número en acento + título. */
export default function SectionHeader({ id, index, title }: Props) {
  return (
    <header className="section__head">
      <p className="section__index" aria-hidden="true">
        {index}
      </p>
      <h2 className="section__title" id={id}>
        {title}
      </h2>
    </header>
  );
}
