import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import viteTsConfigPaths from "vite-tsconfig-paths";

const basePath = process.env["VITE_BASE_PATH"] ?? "/";
const isStaticBuild = process.env["STATIC_BUILD"] === "true";

const staticPages = [
  { path: "/" },
  { path: "/sobre" },
  { path: "/areas" },
  { path: "/contato" },
  { path: "/areas/familia-e-sucessoes" },
  { path: "/areas/direito-da-mulher" },
  { path: "/areas/direitos-humanos-e-igualdade-racial" },
  { path: "/areas/crianca-e-adolescente-eca" },
  { path: "/areas/civel-consumidor-e-criminal" },
  { path: "/areas/palestras-e-educacao-juridica" },
];

export default defineConfig({
  base: basePath,
  plugins: [
    viteTsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      ...(isStaticBuild
        ? {
            pages: staticPages,
            prerender: {
              enabled: true,
              autoSubfolderIndex: true,
              crawlLinks: false,
            },
          }
        : {}),
    }),
    nitro(),
    viteReact(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom"],
  },
});
