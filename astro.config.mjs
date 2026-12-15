import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://romain.prosper-lamand.workers.dev',
  output: 'server',
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
    imageService: 'passthrough',
  }),
  image: {
    service: { entrypoint: 'astro/assets/services/noop' },
  },
  integrations: [tailwind()],
});
