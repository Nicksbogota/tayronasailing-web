// Todo lo de las experiencias, barcos, precios y políticas sale del catálogo de Travesía.
// Aquí solo se adapta al formato que usan las páginas, en el idioma pedido. No escribir precios ni textos de tours aquí.
// Los textos fijos (títulos, botones, etiquetas) están en src/i18n/ui.js.
import { catalog, tx, priceOf, resource, seasonsFor, safeSlug } from './catalog.js';
import { t as ui, money, time, hours } from '../i18n/ui.js';

const op = catalog.operator;
const cache = {};

export function siteFor(L = 'es') {
  if (cache[L]) return cache[L];
  const T = ui(L);
  const list = (v) => tx(v, L) || [];
  const cop = (n) => money(n, L);

  const company = {
    brand: op.name, legal: op.legal_name, nit: op.nit, rnt: op.rnt,
    phone: op.phone, wa: op.whatsapp, email: op.email,
    place: tx(op.meeting_point.instructions, L).split('.')[0],
    meeting: tx(op.meeting_point.instructions, L),
    cancelHours: op.free_cancellation_hours ?? 24,
  };

  const fleet = catalog.resources.map((r) => ({
    id: r.id, slug: safeSlug(r.slug, r.name), name: r.name, pax: r.capacity,
    model: r.specs?.model, year: r.specs?.year, rig: r.specs?.rig,
    length: /^\d+([.,]\d+)?$/.test(String(r.specs?.length ?? '')) ? `${r.specs.length} ${T.fleet.feet}` : r.specs?.length,
    note: tx(r.description, L),
    img: r.photos?.find((p) => p.cover)?.url ?? r.photos?.[0]?.url ?? null,
  }));

  const photosOf = (arr) => [...(arr || [])].sort((a, b) => (b.cover ? 1 : 0) - (a.cover ? 1 : 0)).map((x) => ({ url: x.url, alt: tx(x.alt, L) || '' }));
  const mainCapacity = catalog.resources[0]?.capacity ?? null; // compartido: el barco principal
  const seasons = seasonsFor(L);
  const privRow = (o) => T.row.priv(resource(o.resource).name, resource(o.resource).capacity);

  const fromProduct = (p) => {
    const shared = p.options.find((o) => o.type === 'per_person');
    const priv = p.options.filter((o) => o.type === 'per_boat');
    const sp = priceOf(shared);
    const cover = p.photos.find((x) => x.cover) || p.photos[0];
    const kindKey = priv.length ? 'both' : 'shared';
    return {
      id: p.id, slug: p.slug, img: cover?.url ?? null, imgAlt: tx(cover?.alt, L),
      gallery: p.photos.filter((x) => x !== cover).map((x) => ({ url: x.url, alt: tx(x.alt, L) })),
      name: tx(p.name, L), seoTitle: p.seo?.title?.[L] || null, // sin título SEO en ese idioma: usa el nombre
      kindKey, kind: T.kind[kindKey],
      boatLabel: tx(shared.boat_label, L), pax: shared.capacity ?? mainCapacity,
      start: time(p.start_time, L),
      duration: T.duration(hours(p.duration_min, L), time(p.start_time, L)),
      lead: tx(p.summary, L), description: tx(p.description, L), highlight: tx(p.highlight, L), highlights: list(p.highlights),
      box: { product: p.id },
      from: sp.adult, unit: T.unit.adult,
      examplePrices: priv.some((o) => o.example_price),
      seasonTable: {
        seasons,
        rows: [
          [T.row.adult, ...seasons.map((x) => priceOf(shared, x.id).adult)],
          [T.row.child, ...seasons.map((x) => priceOf(shared, x.id).child)],
          ...priv.map((o) => [privRow(o), ...seasons.map((x) => priceOf(o, x.id).boat)]),
        ],
      },
      meeting: tx(p.meeting_point, L),
      schedule: list(p.itinerary).map((s) => [s.time, s.text]),
      includes: list(p.includes), excludes: list(p.excludes), bring: list(p.bring), notices: list(p.notices),
      faqs: list(p.faqs).map((f) => [f.q, f.a]),
      // Info por opción (cambia la parte izquierda al escoger otra opción en el widget). Null = la del producto.
      optionsInfo: Object.fromEntries(p.options.map((o) => {
        const r = o.resource ? resource(o.resource) : null;
        return [o.id, {
          label: tx(o.label, L), resource: o.resource || null,
          boat: r ? r.name : tx(o.boat_label, L),
          capacity: o.capacity ?? r?.capacity ?? mainCapacity,
          summary: tx(o.summary, L) ?? tx(p.summary, L),
          description: tx(o.description, L) ?? tx(p.description, L),
          photos: o.photos?.length ? photosOf(o.photos) : photosOf(p.photos),
        }];
      })),
    };
  };

  const products = catalog.products.map(fromProduct);

  // Página de privados: se arma con las opciones privadas de cada producto del catálogo.
  const privMin = Math.min(...catalog.products.flatMap((p) => p.options.filter((o) => o.type === 'per_boat').map((o) => priceOf(o).boat)));
  const names = fleet.map((b) => b.name);
  const privatePage = {
    id: 'privado', slug: 'velero-privado-santa-marta', img: '/fotos/velero-privado.jpg', imgAlt: T.priv.alt, gallery: [],
    name: T.priv.name, kindKey: 'private', kind: T.kind.private,
    boatLabel: `${names.slice(0, -1).join(', ')} ${T.priv.or} ${names.at(-1)}`, pax: Math.max(...fleet.map((b) => b.pax)),
    duration: T.priv.duration, lead: T.priv.lead,
    box: { product: catalog.products[0].id, option: fleet[0].id, tabs: true },
    from: privMin, unit: T.unit.boat, privateTable: true,
    examplePrices: catalog.products.some((p) => p.options.some((o) => o.example_price)),
    schedule: catalog.products.map((p) => [tx(p.name, L), T.priv.line(hours(p.duration_min, L), time(p.start_time, L))]),
    includes: T.priv.includes, excludes: [], bring: [], notices: [], faqs: [],
  };

  // Lanchas y yates: todavía NO está en Travesía. Contenido local (pendiente de decidir si se queda).
  const lanchas = {
    id: 'lanchas', slug: 'lanchas-yates-privados', img: null, gallery: [],
    name: T.boats.name, kindKey: 'private', kind: T.kind.private, boatLabel: T.boats.label, pax: 35,
    duration: T.boats.duration, lead: T.boats.lead,
    box: null, from: 1800000, unit: T.unit.quote,
    schedule: T.boats.schedule, includes: T.boats.includes, excludes: T.boats.excludes,
    bring: [], notices: [], faqs: [], local: true,
  };

  const byId = Object.fromEntries(catalog.products.map((p) => [p.id, p]));
  return (cache[L] = {
    L, T, cop, company, fleet,
    tours: [...products, privatePage, lanchas],
    productIds: catalog.products.map((p) => p.id),
    closures: (byId.pasadia && list(byId.pasadia.notices)[0]) || '',
    rules: list(op.rules),
    extras: op.extras.map((e) => [tx(e.name, L), e.price, e.from]),
    policies: { booking: list(op.policies.booking), cancellation: list(op.policies.cancellation), weather: list(op.policies.weather) },
    faqs: [...list(op.faqs).map((f) => [f.q, f.a]), ...catalog.products.flatMap((p) => list(p.faqs).map((f) => [f.q, f.a]))],
  });
}

// Atajos en español (los usan el blog y la caja de prueba).
const es = siteFor('es');
export const { company, fleet, tours, rules, extras, policies, faqs, closures, cop } = es;
