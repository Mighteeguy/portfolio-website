import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const normalizeBasePath = (value) => {
  if (!value || value === "/") return "/";

  return `/${value.replace(/^\/+|\/+$/g, "")}`;
};

const site = process.env.SITE_URL ?? "http://localhost:4321";
const base = normalizeBasePath(process.env.BASE_PATH);

export default defineConfig({
  site,
  base,
  output: "static",
  integrations: [sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
