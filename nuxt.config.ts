import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { hasSitePage, type SiteIndexEntry } from './app/features/search/rules/build-index';

function siteRoutes(): string[] {
  const raw = readFileSync(resolve(process.cwd(), 'app/features/search/data/sites.json'), 'utf8');
  return (JSON.parse(raw) as SiteIndexEntry[])
    .filter(hasSitePage)
    .map((entry) => `/sitio/${entry.domain}`);
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-09',
  devtools: { enabled: false },
  hooks: {
    listen() {
      process.title = 'condor-web';
    },
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      failOnError: true,
      routes: ['/', '/buscar', '/reportar', ...siteRoutes()],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },
});
