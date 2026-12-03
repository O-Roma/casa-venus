import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { healthStatus } from "./server/health.js";

/**
 * `vite dev` does not run the Vercel functions in `api/`. This stands in for
 * them locally: same endpoints, same payloads, built from the same `server/`
 * modules.
 */
function devApi(): Plugin {
  return {
    name: "casa-venus-dev-api",
    configureServer(server) {
      server.middlewares.use("/api/health", (_req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");
        res.end(JSON.stringify(healthStatus()));
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
});
