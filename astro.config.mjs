import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // output: 'hybrid', https://docs.astro.build/en/guides/upgrade-to/v5/#removed-hybrid-rendering-mode
  site: 'https://www.ncp.dev/',

  prefetch: {
    prefetchAll: true
  },

  integrations: [],

  build: {
    trailingSlash: 'never'
  },

  adapter: cloudflare()
});