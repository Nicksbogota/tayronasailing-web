import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.tayronasailing.com',
  i18n: { defaultLocale: 'es', locales: ['es', 'en', 'fr', 'de'], routing: { prefixDefaultLocale: false } },
  build: { format: 'directory', assets: 'assets' },
});
