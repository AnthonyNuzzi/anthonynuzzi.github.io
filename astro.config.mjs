// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Set by the GitHub Pages workflow; empty locally so the dev server runs at http://localhost:4321/
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  // Hide Astro's dev toolbar so it never shows up in previews or the printed resume PDF.
  devToolbar: { enabled: false },
});
