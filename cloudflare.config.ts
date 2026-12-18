import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "beck-codes",
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    compatibilityDate: "2026-08-04",
    compatibilityFlags: ["global_fetch_strictly_public", "nodejs_compat"],
    env: {
      ASSETS: bindings.assets(),
    },
    assets: {
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
    },
  },
});
