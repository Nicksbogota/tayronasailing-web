// Todo lo de las experiencias, barcos, precios y políticas sale del catálogo de Travesía.
// Aquí solo se adapta al formato que usan las páginas. No escribir precios ni textos de tours aquí.
import { catalog, tx, priceOf, resource, fmt12, hours, seasons, safeSlug } from './catalog.js';

const op = catalog.operator;
const L = 'es';

export const company = {
  brand: op.name,
  legal: op.legal_name,
  nit: op.nit,
  rnt: op.rnt,
  phone: op.phone,
  wa: op.whatsapp,
  email: op.email,
  place: tx(op.meeting_point.instructions, L).split('.')[0],
  meeting: tx(op.meeting_point.instructions, L),
  cancelHours: op.free_cancellation_hours ?? 24,
};

export const cop = (n) => '$' + n.toLocaleString('es-CO');

export const fleet = catalog.resources.map((r) => ({
  id: r.id, slug: safeSlug(r.slug, r.name), name: r.name, pax: r.capacity,
  model: r.specs?.model, year: r.specs?.year, rig: r.specs?.rig,
  length: /^\d+([.,]\d+)?$/.test(String(r.specs?.length ?? '')) ? `${r.specs.length} pies` : r.specs?.length,
  note: tx(r.description, L),
  img: r.photos?.find((p) => p.cover)?.url ?? r.photos?.[0]?.url ?? null,
}));

const list = (v) => tx(v, L) || [];

const photosOf = (arr) => [...(arr || [])].sort((a, b) => (b.cover ? 1 : 0) - (a.cover ? 1 : 0)).map((x) => ({ url: x.url, alt: tx(x.alt, L) || '' }));
const mainCapacity = catalog.resources[0]?.capacity ?? null; // compartido: el barco principal

const fromProduct = (p) => {
  const shared = p.options.find((o) => o.type === 'per_person');
  const priv = p.options.filter((o) => o.type === 'per_boat');
  const sp = priceOf(shared);
  const cover = p.photos.find((x) => x.cover) || p.photos[0];
  return {
    id: p.id, slug: p.slug, img: cover?.url ?? null, imgAlt: tx(cover?.alt, L),
    gallery: p.photos.filter((x) => x !== cover).map((x) => ({ url: x.url, alt: tx(x.alt, L) })),
    name: tx(p.name, L), en: tx(p.name, 'en'), seoTitle: tx(p.seo?.title, L),
    kind: priv.length ? 'Compartido o privado' : 'Compartido',
    boatLabel: tx(shared.boat_label, L), pax: shared.capacity ?? mainCapacity,
    duration: `${hours(p.duration_min)} · salida ${fmt12(p.start_time)}`,
    lead: tx(p.summary, L), description: tx(p.description, L), highlight: tx(p.highlight, L), highlights: list(p.highlights),
    box: { product: p.id },
    from: sp.adult, unit: 'por adulto',
    prices: [
      ['Compartido · adulto (14+)', sp.adult], ['Compartido · niño (3–13)', sp.child], ['Bebés (menores de 3)', sp.infant ?? 0],
      ...priv.map((o) => [`Privado · ${resource(o.resource).name}, hasta ${resource(o.resource).capacity} personas`, priceOf(o).boat]),
    ],
    examplePrices: priv.some((o) => o.example_price),
    seasonTable: {
      seasons,
      rows: [
        ['Compartido · adulto (14+)', ...seasons.map((x) => priceOf(shared, x.id).adult)],
        ['Compartido · niño (3–13)', ...seasons.map((x) => priceOf(shared, x.id).child)],
        ...priv.map((o) => [`Privado · ${resource(o.resource).name}, hasta ${resource(o.resource).capacity} personas`, ...seasons.map((x) => priceOf(o, x.id).boat)]),
      ],
    },
    meeting: tx(p.meeting_point, L),
    schedule: list(p.itinerary).map((s) => [s.time, s.text]),
    includes: list(p.includes), excludes: list(p.excludes), bring: list(p.bring), notices: list(p.notices),
    faqs: list(p.faqs).map((f) => [f.q, f.a]),
    goesToTayrona: p.id === 'pasadia',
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
const byId = Object.fromEntries(catalog.products.map((p) => [p.id, p]));

// Página de privados: se arma con las opciones privadas de cada producto del catálogo.
const privMin = Math.min(...catalog.products.flatMap((p) => p.options.filter((o) => o.type === 'per_boat').map((o) => priceOf(o).boat)));
const privatePage = {
  id: 'privado', slug: 'velero-privado-santa-marta', img: '/fotos/velero-privado.jpg', imgAlt: 'Velero privado fondeado en Bahía Concha', gallery: [],
  name: 'Velero privado', en: 'Private sailboat',
  kind: 'Privado', boatLabel: fleet.map((b) => b.name).join(', ').replace(/, ([^,]*)$/, ' o $1'), pax: Math.max(...fleet.map((b) => b.pax)),
  duration: 'Pasadía o atardecer',
  lead: 'El velero completo para tu grupo. Escoge el barco según cuántos son.',
  box: { product: catalog.products[0].id, option: fleet[0].id, tabs: true },
  from: privMin, unit: 'por barco', prices: [], privateTable: true,
  examplePrices: catalog.products.some((p) => p.options.some((o) => o.example_price)),
  schedule: catalog.products.map((p) => [tx(p.name, L), `${hours(p.duration_min)}, salida ${fmt12(p.start_time)}.`]),
  includes: ['El barco completo con tripulación', 'Lo mismo que incluye el tour compartido'], excludes: [], bring: [], notices: [], faqs: [],
};

// Lanchas y yates: todavía NO está en Travesía. Contenido local (pendiente de decidir si se queda).
const lanchas = {
  id: 'lanchas', slug: 'lanchas-yates-privados', img: null, gallery: [],
  name: 'Lanchas y yates privados', en: 'Private boats and yachts',
  kind: 'Privado', boatLabel: 'Lancha o yate', pax: 35,
  duration: '9:00 a. m. a 5:00 p. m.',
  lead: 'Si prefieres ir a motor, tenemos lanchas y yates para grupos de hasta 35 personas a las playas del Tayrona. Cotización por WhatsApp.',
  box: null, from: 1800000, unit: 'según destino y personas', prices: [],
  schedule: [
    ['9:00 a. m.', 'Encuentro en el Muelle Charter.'],
    ['Destinos', 'Inca Inca, Granate, Bahía Concha, Playa Cristal o Cinto. Paquete completo: Cinto, Cristal y Bahía Concha.'],
    ['5:00 p. m.', 'Regreso a la marina.'],
  ],
  includes: ['Tripulación', 'Sonido', 'Nevera con hielo', '24 botellas de agua'],
  excludes: ['Entrada a la marina: $11.000 por persona', 'Seguro de ingreso a Parques Nacionales: $6.000 por persona'],
  bring: [], notices: [], faqs: [], local: true,
};

export const tours = [...products, privatePage, lanchas];
export const productIds = catalog.products.map((p) => p.id);

export const closures = (byId.pasadia && list(byId.pasadia.notices)[0]) || '';
export const rules = list(op.rules);
export const extras = op.extras.map((e) => [tx(e.name, L), e.price, e.from]);
export const policies = { booking: list(op.policies.booking), cancellation: list(op.policies.cancellation), weather: list(op.policies.weather) };
export const faqs = [...list(op.faqs).map((f) => [f.q, f.a]), ...catalog.products.flatMap((p) => list(p.faqs).map((f) => [f.q, f.a]))];
