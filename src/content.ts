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
  // El título se arma así: "<titleStart> <palabra del rubro elegido>".
  titleStart: "Páginas web y sistemas para tu",
  subtitle:
    "Diseño y programo tu página, tu catálogo o el sistema que necesita tu negocio. Precio fijo desde el inicio y trato directo conmigo, sin intermediarios.",
  ctaWhatsapp: "Escríbeme por WhatsApp",
  ctaServices: "Ver qué hago",
};

// Barra fija de WhatsApp que aparece en el celular al bajar por la página.
export const sticky = {
  label: "Escribir por WhatsApp",
};

// Selector del hero: la persona elige su rubro y ve un ejemplo de web para él.
// Los nombres, productos y precios son inventados y se muestran rotulados como ejemplo.
export type Business = {
  id: "pasteleria" | "restaurante" | "tienda" | "consultorio" | "otro";
  /** Texto del botón. */
  label: string;
  /** Palabra que completa el título del hero. */
  noun: string;
  /** Cómo se escribe en el mensaje de WhatsApp. */
  inMessage: string;
  preview: {
    siteName: string;
    domain: string;
    headline: string;
    action: string;
    items: { name: string; detail: string }[];
  };
};

export const businesses: Business[] = [
  {
    id: "pasteleria",
    label: "Pastelería",
    noun: "pastelería",
    inMessage: "una pastelería",
    preview: {
      siteName: "Postres Lúcuma",
      domain: "postreslucuma.pe",
      headline: "Dulces hechos en casa, por encargo",
      action: "Pedir por WhatsApp",
      items: [
        { name: "Torta de lúcuma", detail: "S/ 68" },
        { name: "Alfajores x12", detail: "S/ 24" },
        { name: "Suspiro limeño", detail: "S/ 9" },
      ],
    },
  },
  {
    id: "restaurante",
    label: "Restaurante",
    noun: "restaurante",
    inMessage: "un restaurante o cafetería",
    preview: {
      siteName: "Sazón del Barrio",
      domain: "sazondelbarrio.pe",
      headline: "La carta de hoy, lista en tu celular",
      action: "Reservar mesa",
      items: [
        { name: "Lomo saltado", detail: "S/ 28" },
        { name: "Ají de gallina", detail: "S/ 22" },
        { name: "Chicha morada", detail: "S/ 8" },
      ],
    },
  },
  {
    id: "tienda",
    label: "Tienda",
    noun: "tienda",
    inMessage: "una tienda",
    preview: {
      siteName: "Bazar La Esquina",
      domain: "bazarlaesquina.pe",
      headline: "Mira el catálogo y pide sin salir de casa",
      action: "Ver catálogo",
      items: [
        { name: "Mochila escolar", detail: "S/ 55" },
        { name: "Taza pintada", detail: "S/ 18" },
        { name: "Agenda 2027", detail: "S/ 25" },
      ],
    },
  },
  {
    id: "consultorio",
    label: "Consultorio",
    noun: "consultorio",
    inMessage: "un consultorio o negocio de servicios",
    preview: {
      siteName: "Consultorio Sonrisa",
      domain: "consultoriosonrisa.pe",
      headline: "Agenda tu cita sin llamadas",
      action: "Separar cita",
      items: [
        { name: "Limpieza dental", detail: "Lun a vie" },
        { name: "Evaluación", detail: "Sábados" },
        { name: "Ortodoncia", detail: "Con cita" },
      ],
    },
  },
  {
    id: "otro",
    label: "Otro",
    noun: "negocio",
    inMessage: "otro tipo de negocio",
    preview: {
      siteName: "Tu negocio",
      domain: "tunegocio.pe",
      headline: "Lo que vendes, claro y a un toque",
      action: "Escribir ahora",
      items: [
        { name: "Tus productos", detail: "o servicios" },
        { name: "Tu ubicación", detail: "en el mapa" },
        { name: "Tus horarios", detail: "al día" },
      ],
    },
  },
];

export const brief = {
  title: "Cuéntame qué necesitas",
  businessLegend: "¿Qué negocio tienes?",
  needLabel: "Necesito",
  needOptions: ["Una página web", "Un catálogo con pedidos", "Un sistema interno", "Mejorar mi web actual"],
  messageLabel: "Tu mensaje",
  cta: "Enviar este mensaje",
  greeting: "Hola, vi Silva Industries y quisiera cotizar un proyecto.",
  exampleNote: "Ejemplo, no es un cliente real",
};

// Encabezados de cada sección: título y una frase de apoyo.
export const sections = {
  services: { title: "Lo que puedo construir", lead: "Tres formas de empezar, según dónde está hoy tu negocio." },
  process: { title: "Cómo trabajamos", lead: "Cuatro pasos. Sabes cuánto cuesta antes de que escriba una línea de código." },
  projects: { title: "Proyectos", lead: "Un ejemplo para que veas el estilo de trabajo, y un lugar libre para el primer caso real." },
  stack: { title: "Con qué construyo", lead: "Tecnologías conocidas, para que tu proyecto no dependa de algo raro." },
};

export const services = [
  {
    id: "web",
    title: "Páginas web y catálogos",
    description:
      "Una página rápida que se ve bien en el celular, con tus productos, tu ubicación y un botón para que te escriban por WhatsApp.",
    idealFor: "Negocios que hoy dependen solo de redes sociales.",
  },
  {
    id: "sistema",
    title: "Sistemas web a medida",
    description:
      "Pedidos, inventario, reservas o un panel para que actualices tus productos sin pedirle nada a nadie. Con base de datos y usuarios.",
    idealFor: "Negocios que ya llevan todo en cuadernos o Excel.",
  },
  {
    id: "mejora",
    title: "Mejora de webs existentes",
    description:
      "Si ya tienes una web que carga lenta, se ve mal en el celular o no te trae clientes, la reviso y la dejo funcionando como debería.",
    idealFor: "Negocios con una página que nadie actualiza.",
  },
] as const;

export const process = [
  {
    title: "Conversamos",
    description: "Me cuentas cómo funciona tu negocio y qué quieres lograr.",
    tag: "Sin costo",
  },
  {
    title: "Propuesta",
    description: "Recibes alcance, plazo y precio por escrito antes de empezar.",
    tag: "Precio fijo",
  },
  {
    title: "Desarrollo",
    description: "Ves el progreso cada semana y puedes pedir cambios mientras se construye.",
    tag: "Avance semanal",
  },
  {
    title: "Entrega",
    description: "Publico tu sitio, te explico cómo usarlo y me quedo atento los primeros días.",
    tag: "Con soporte",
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
