// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Set by the GitHub Pages workflow; the fallbacks are the live address, used for link-preview URLs
  site: process.env.SITE_URL || 'https://anthonynuzzi.github.io',
  base: process.env.BASE_PATH || '/',
  // Hide Astro's dev toolbar so it never shows up in previews or the printed resume PDF.
  devToolbar: { enabled: false },
});
