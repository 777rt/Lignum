import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE_URL = process.env.SITE_URL || 'https://www.tudominio.cl';

function normalizeBase(value) {
  if (!value || value === '/' || value === '') return '/';
  return `/${value.replace(/^\/+|\/+$/g, '')}`;
}

const BASE_PATH = normalizeBase(process.env.BASE_PATH ?? '/Lignum');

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
