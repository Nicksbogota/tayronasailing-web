// Única fuente de información de las experiencias: el catálogo de Travesía.
// - Si existe la variable TRAVESIA_CATALOG_URL, lo descarga de Travesía al publicar la web.
// - Si no, usa catalog.json: una copia del catálogo de Travesía (sirve para trabajar sin internet
//   y para la vista previa). Se puede refrescar copiando el JSON de /api/public/operators/tayrona-sailing/catalog.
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
// Igual que Travesía: un precio en 0 (o vacío) en otra temporada significa "por llenar" y se usa el de la temporada base.
export const priceOf = (opt, season = defaultSeason) => {
  const base = opt.prices[defaultSeason] || Object.values(opt.prices)[0] || {};
  const p = opt.prices[season] || {};
  const keys = new Set([...Object.keys(base), ...Object.keys(p)]);
  return Object.fromEntries([...keys].map((k) => [k, p[k] > 0 ? p[k] : base[k] ?? 0]));
};
// Temporadas en el orden del catálogo, con la base al final y sus fechas en texto.
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const dia = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MESES[m - 1]} ${y}`; };
export const seasons = [...catalog.seasons].sort((a, b) => (a.default ? 1 : 0) - (b.default ? 1 : 0)).map((s) => ({
  id: s.id, name: tx(s.name), default: !!s.default,
  dates: s.ranges?.length ? s.ranges.map(([a, b]) => `${dia(a)} – ${dia(b)}`) : null,
}));
// Slug seguro para direcciones: usa el del catálogo solo si es válido (minúsculas, números y guiones).
export const slugify = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const safeSlug = (slug, name) => (/^[a-z0-9-]+$/.test(slug || '') ? slug : slugify(name));
export const fmt12 = (hm) => { const [h, m] = hm.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
export const hours = (min) => (min % 60 ? String(min / 60).replace('.', ',') : String(min / 60)) + ' h';
