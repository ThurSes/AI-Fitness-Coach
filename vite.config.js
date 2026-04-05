import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// GitHub Pages (site de projeto): use `npm run build:gh-pages` ou `vite build --base /<nome-do-repo>/`
export default defineConfig({
  base: process.env.VITE_BASE_URL || "/",
  plugins: [react(), tailwindcss()],
});
