// Arma el CONFIG de la caja de reserva de prueba a partir del catálogo de Travesía,
// para que la caja, las páginas y Travesía muestren siempre lo mismo.
import { catalog, defaultSeason, priceOf, fmt12, hours, tx } from './catalog.js';

const boats = Object.fromEntries(catalog.resources.map((r) => [r.id, { name: r.name, cap: r.capacity }]));
const products = Object.fromEntries(catalog.products.map((p) => {
  const shared = p.options.find((o) => o.type === 'per_person');
  const sp = priceOf(shared, defaultSeason);
  const where = catalog.operator.meeting_point.name;
  return [p.id, {
    name: { es: tx(p.name, 'es'), en: tx(p.name, 'en') },
    sub: {
      es: `${hours(p.duration_min)} · Salida ${fmt12(p.start_time)} desde ${where}`,
      en: `${hours(p.duration_min).replace(',', '.')} · Departs ${fmt12(p.start_time).replace('a. m.', 'a.m.').replace('p. m.', 'p.m.')} from ${where}`,
    },
    time: p.start_time,
    shared: { adult: sp.adult, child: sp.child },
    privates: Object.fromEntries(p.options.filter((o) => o.type === 'per_boat').map((o) => [o.resource, priceOf(o, defaultSeason).boat])),
  }];
}));

export const CONFIG = { products, boats };

// Caja de reserva: el widget de Travesía (cupos reales y pago). Su dirección sale del catálogo (booking_url).
// Con PREVIEW_LOCAL_WIDGET=1 (vista previa en claude.ai, que no deja cargar otras páginas) usa la caja de prueba /reserva/.
const bookingUrl = catalog.products.find((p) => p.booking_url)?.booking_url;
const widgetBase = !process.env.PREVIEW_LOCAL_WIDGET && bookingUrl ? new URL('/widget/', bookingUrl).href : null;
export const usesTravesiaWidget = !!widgetBase;
export const travesiaOrigin = bookingUrl ? new URL(bookingUrl).origin : null;
export const boxUrl = ({ product = 'pasadia', option = 'shared', tabs = false, lang } = {}) =>
  widgetBase
    ? `${widgetBase}?operator=${catalog.operator.slug}&product=${product}&option=${option}&tabs=${tabs ? 1 : 0}&langs=0${lang ? `&lang=${lang}` : ''}`
    : `/reserva/?product=${product}&option=${option}&tabs=${tabs ? 1 : 0}${lang ? `&lang=${lang}` : ''}`;

export const boatKey = Object.fromEntries(catalog.resources.map((r) => [r.name, r.id]));
