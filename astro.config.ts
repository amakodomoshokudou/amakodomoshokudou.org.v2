import sitemap from "@astrojs/sitemap";
import { defineConfig, envField } from "astro/config";

// https://astro.build/config
export default defineConfig({
  integrations: [sitemap()],
  vite: {
    build: {
      // Browserslist defaults（2027-01-01 時点で Vite が指定可能なブラウザ）
      cssTarget: ["chrome109", "edge154", "firefox153", "ios18.5", "opera138", "safari26.6"],
    },
  },
  site: import.meta.env.PROD ? "https://amakodomoshokudou.org" : "http://localhost:4321",
  env: {
    schema: {
      MICROCMS_SERVICE_DOMAIN: envField.string({
        context: "server",
        access: "secret",
        default: "sample-service-domain",
      }),
      MICROCMS_API_KEY: envField.string({
        context: "server",
        access: "secret",
        default: "sample-api-key",
      }),
    },
  },
  image: {
    remotePatterns: [
      {
        protocol: "https",
      },
    ],
  },
  trailingSlash: "always",
  build: {
    assets: "assets",
  },
  outDir: "dist",
});
