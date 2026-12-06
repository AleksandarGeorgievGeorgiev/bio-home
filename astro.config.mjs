// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import cloudflare from "@astrojs/cloudflare";

// Може да се смени с SITE_URL при build (напр. за preview среда).
const site = process.env.SITE_URL ?? "https://biohomebg.com";

// Страници, които още не са готови за Google (виж src/data/drafts.json)
import drafts from "./src/data/drafts.json" with { type: "json" };
const DRAFT_PAGES = [...drafts.pages];

// „Нашите обекти“ влиза в sitemap едва когато има поне един публикуван обект
import fs from "node:fs";
const projectsDir = "./src/content/projects";
const publishedProjects = fs.existsSync(projectsDir)
  ? fs.readdirSync(projectsDir).filter((f) => f.endsWith(".md") && !/^draft:\s*true\s*$/m.test(fs.readFileSync(`${projectsDir}/${f}`, "utf8")))
  : [];
if (publishedProjects.length === 0) DRAFT_PAGES.push("/obekti");

export default defineConfig({
  site,
  // Адреси без наклонена черта в края (/kontakti), без пренасочвания
  trailingSlash: "never",
  build: { format: "file" },
  // Всички страници са статични; само /api/quote работи като Cloudflare Worker.
  output: "static",
  adapter: cloudflare({ imageService: "compile" }),
  session: false,
  integrations: [
    sitemap({
      // Черновите страници (noindex) не влизат в sitemap
      filter: (page) => !page.includes("/admin") && !DRAFT_PAGES.some((p) => page.endsWith(p)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
