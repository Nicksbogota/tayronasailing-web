import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.tayronasailing.com',
  i18n: { defaultLocale: 'es', locales: ['es', 'en', 'fr', 'de'], routing: { prefixDefaultLocale: false } },
  build: { format: 'directory', assets: 'assets' },
  // Mapa del sitio para Google y Bing: /sitemap-index.xml. Deja fuera la página de reserva (solo redirige) y la 404.
  integrations: [
    // Los idiomas (hreflang) ya van en cada página; el mapa solo lista las direcciones.
    sitemap({ filter: (page) => !/\/reserva\/|\/404\/?$/.test(page) }),
  ],
});
