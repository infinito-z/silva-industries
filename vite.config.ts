import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" permite desplegar en cualquier carpeta o dominio (Vercel, Netlify, hosting compartido).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
