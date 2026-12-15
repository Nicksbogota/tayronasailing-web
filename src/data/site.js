// Todo lo de las experiencias, barcos, precios y políticas sale del catálogo de Travesía.
// Aquí solo se adapta al formato que usan las páginas, en el idioma pedido. No escribir precios ni textos de tours aquí.
// Los textos fijos (títulos, botones, etiquetas) están en src/i18n/ui.js.
import { catalog, tx, priceOf, resource, seasonsFor, safeSlug } from './catalog.js';
import { t as ui, money, time, hours, dur } from '../i18n/ui.js';
import { GOOGLE_PROFILE_URL } from './reviews.js';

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
    geo: op.meeting_point?.lat && op.meeting_point?.lng ? { lat: op.meeting_point.lat, lng: op.meeting_point.lng } : null,
    // Perfiles públicos (datos estructurados «sameAs»). Agregar TripAdvisor y Facebook cuando Nick pase las direcciones.
    sameAs: ['https://www.instagram.com/tayronasailing/', GOOGLE_PROFILE_URL],
  };

  const fleet = catalog.resources.map((r) => ({
    id: r.id, slug: safeSlug(r.slug, r.name), name: r.name, pax: r.capacity,
    model: r.specs?.model, year: r.specs?.year, rig: r.specs?.rig,
    // Eslora: "51" → "51 pies". "51/58" (casco/total con bauprés) → "51 pies de casco (58 con el bauprés)" en cada idioma.
    length: ((v) => { const m = v.match(/^(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)$/); return m ? T.fleet.hullLoa(m[1], m[2]) : /^\d+([.,]\d+)?$/.test(v) ? `${v} ${T.fleet.feet}` : r.specs?.length; })(String(r.specs?.length ?? '').trim()),
    note: tx(r.description, L),
    img: r.photos?.find((p) => p.cover)?.url ?? r.photos?.[0]?.url ?? null,
    // Galería del barco: su foto + todas las fotos de las experiencias de ese barco en Travesía (sin repetir).
    // Para cambiarlas, se editan las fotos de sus experiencias en el panel de Travesía.
    photos: [...new Map([...(r.photos || []), ...catalog.products.flatMap((p) => p.options.filter((o) => o.resource === r.id).flatMap((o) => o.photos || []))]
      .map((x) => [x.url, { url: x.url, alt: tx(x.alt, L) || `${T.fleet.sailboat(r.name)} · Santa Marta` }])).values()],
  }));

  const photosOf = (arr) => [...(arr || [])].sort((a, b) => (b.cover ? 1 : 0) - (a.cover ? 1 : 0)).map((x) => ({ url: x.url, alt: tx(x.alt, L) || '' }));
  const mainCapacity = catalog.resources[0]?.capacity ?? null; // compartido: el barco principal
  const seasons = seasonsFor(L);
  const privRow = (o) => T.row.priv(resource(o.resource).name, resource(o.resource).capacity);

  const E = T.exp;
  // Datos de cada opción como los muestra el modo viajero (duración, grupo, horarios). Si la opción no trae
  // su propio horario o duración, se usa el del producto.
  const timesOf = (o, p) => (o.times?.length ? o.times : o.start_time ? [o.start_time] : p.times?.length ? p.times : p.start_time ? [p.start_time] : []);
  const optFacts = (o, p, hasPriv) => {
    const r = o.resource ? resource(o.resource) : null;
    const cap = o.capacity ?? r?.capacity ?? mainCapacity;
    return {
      dur: dur(o.duration_min ?? p.duration_min, L),
      group: o.type === 'per_boat' ? E.privateOn(r ? r.name : tx(o.label, L), cap) : hasPriv ? E.sharedOrPrivate : T.upTo(cap),
      times: timesOf(o, p).map((x) => time(x, L)).join(' · '),
    };
  };
  const langsOf = (p) => {
    const v = p.languages ?? op.languages;
    if (!v) return null;
    if (Array.isArray(v)) return v.map((c) => E.langNames[c] || c).join(', ');
    return tx(v, L);
  };
  const factList = (f, langs) => [['dur', E.duration, f.dur], ['group', E.group, f.group], ['times', E.times, f.times], ['langs', E.langs, langs]].filter((x) => x[2]);

  const fromProduct = (p) => {
    const shared = p.options.find((o) => o.type === 'per_person');
    const priv = p.options.filter((o) => o.type === 'per_boat');
    const langs = langsOf(p);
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
      duration: T.duration(hours(p.duration_min, L), time(p.start_time, L)), durationMin: p.duration_min || null,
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
      // Lo que muestra el modo viajero de Travesía
      eyebrow: ((xs) => xs.filter((x, i) => !xs.some((y, j) => j !== i && y.length > x.length && y.toLowerCase().includes(x.toLowerCase()))))([p.place, p.destination, p.category].map((x) => tx(x, L)).filter(Boolean)).join(' · ') || op.city || null,
      badges: E.badges(op.free_cancellation_hours ?? 24).filter(Boolean),
      facts: factList(optFacts(shared, p, priv.length > 0), langs),
      checkin: tx(p.checkin, L), requirements: tx(p.requirements, L), restrictions: tx(p.restrictions, L), cancellation: tx(p.cancellation, L),
      meetLoc: p.meeting_location || null, endLoc: p.end_location || null,
      addons: (p.addons || []).map((a) => [tx(a.name, L), a.price]),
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
          ...optFacts(o, p, priv.length > 0),
        }];
      })),
    };
  };

  const products = catalog.products.map(fromProduct);

  // Página de privados: se arma con las opciones privadas de cada producto del catálogo.
  const privMin = Math.min(...catalog.products.flatMap((p) => p.options.filter((o) => o.type === 'per_boat').map((o) => priceOf(o).boat)));
  const names = fleet.map((b) => b.name);
  const privatePage = {
    id: 'privado', slug: 'velero-privado-santa-marta', img: '/fotos/velero-privado.jpg', imgAlt: T.priv.alt, gallery: fleet.filter((b) => b.img).map((b) => ({ url: b.img, alt: b.name })),
    name: T.priv.name, kindKey: 'private', kind: T.kind.private,
    boatLabel: `${names.slice(0, -1).join(', ')} ${T.priv.or} ${names.at(-1)}`, pax: Math.max(...fleet.map((b) => b.pax)), paxMin: Math.min(...fleet.map((b) => b.pax)),
    duration: T.priv.duration, lead: T.priv.lead,
    box: { product: catalog.products[0].id, option: fleet[0].id, tabs: true },
    from: privMin, unit: T.unit.boat, privateTable: true,
    examplePrices: catalog.products.some((p) => p.options.some((o) => o.example_price)),
    schedule: catalog.products.map((p) => [tx(p.name, L), T.priv.line(hours(p.duration_min, L), time(p.start_time, L))]),
    includes: T.priv.includes, excludes: [], bring: [], notices: [], faqs: [],
    eyebrow: op.city || null, badges: E.badges(op.free_cancellation_hours ?? 24).filter(Boolean),
    facts: factList({ dur: T.priv.duration, group: Math.min(...fleet.map((b) => b.pax)) < Math.max(...fleet.map((b) => b.pax)) ? T.upToByBoat(Math.min(...fleet.map((b) => b.pax)), Math.max(...fleet.map((b) => b.pax))) : E.privateUpTo(Math.max(...fleet.map((b) => b.pax))),
      times: [...new Set(catalog.products.flatMap((p) => timesOf({}, p)))].sort().map((x) => time(x, L)).join(' · ') }, null),
  };

  // Lanchas y yates: todavía NO está en Travesía. Contenido local (pendiente de decidir si se queda).
  const lanchas = {
    id: 'lanchas', slug: 'lanchas-yates-privados',
    // Foto de referencia (Pexels, licencia libre, no es una lancha nuestra). Reemplazar por una foto real en /fotos/ cuando exista.
    img: 'https://images.pexels.com/photos/31663117/pexels-photo-31663117.jpeg?auto=compress&cs=tinysrgb&w=1600', imgAlt: T.boats.photoAlt, gallery: [],
    name: T.boats.name, kindKey: 'private', kind: T.kind.private, boatLabel: T.boats.label, pax: 35,
    duration: T.boats.duration, lead: T.boats.lead,
    box: null, from: 1800000, unit: T.unit.quote,
    schedule: T.boats.schedule, includes: T.boats.includes, excludes: T.boats.excludes,
    bring: [], notices: [], faqs: [], local: true,
    eyebrow: op.city || null, badges: [],
    facts: factList({ dur: T.boats.duration, group: E.privateUpTo(35), times: '' }, null),
  };

  const byId = Object.fromEntries(catalog.products.map((p) => [p.id, p]));
  return (cache[L] = {
    L, T, cop, company, fleet,
    tours: [...products, privatePage, lanchas],
    productIds: catalog.products.map((p) => p.id),
    closures: (byId.pasadia && list(byId.pasadia.notices)[0]) || '',
    rules: list(op.rules),
    extras: op.extras.map((e) => [tx(e.name, L), e.price, e.from]),
    policies: { arrival: list(op.policies.arrival), booking: list(op.policies.booking), cancellation: list(op.policies.cancellation), weather: list(op.policies.weather) },
    faqs: [...list(op.faqs).map((f) => [f.q, f.a]), ...catalog.products.flatMap((p) => list(p.faqs).map((f) => [f.q, f.a]))],
    // Preguntas por secciones: generales (del operador) y las de cada experiencia bajo su nombre,
    // para que "¿A qué hora debo llegar?" no salga repetida sin decir de qué tour es.
    faqGeneral: list(op.faqs).map((f) => [f.q, f.a]),
    faqByProduct: products.filter((p) => p.faqs.length).map((p) => ({ name: p.name, slug: p.slug, faqs: p.faqs })),
  });
}

// Atajos en español (los usan el blog y la caja de prueba).
const es = siteFor('es');
export const { company, fleet, tours, rules, extras, policies, faqs, closures, cop } = es;
