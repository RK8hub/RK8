// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://rk8.dev',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});