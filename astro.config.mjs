import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Dominio definitivo de producción. En entornos de preview/CI se puede sobrescribir con SITE_URL.
const SITE_URL = process.env.SITE_URL || 'https://lignumltda.cl';

function normalizeBase(value) {
  if (!value || value === '/' || value === '') return '/';
  return `/${value.replace(/^\/+|\/+$/g, '')}`;
}

// Producción en Cloudflare Pages sirve desde la raíz del dominio.
const BASE_PATH = normalizeBase(process.env.BASE_PATH ?? '/');

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.replace(/^https?:\/\/[^/]+/, '').includes('/blog'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
