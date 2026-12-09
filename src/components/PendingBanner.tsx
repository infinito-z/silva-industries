import { brand, isPending } from "../content";

/** Solo en desarrollo: lista los datos que aún faltan por completar en content.ts. */
export default function PendingBanner() {
  if (!import.meta.env.DEV) return null;
  const missing = Object.entries(brand).filter(([, value]) => isPending(value));
  if (missing.length === 0) return null;

  return (
    <aside className="pending-banner" role="note">
      <strong>Pendientes en src/content.ts:</strong>{" "}
      {missing.map(([key]) => `brand.${key}`).join(", ")}
    </aside>
  );
}
