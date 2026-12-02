// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import cloudflare from "@astrojs/cloudflare";

// Може да се смени с SITE_URL при build (напр. за preview среда).
const site = process.env.SITE_URL ?? "https://biohomebg.com";

export default defineConfig({
  site,
  trailingSlash: "ignore",
  // Всички страници са статични; само /api/quote работи като Cloudflare Worker.
  output: "static",
  adapter: cloudflare({ imageService: "compile" }),
  session: false,
  integrations: [sitemap({ filter: (page) => !page.includes("/admin") })],
  vite: {
    plugins: [tailwindcss()],
  },
});
