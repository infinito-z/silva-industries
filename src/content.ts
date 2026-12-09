// Todo el texto y los datos del sitio viven aquí.
// Para cambiar un número, un servicio o un proyecto, edita solo este archivo.

export const brand = {
  name: "Silva Industries",
  slogan: "Software a medida para negocios reales",
  // Reemplaza por tu número real, con código de país y sin "+" ni espacios (Perú = 51).
  whatsapp: "51999999999",
  email: "hola@silvaindustries.com",
  // Enlace a tu portafolio personal (el de programador junior).
  portfolioUrl: "https://tu-portafolio.com",
};

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  title: "Páginas web y sistemas a medida para negocios que quieren vender más",
  subtitle:
    "Diseño y programo tu página, tu catálogo o el sistema que necesita tu negocio. Precio fijo desde el inicio y trato directo conmigo, sin intermediarios.",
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

export const projects = {
  featured: {
    tag: "Proyecto conceptual",
    name: "Postres Lúcuma",
    summary:
      "Carta online y pedidos por WhatsApp para una pastelería ficticia, con panel para actualizar productos y precios. Lo construí para mostrar cómo trabajo.",
    highlights: ["Catálogo con categorías", "Pedido armado y enviado por WhatsApp", "Panel de administración"],
    stack: ["React", "TypeScript", "PHP", "MySQL"],
    href: "",
  },
  openSlot: {
    title: "Tu negocio puede ser el próximo caso",
    description:
      "Estoy sumando mis primeros proyectos reales. Si tienes un negocio local, escríbeme y conversamos.",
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
  text: "Cuéntame en dos líneas qué necesitas. Te respondo el mismo día hábil.",
  whatsappLabel: "Escribir por WhatsApp",
};
