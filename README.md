# Silva Industries: landing page

Sitio de una sola página hecho con Vite, React y TypeScript. No usa backend.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # genera la carpeta dist/ lista para publicar
npm run preview  # prueba la versión compilada
```

## Qué editar primero

Todo el texto y los datos están en `src/content.ts`:

- `brand.whatsapp`: tu número con código de país y sin `+` (Perú = `51`).
- `brand.email`: tu correo.
- `brand.portfolioUrl`: enlace a tu portafolio profesional.
- `projects`: el caso de Postres Lúcuma (conceptual) y el espacio para tu primer cliente real.

Los colores y las tipografías están como variables al inicio de `src/styles.css`.

## Cómo publicarlo

1. Sube la carpeta a un repositorio de GitHub.
2. En Vercel o Netlify, importa el repositorio. Comando de build: `npm run build`. Carpeta de salida: `dist`.
3. Si usas hosting compartido, sube el contenido de `dist/` a `public_html`.

## Pendientes recomendados

- Reemplazar el número de WhatsApp, el correo y el enlace del portafolio.
- Comprar el dominio y conectarlo.
- Agregar una imagen para compartir en redes (`og:image`) en `index.html`.
- Cuando tengas un cliente real, reemplazar el espacio punteado de "Proyectos" por su caso (con su permiso).
