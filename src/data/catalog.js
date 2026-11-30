// Única fuente de información de las experiencias: el catálogo de Travesía.
// - Si existe la variable TRAVESIA_CATALOG_URL, lo descarga de Travesía al publicar la web.
// - Si no, usa el catálogo de prueba (catalog.json), que tiene el mismo formato.
import local from './catalog.json';

async function load() {
  const url = process.env.TRAVESIA_CATALOG_URL;
  if (!url) return local;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`No pude leer el catálogo de Travesía (${r.status}) en ${url}`);
  return r.json();
}

export const catalog = await load();

// Ayudas
export const tx = (v, lang = 'es') => (v == null ? null : typeof v === 'string' ? v : v[lang] ?? v.es ?? null);
export const defaultSeason = (catalog.seasons.find((s) => s.default) || catalog.seasons[0]).id;
export const resource = (id) => catalog.resources.find((r) => r.id === id);
export const priceOf = (opt, season = defaultSeason) => opt.prices[season] || Object.values(opt.prices)[0];
export const fmt12 = (hm) => { const [h, m] = hm.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
export const hours = (min) => (min % 60 ? String(min / 60).replace('.', ',') : String(min / 60)) + ' h';
