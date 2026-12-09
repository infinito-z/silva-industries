import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { brand, isPending } from "./src/content.ts";
import seoPlugin from "./vite-plugin-seo.ts";

// Al compilar, avisa qué datos de src/content.ts siguen pendientes.
function pendingWarning(): Plugin {
  return {
    name: "silva-pending-warning",
    apply: "build",
    buildStart() {
      const missing = Object.entries(brand).filter(([, value]) => isPending(value));
      if (missing.length === 0) return;
      this.warn(
        `Datos pendientes en src/content.ts:\n${missing.map(([key, value]) => `  - brand.${key}: ${value}`).join("\n")}`,
      );
    },
  };
}

// base "./" permite desplegar en cualquier carpeta o dominio (Vercel, Netlify, hosting compartido).
export default defineConfig({
  base: "./",
  plugins: [react(), seoPlugin(), pendingWarning()],
});
