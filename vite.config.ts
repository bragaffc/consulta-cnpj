import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// O proxy resolve o CORS em ambiente de desenvolvimento.
// Todas as chamadas a /api/* sao reescritas para https://publica.cnpj.ws/*
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://publica.cnpj.ws",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
