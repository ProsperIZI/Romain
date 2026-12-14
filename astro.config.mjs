import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://comite-ordre-sainte-barbe.pages.dev',
  output: 'static',
  integrations: [tailwind()],
});
