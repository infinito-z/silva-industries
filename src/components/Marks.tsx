// Marcas ilustradas: una cara por rubro. Son decorativas; el nombre va en texto al lado.
import type { Business } from "../content";

const face = (y: number) => (
  <g stroke="#111" strokeWidth="1.6" strokeLinecap="round" fill="none">
    <path d={`M19.5 ${y}v.6M28.5 ${y}v.6`} strokeWidth="2.6" />
    <path d={`M20.5 ${y + 4.2}q3.5 3 7 0`} />
  </g>
);

const art: Record<Business["id"], React.JSX.Element> = {
  pasteleria: (
    <>
      <path d="M13 27h22l-3 12H16z" fill="#b18164" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 27c-2-5 3-8 6-7 0-6 12-6 12 0 3-1 8 2 6 7z" fill="#f6d5b8" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="24" cy="12.5" r="3" fill="#f64932" stroke="#111" strokeWidth="1.6" />
      {face(30)}
    </>
  ),
  restaurante: (
    <>
      <path d="M10 23h28c0 10-6 16-14 16s-14-6-14-16z" fill="#ffb110" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M18 18c-3-3 3-5 0-9M26 18c-3-3 3-5 0-9" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round" />
      {face(27.5)}
    </>
  ),
  tienda: (
    <>
      <path d="M13 18h22l2 21H11z" fill="#62aef0" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M18 18v-3a6 6 0 0 1 12 0v3" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round" />
      {face(26)}
    </>
  ),
  consultorio: (
    <>
      <path
        d="M15 11c4-2 6 1 9 1s5-3 9-1 5 7 3 13-2 15-6 15-2-9-6-9-2 9-6 9-4-9-6-15-1-11 3-13z"
        fill="#fff"
        stroke="#111"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {face(19)}
    </>
  ),
  otro: (
    <>
      <path
        d="M24 8l4.5 9.5L39 19l-7.5 7.2L33.500 37 24 31.800 14.500 37l2-10.800L9 19l10.500-1.500z"
        fill="#f64932"
        fillOpacity=".85"
        stroke="#111"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {face(22)}
    </>
  ),
};

export function BusinessMark({ id }: { id: Business["id"] }) {
  return (
    <svg className="mark__art" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {art[id]}
    </svg>
  );
}

export function Squiggle({ className }: { className: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 80 24" aria-hidden="true" focusable="false">
      <path d="M3 17c8-14 14-14 18-4s10 10 16-2 12-10 16 0 12 9 24-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Sparkle({ className }: { className: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 2c1.500 9 5 12.500 14 14-9 1.500-12.500 5-14 14-1.500-9-5-12.500-14-14C11 14.500 14.500 11 16 2z" fill="currentColor" />
    </svg>
  );
}
