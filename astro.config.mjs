import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://streaming.co.uk',
  base: process.env.PAGES_BASE || '/',
});
