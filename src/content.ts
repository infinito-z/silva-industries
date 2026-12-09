// Todo el texto y los datos del sitio viven aquí.
// Para cambiar un número, un servicio o un proyecto, edita solo este archivo.

// Dato que aún debe completar el dueño del sitio. Todo valor que empiece con
// "PENDIENTE" se muestra visible en pantalla (modo dev) y se lista al compilar.
export const PENDING = "PENDIENTE";
export const isPending = (value: string) => value.startsWith(PENDING);

export const brand = {
  name: "Silva Industries",
  slogan: "Software a medida para negocios reales",
  // Número con código de país, sin "+" ni espacios (Perú = 51).
  whatsapp: "51994984656",
  email: "svsilvat@gmail.com",
  // Enlace a tu portafolio profesional (el de programador junior).
  portfolioUrl: "PENDIENTE: enlace a tu portafolio profesional",
  // Dirección pública del sitio, sin "/" final. Ej.: "https://silvaindustries.pe".
  // Mientras esté pendiente, el sitio se compila con "noindex" y sin sitemap.
  siteUrl: "PENDIENTE: dominio del sitio (https://...)",
};

// Textos para buscadores y para cuando compartes el enlace (WhatsApp, Facebook, LinkedIn...).
// Título: máx. ~60 caracteres. Descripción: máx. ~155.
export const seo = {
  title: "Silva Industries | Páginas web y sistemas a medida en Perú",
  description:
    "Estudio de desarrollo web en Perú. Páginas web, catálogos y sistemas a medida para negocios locales. Precio fijo y trato directo. Escríbeme por WhatsApp.",
  ogImageAlt: "Silva Industries: páginas web y sistemas a medida para negocios en Perú",
};

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Quién soy", href: "#quien" },
];

export const hero = {
  eyebrow: "Estudio de desarrollo web · Perú",
  title: "Páginas web y sistemas a medida para negocios que quieren conseguir más clientes",
  subtitle:
    "Diseño y programo tu página, tu catálogo o el sistema que necesita tu negocio. Precio fijo desde el inicio y trato directo conmigo, sin intermediarios.",
  ctaWhatsapp: "Escríbeme por WhatsApp",
  ctaExample: "Ver un ejemplo",
};

// Barra fija de WhatsApp que aparece en el celular al bajar por la página.
export const sticky = {
  label: "Escribir por WhatsApp",
};

// Selector del hero: arma un mensaje de WhatsApp con lo que la persona elige.
export const brief = {
  title: "Cuéntame qué necesitas",
  lead: "Elige y te respondo por WhatsApp con una propuesta.",
  businessLabel: "Mi negocio es",
  businessOptions: ["Restaurante o cafetería", "Tienda o catálogo", "Servicios o consultorio", "Otro"],
  needLabel: "Necesito",
  needOptions: [
    "Una página web",
    "Un catálogo con pedidos",
    "Un sistema interno",
    "Mejorar mi web actual",
  ],
  cta: "Enviar por WhatsApp",
};

export const services = [
  {
    title: "Páginas web y catálogos",
    description:
      "Una página rápida que se ve bien en el celular, con tus productos, tu ubicación y un botón para que te escriban por WhatsApp.",
    idealFor: "Negocios que hoy dependen solo de redes sociales.",
  },
  {
    title: "Sistemas web a medida",
    description:
      "Pedidos, inventario, reservas o un panel para que actualices tus productos sin pedirle nada a nadie. Con base de datos y usuarios.",
    idealFor: "Negocios que ya llevan todo en cuadernos o Excel.",
  },
  {
    title: "Mejora de webs existentes",
    description:
      "Si ya tienes una web que carga lenta, se ve mal en el celular o no te trae clientes, la reviso y la dejo funcionando como debería.",
    idealFor: "Negocios con una página que nadie actualiza.",
  },
];

export const process = [
  {
    title: "Conversamos",
    description: "Me cuentas cómo funciona tu negocio y qué quieres lograr. Sin costo.",
  },
  {
    title: "Propuesta con precio fijo",
    description: "Recibes alcance, plazo y precio por escrito antes de empezar.",
  },
  {
    title: "Desarrollo con avances",
    description: "Ves el progreso cada semana y puedes pedir cambios mientras se construye.",
  },
  {
    title: "Entrega y soporte",
    description: "Publico tu sitio, te explico cómo usarlo y me quedo atento los primeros días.",
  },
];

// ---------- Proyectos ----------
// Para agregar un caso real: pega un objeto con status "real" dentro de `cases`
// (hay una plantilla comentada abajo). Aparece solo en la sección Proyectos.
// Reglas: nunca inventes resultados ni cifras; `clientConsent: true` significa que
// el cliente te autorizó por escrito a mostrar su caso.

type CaseBase = {
  id: string;
  name: string;
  summary: string;
  highlights: string[];
  /** Tecnologías realmente usadas. Déjalo vacío si no aplica. */
  stack: string[];
};

export type ConceptualCase = CaseBase & { status: "conceptual" };

export type RealCase = CaseBase & {
  status: "real";
  sector: string;
  problem: string;
  solution: string;
  /** Solo si tienes un resultado verificable. Si no, omítelo. */
  result?: string;
  clientConsent: true;
  /** Captura del sitio en public/projects/, por ejemplo "projects/mi-cliente.webp". */
  image?: { src: string; alt: string };
  /** Enlace al sitio publicado. */
  href?: string;
};

export type Case = ConceptualCase | RealCase;

export const projects: {
  cases: Case[];
  openSlot: { title: string; description: string };
} = {
  cases: [
    {
      id: "postres-lucuma",
      status: "conceptual",
      name: "Postres Lúcuma",
      summary:
        "Diseño de ejemplo para una pastelería ficticia: carta online con pedidos por WhatsApp. Lo hice para mostrar cómo se vería el sitio de un negocio como el tuyo. No es un cliente real.",
      highlights: ["Carta con categorías y precios", "Botón para pedir por WhatsApp", "Pensado para verse bien en el celular"],
      stack: [],
    },
    // Plantilla para tu primer cliente real (descomenta y completa):
    // {
    //   id: "nombre-del-cliente",
    //   status: "real",
    //   name: "Nombre del negocio",
    //   sector: "Pastelería en Lima",
    //   summary: "Qué hiciste, en una frase.",
    //   problem: "Qué problema tenía el negocio.",
    //   solution: "Qué construiste para resolverlo.",
    //   result: "Solo si es real y verificable.",
    //   highlights: ["Punto 1", "Punto 2"],
    //   stack: ["React", "TypeScript"],
    //   clientConsent: true,
    //   image: { src: "projects/nombre-del-cliente.webp", alt: "Descripción de la captura" },
    //   href: "https://sitio-del-cliente.pe",
    // },
  ],
  // Se muestra solo mientras no exista ningún caso real.
  openSlot: {
    title: "Tu negocio puede ser el próximo caso",
    description: "Estoy sumando mis primeros proyectos reales. Si tienes un negocio local, escríbeme y conversamos.",
  },
};

export const stack = [
  { group: "Interfaz", items: ["React", "TypeScript", "JavaScript"] },
  { group: "Servidor", items: ["PHP", "Java"] },
  { group: "Datos", items: ["MySQL"] },
  { group: "Publicación", items: ["Vercel", "Netlify", "Hosting compartido"] },
];

export const about = {
  title: "Quién está detrás",
  text: "Silva Industries es un estudio de desarrollo full stack. Trabajas directamente con quien diseña y programa tu proyecto: lo que hablas es lo que se construye.",
  linkLabel: "Ver portafolio profesional",
};

export const contact = {
  title: "Hablemos de tu proyecto",
  text: "Cuéntame en dos líneas qué necesitas. Te respondo lo antes posible.",
  whatsappLabel: "Escribir por WhatsApp",
};
