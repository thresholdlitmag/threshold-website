import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import seo from "./seo-plugin";

export default defineConfig({
  // Set VITE_BASE when deploying under a subpath (e.g. GitHub Pages).
  base: process.env.VITE_BASE ?? "/",
  // seo() writes a page per address, sitemap.xml and robots.txt after
  // each build — see seo-plugin.ts.
  plugins: [react(), seo()],
});
