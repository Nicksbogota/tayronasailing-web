// Única fuente de información de las experiencias: el catálogo de Travesía.
// - Si existe la variable TRAVESIA_CATALOG_URL, lo descarga de Travesía al publicar la web.
// - Si no, usa catalog.json: una copia del catálogo de Travesía (sirve para trabajar sin internet
//   y para la vista previa). Se puede refrescar copiando el JSON de /api/public/operators/tayrona-sailing/catalog.
import local from './catalog.json';
import { day } from '../i18n/ui.js';
import { localizePhotos } from './fotos.js';

async function load() {
  const url = process.env.TRAVESIA_CATALOG_URL;
  if (!url) return local;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`No pude leer el catálogo de Travesía (${r.status}) en ${url}`);
  const cat = await r.json();
  // Fotos dentro de la web: se copian al publicar (ver fotos.js). Solo al construir, no en `astro dev`.
  if (import.meta.env.PROD && process.env.COPY_PHOTOS !== '0') await localizePhotos(cat, new URL(url).origin + '/');
  return cat;
}

export const catalog = await load();

// Ayudas
// Texto en el idioma pedido; si Travesía aún no lo tiene, cae al inglés y luego al español.
const has = (x) => x != null && !(Array.isArray(x) && !x.length) && x !== '';
export const tx = (v, lang = 'es') => (v == null ? null : typeof v === 'string' ? v : [v[lang], v.en, v.es].find(has) ?? null);
export const defaultSeason = (catalog.seasons.find((s) => s.default) || catalog.seasons[0]).id;
export const resource = (id) => catalog.resources.find((r) => r.id === id);
// Igual que Travesía: un precio en 0 (o vacío) en otra temporada significa "por llenar" y se usa el de la temporada base.
export const priceOf = (opt, season = defaultSeason) => {
  const base = opt.prices[defaultSeason] || Object.values(opt.prices)[0] || {};
  const p = opt.prices[season] || {};
  const keys = new Set([...Object.keys(base), ...Object.keys(p)]);
  return Object.fromEntries([...keys].map((k) => [k, p[k] > 0 ? p[k] : base[k] ?? 0]));
};
// Temporadas en el orden del catálogo, con la base al final y sus fechas en texto.
export const seasonsFor = (lang = 'es') => [...catalog.seasons].sort((a, b) => (a.default ? 1 : 0) - (b.default ? 1 : 0)).map((s) => ({
  id: s.id, name: tx(s.name, lang), default: !!s.default,
  dates: s.ranges?.length ? s.ranges.map(([a, b]) => `${day(a, lang)} – ${day(b, lang)}`) : null,
}));
export const seasons = seasonsFor('es');
// Slug seguro para direcciones: usa el del catálogo solo si es válido (minúsculas, números y guiones).
export const slugify = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const safeSlug = (slug, name) => (/^[a-z0-9-]+$/.test(slug || '') ? slug : slugify(name));
export const fmt12 = (hm) => { const [h, m] = hm.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
export const hours = (min) => (min % 60 ? String(min / 60).replace('.', ',') : String(min / 60)) + ' h';
