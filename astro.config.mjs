// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the production domain once it is registered (see docs/PLAN.md).
  site: 'https://astro-sincronia.vercel.app',
  output: 'static',
  integrations: [mdx()],
});
