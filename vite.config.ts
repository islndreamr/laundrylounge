import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { applyStaticRouteMeta } from "./src/lib/routeMeta";

function prerenderLegalRoutes(): Plugin {
  return {
    name: "prerender-legal-routes",
    apply: "build",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const indexPath = path.join(distDir, "index.html");
      const indexHtml = fs.readFileSync(indexPath, "utf8");

      for (const route of ["/privacy", "/terms", "/gallery"] as const) {
        const routeName = route.slice(1);
        const routeHtml = applyStaticRouteMeta(indexHtml, route);
        const routeDir = path.join(distDir, routeName);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, "index.html"), routeHtml);
        fs.writeFileSync(path.join(distDir, `${routeName}.html`), routeHtml);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), prerenderLegalRoutes()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
