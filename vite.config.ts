import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// Dev-only: serve public/<dir>/index.html when the browser asks for /<dir>/
// or /<dir>. GitHub Pages does this automatically in production; Vite's dev
// server does not. Keeps preview and production in sync for standalone
// static pages like /field-guide/.
//
// Calling server.middlewares.use(...) directly inside configureServer
// registers the middleware BEFORE Vite's internal SPA-fallback, so our
// rewrite runs first.
const staticDirIndex = (): Plugin => ({
  name: "static-dir-index",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const url = req.url ?? "";
      const m = url.match(/^\/([a-z0-9_-]+)\/?(\?.*)?$/i);
      if (m) {
        const dir = m[1];
        const indexPath = path.resolve(__dirname, "public", dir, "index.html");
        if (fs.existsSync(indexPath)) {
          req.url = `/${dir}/index.html${m[2] ?? ""}`;
        }
      }
      next();
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    staticDirIndex(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
