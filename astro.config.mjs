import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://lignum.cl',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
