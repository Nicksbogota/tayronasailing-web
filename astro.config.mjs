import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { cpSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

// Fotos del catálogo descargadas al publicar (src/data/fotos.js) → dist/fotos/cat/
const FOTOS_DIR = join(tmpdir(), 'ts-fotos-cat');
const fotos = {
  name: 'fotos-del-catalogo',
  hooks: {
    'astro:build:start': () => { rmSync(FOTOS_DIR, { recursive: true, force: true }); },
    'astro:build:done': ({ dir }) => { if (existsSync(FOTOS_DIR)) cpSync(FOTOS_DIR, join(fileURLToPath(dir), 'fotos', 'cat'), { recursive: true }); },
  },
};

export default defineConfig({
  site: 'https://www.tayronasailing.com',
  i18n: { defaultLocale: 'es', locales: ['es', 'en', 'fr', 'de'], routing: { prefixDefaultLocale: false } },
  build: { format: 'directory', assets: 'assets' },
  // Mapa del sitio para Google y Bing: /sitemap-index.xml. Deja fuera la página de reserva (solo redirige) y la 404.
  integrations: [
    fotos,
    // Los idiomas (hreflang) ya van en cada página; el mapa solo lista las direcciones.
    sitemap({ filter: (page) => !/\/reserva\/|\/404\/?$/.test(page) }),
  ],
});
