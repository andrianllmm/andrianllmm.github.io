import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import pagefind from "astro-pagefind";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import mermaid from "astro-mermaid";
import partytown from "@astrojs/partytown";
import ulingShiki from "./src/styles/uling-shiki.json" with { type: "json" };

// https://astro.build/config
export default defineConfig({
  site: "https://andrianllmm.dev",
  redirects: {
    "/resume": "/cv",
    "/resume.pdf": "/cv.pdf",
    "/case-studies/project-hermes": "/case-studies/migo",
  },
  integrations: [
    sitemap(),
    mermaid({
      theme: "dark",
      autoTheme: true,
      mermaidConfig: {
        startOnLoad: false,
        logLevel: "error",
        securityLevel: "strict",
        layout: "elk",
        flowchart: { curve: "linear" },
        themeCSS: readFileSync("./src/styles/mermaid.css", "utf8"),
      },
    }),
    mdx({ optimize: true }),
    pagefind(),
    icon(),
    partytown(),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ["**/cv/**"],
      },
    },
  },
  markdown: {
    shikiConfig: {
      theme: ulingShiki,
    },
  },
});
