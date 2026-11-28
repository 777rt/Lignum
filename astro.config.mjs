import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://www.tudominio.cl',
  base: process.env.BASE_PATH || '/Lignum',
  trailingSlash: 'always',
  redirects: {
    '/trabajos': '/Lignum/trabajos/',
    '/Lignum/trabajos': '/Lignum/trabajos/',
  },
  vite: {
    plugins: [],
  },
});
