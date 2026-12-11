# Silva Industries: sitio web

Sitio de una sola página hecho con Vite, React y TypeScript. No usa backend ni librerías de UI.
Diseño según `DESIGN.md`: papel cálido, tarjetas con borde fino, un único azul de acción y tarjetas de color.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # genera dist/ listo para publicar (y avisa qué datos faltan)
npm run preview  # prueba la versión compilada en http://localhost:4173
```

## Qué editar: solo `src/content.ts`

| Qué | Dónde |
|---|---|
| WhatsApp, correo, portafolio, dominio | `brand` |
| Título y descripción para Google y redes | `seo` |
| Textos de portada, servicios, proceso, etc. | `hero`, `services`, `process`, … |
| Proyectos y casos de estudio | `projects.cases` |

Todo valor que empieza con `PENDIENTE` es un dato que falta: se ve en rojo en pantalla, aparece en un aviso al correr `npm run dev` y se lista al hacer `npm run build`.

### Agregar un caso de estudio real

1. Abre `src/content.ts`, busca `projects.cases`.
2. Descomenta la plantilla `status: "real"` y complétala. Reglas: no inventes cifras ni resultados; `clientConsent: true` significa que el cliente te autorizó por escrito a mostrar su caso.
3. (Opcional) Pon una captura en `public/projects/` y referénciala en `image`.
4. La tarjeta punteada "Tu negocio puede ser el próximo caso" desaparece sola cuando hay un caso real. El caso de Postres Lúcuma sigue marcado como conceptual.

### Colores, tipografía y espaciado

Variables al inicio de `src/styles.css` (`--blue`, `--canvas`, `--marigold`, …). Las fuentes están autoalojadas en `public/fonts/` (Inter y Source Serif 4, subconjunto latino). Los ejemplos de web por rubro del selector se editan en `businesses`, en `src/content.ts`.

## Cómo publicarlo

El build genera la carpeta `dist/`. Hay tres caminos:

**GitHub Pages:** sube el repositorio a GitHub y en *Settings > Pages* elige *Source: GitHub Actions*. El workflow `.github/workflows/deploy.yml` publica cada push a `main`. Después pon la URL publicada en `brand.siteUrl` para quitar el `noindex`.

**Vercel o Netlify:** sube el proyecto a GitHub e impórtalo. Comando `npm run build`, carpeta `dist`. Ya están `vercel.json` y `netlify.toml` con caché y cabeceras de seguridad.

**Hosting compartido:** corre `npm run build` y sube el **contenido** de `dist/` a `public_html` (incluye `.htaccess`; si no lo ves, activa "mostrar archivos ocultos"). Cuando el dominio tenga SSL, descomenta las 3 líneas de HTTPS en `.htaccess`.

**Antes de publicar:** completa `brand.siteUrl` (por ejemplo `https://silvaindustries.pe`). Con eso el build deja de marcar el sitio como `noindex` y genera `sitemap.xml`, `canonical` y la URL absoluta de la imagen para compartir.

## SEO y compartir

- Título, descripción, Open Graph, Twitter y datos estructurados (`ProfessionalService`) se generan desde `src/content.ts` con `vite-plugin-seo.ts`.
- `public/og.png` (1200×630) es la imagen que se ve al compartir el enlace por WhatsApp, Facebook o LinkedIn. Si cambias el mensaje principal, vuelve a generarla.
- Los datos estructurados no incluyen dirección, reseñas ni calificaciones porque no existen. No los agregues sin datos reales.

## Analítica (aún no está activada)

Todos los botones de WhatsApp pasan por `track()` en `src/whatsapp.ts`, que hoy no hace nada. Opciones sin cookies para conectar después:

- **GoatCounter**: gratis para uso personal, simple, permite eventos. Recomendada para empezar.
- **Plausible / Umami Cloud**: mejor panel y eventos personalizados; de pago o con plan limitado.
- **Cloudflare Web Analytics**: gratis, solo visitas (no cuenta clics en WhatsApp); requiere el dominio en Cloudflare.

## Pendientes tuyos

- [ ] `brand.siteUrl`: dominio del sitio.
- [ ] Confirmar que "Postres Lúcuma" se presenta como diseño de ejemplo (ver `projects.cases`); si existe como demo funcional, ajustar el texto y agregar `stack`.
- [ ] Revisar las promesas del texto: "cotización antes de empezar", "avances cada semana", "te respondo lo antes posible".
- [ ] Cuando tengas un cliente real y su permiso, agregar su caso.
- [ ] (Opcional) Elegir y conectar una analítica.
