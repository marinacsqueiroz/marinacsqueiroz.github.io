import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served at the root of a GitHub user page (marinacsqueiroz.github.io).
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    outDir: "dist",
  },
});
