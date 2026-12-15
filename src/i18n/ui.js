// Textos fijos de la web en cada idioma. Los textos de los tours (nombres, descripciones, itinerario,
// qué incluye, avisos, preguntas, temporadas) NO van aquí: salen del catálogo de Travesía.
// Para agregar un idioma: sumarlo a LANGS y copiar un bloque completo abajo.

export const LANGS = ['es', 'en', 'fr', 'de'];
export const DEFAULT = 'es';
export const NAMES = { es: 'Español', en: 'English', fr: 'Français', de: 'Deutsch' };
export const LOCALE = { es: 'es-CO', en: 'en-US', fr: 'fr-FR', de: 'de-DE' };
export const OG = { es: 'es_CO', en: 'en_US', fr: 'fr_FR', de: 'de_DE' };
// Idiomas que ya entiende el widget de reservas de Travesía. Los demás abren la caja en inglés.
export const WIDGET_LANGS = ['es', 'en'];
export const widgetLang = (l) => (WIDGET_LANGS.includes(l) ? l : 'en');

// Dirección de una página en otro idioma: el español va sin prefijo; los demás con /en/, /fr/, /de/.
export const href = (lang, path = '/') => (lang === DEFAULT ? path : `/${lang}${path}`);
// Quita el prefijo de idioma de una dirección.
export const basePath = (path) => {
  const m = path.match(/^\/(en|fr|de)(\/.*)?$/);
  return m ? m[2] || '/' : path;
};

const MONTHS = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  de: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'],
};
export const day = (iso, lang) => {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'en' ? `${MONTHS.en[m - 1]} ${d}, ${y}` : lang === 'de' ? `${d}. ${MONTHS.de[m - 1]} ${y}` : `${d} ${MONTHS[lang][m - 1]} ${y}`;
};
export const time = (hm, lang) => {
  const [h, m] = hm.split(':').map(Number);
  const mm = String(m).padStart(2, '0');
  if (lang === 'fr') return `${h}h${mm}`;
  if (lang === 'de') return `${h}:${mm} Uhr`;
  const h12 = ((h + 11) % 12) + 1;
  return lang === 'en' ? `${h12}:${mm} ${h < 12 ? 'am' : 'pm'}` : `${h12}:${mm} ${h < 12 ? 'a. m.' : 'p. m.'}`;
};
export const hours = (min, lang) => {
  const n = min / 60;
  return (lang === 'en' ? String(n) : String(n).replace('.', ',')) + ' h';
};
// En español "$256.000" (así lo leen los colombianos); en otros idiomas "COP 256,000" para que no se confunda con dólares.
// Duración al estilo del modo viajero: "2 h 30 min".
export const dur = (min, lang) => {
  if (!min) return '';
  const h = Math.floor(min / 60), m = min % 60;
  return lang === 'de' ? [h && `${h} Std.`, m && `${m} Min.`].filter(Boolean).join(' ') : [h && `${h} h`, m && `${m} min`].filter(Boolean).join(' ');
};
export const money = (n, lang) => (lang === 'es' ? '$' : 'COP ') + Number(n).toLocaleString(LOCALE[lang]);

const es = {
  exp: {
    badges: (h) => [h ? 'Cancelación gratis' : null, 'Confirmación inmediata'],
    duration: 'Duración', group: 'Grupo', times: 'Horarios', langs: 'Idiomas',
    sharedOrPrivate: 'Compartido o privado', privateOn: (b, n) => `Privado en ${b}, hasta ${n}`, privateUpTo: (n) => `Privado, hasta ${n}`,
    langNames: { es: 'Español', en: 'Inglés', fr: 'Francés', de: 'Alemán', pt: 'Portugués', it: 'Italiano' },
    rating: (r, n, b) => `★ ${r} · ${n} opiniones · ${b}`,
    highlight: 'Destacado', special: 'Lo que la hace especial', itinerary: 'Itinerario', includes: 'Incluye', excludes: 'No incluye', bring: 'Qué llevar',
    addons: 'Adicionales que puedes agregar', meeting: 'Punto de encuentro y check-in', meetTag: 'Punto de encuentro', openMaps: 'Abrir en Google Maps ↗',
    directions: 'Cómo llegar', sameEnd: 'Termina en el mismo punto de partida.', before: 'Antes de reservar', req: 'Requisitos', restr: 'Restricciones',
    notes: 'Ten en cuenta', faq: 'Preguntas frecuentes', cancel: 'Cancelación', seasons: 'Precios por temporada', all: '← Todas las experiencias',
    share: 'Compartir', shareText: (n) => `Mira este plan: ${n}`, copy: 'Copiar enlace', copied: 'Enlace copiado', email: 'Correo',
  },
  nav: { tours: 'Tours', fleet: 'Flota', about: 'Nosotros', blog: 'Blog', faq: 'Preguntas', main: 'Principal', book: 'Reservar', language: 'Idioma', menu: 'Menú' },
  theme: 'Cambiar a modo claro u oscuro',
  foot: { tagline: 'Paseos en velero por la bahía de Santa Marta y el Parque Nacional Natural Tayrona.', contact: 'Contacto', explore: 'Explora', policies: 'Políticas de reserva', legal: 'Legal', privacy: 'Tratamiento de datos personales', terms: 'Términos y condiciones', esOnly: '',
    minors: 'En cumplimiento de la Ley 679 de 2001 y la Ley 1336 de 2009, rechazamos la explotación, la pornografía, el turismo sexual y toda forma de abuso sexual con menores de edad. Estas conductas son sancionadas penal y administrativamente en Colombia.' },
  kind: { shared: 'Compartido', both: 'Compartido o privado', private: 'Privado' },
  unit: { adult: 'por adulto', boat: 'por barco', quote: 'según destino y personas' },
  from: 'Desde',
  upTo: (n) => `Hasta ${n} personas`,
  upToByBoat: (a, b) => `De ${a} a ${b} personas, según el velero`,
  duration: (h, t) => `${h} · encuentro ${t}`,
  row: { adult: 'Compartido · adulto (14+)', child: 'Compartido · niño (3–13)', infant: 'Bebés (menores de 3)', priv: (b, n) => `Privado · ${b}, hasta ${n} personas` },
  free: 'Gratis', na: 'No disponible',
  tour: {
    boat: 'Embarcación', capacity: 'Capacidad', schedule: 'Horario', departure: 'Encuentro', marina: 'Marina Santa Marta',
    prices: 'Precios', pricesNote: 'Precios en pesos colombianos. Los compartidos son por persona; los privados, por el barco completo.',
    rest: 'el resto del año.', examplePriv: 'Precios de los privados de ejemplo, por confirmar.',
    byBoat: 'Precios por barco', sailboat: 'Velero', day: 'Pasadía', sunset: 'Atardecer',
    boatNote: 'Precios en pesos colombianos por el barco completo.', example: 'Precios de ejemplo, por confirmar.',
    how: 'Cómo es', includes: 'Qué incluye', excludes: 'No incluye', bring: 'Qué llevar', meeting: 'Punto de encuentro',
    important: 'Importante', faq: 'Preguntas frecuentes', before: 'Antes de ir', boats: 'Los veleros',
    boatLine: (m, y, n) => `${m}, ${y}. Hasta ${n} personas.`,
    viewing: 'Viendo', seePhotos: 'ver fotos ↑', photo: 'Ver foto',
    cancel: (h) => `Devolución del 100 % si cancelas hasta ${h} horas antes del inicio de la actividad.`, seePolicies: 'Ver políticas',
    quote: 'Cotizar por WhatsApp', quoteShort: 'Cotizar', quoteMail: 'Cotizar por correo', quoteBody: 'Fecha:\nNúmero de personas:\nDestino o plan:\nNombre y celular:\n', inSM: ' en Santa Marta', quoteMsg: 'Hola, quiero cotizar: ', reviews: 'Opiniones en Google', others: 'Otros tours',
    meta: (lead, from, unit) => `${lead} Desde ${from} COP ${unit}. Salida desde la Marina Santa Marta.`,
  },
  priv: {
    name: 'Velero privado', alt: 'Velero privado fondeado en Bahía Concha', lead: 'El velero completo para tu grupo. Escoge el barco según cuántos son.',
    duration: 'Pasadía o atardecer', or: 'o', line: (h, t) => `${h}, encuentro a las ${t}.`,
    includes: ['El barco completo con tripulación', 'Lo mismo que incluye el tour compartido'],
  },
  boats: {
    name: 'Lanchas y yates privados', label: 'Lancha o yate', photoAlt: 'Lancha navegando en agua turquesa (foto de referencia)', duration: '9:00 a. m. a 5:00 p. m.',
    lead: 'Si prefieres ir a motor, tenemos lanchas y yates para grupos de hasta 35 personas a las playas del Tayrona. Cotización por WhatsApp.',
    schedule: [['9:00 a. m.', 'Encuentro en el Muelle Charter.'], ['Destinos', 'Inca Inca, Granate, Bahía Concha, Playa Cristal o Cinto. Paquete completo: Cinto, Cristal y Bahía Concha.'], ['5:00 p. m.', 'Regreso a la marina.']],
    includes: ['Tripulación', 'Sonido', 'Nevera con hielo', '24 botellas de agua'],
    excludes: ['Entrada a la marina: $11.000 por persona', 'Seguro de ingreso a Parques Nacionales: $6.000 por persona'],
  },
  home: {
    title: 'Paseos en velero al Parque Tayrona desde Santa Marta | Tayrona Sailing',
    desc: 'Pasadías, atardeceres y veleros privados al Parque Tayrona desde la Marina Santa Marta. Tres veleros clásicos, capitanes certificados y reserva en línea.',
    heroAlt: 'El velero Sonata fondeado en Bahía Concha, Parque Tayrona',
    h1: 'Navega al Parque Tayrona a bordo de un velero clásico',
    lead: 'Pasadías, atardeceres y veleros privados desde la Marina Santa Marta, en tres veleros clásicos con capitanes certificados.',
    cta: 'Ver tours y reservar', wa: 'Escribir por WhatsApp',
    facts: ['<b>3</b> veleros: Sonata, Dragon Lady y Anna Lezah', 'Bahía Concha a <b>1 h 15 min</b>', 'RNT <b>{rnt}</b>'],
    strip: 'Reservar', bookDay: 'Reservar pasadía', bookSunset: 'Reservar atardecer', bookPriv: 'Reservar privado',
    subDay: (t, p) => `Bahía Concha · ${t} · desde ${p}`, subSunset: (t, p) => `Bahía de Santa Marta · ${t} · desde ${p}`, subPriv: (p) => `El velero para tu grupo · desde ${p}`,
    toursH: 'Tours en velero', toursP: 'Dos experiencias en velero, compartidas o privadas, y lanchas para grupos grandes.',
    directH: 'Reserva directo con el operador', directP: 'Somos los dueños y operadores de los barcos. Cuando reservas aquí hablas con quien te va a llevar al mar.',
    direct: (h) => ['La tarifa queda fija desde que pagas, aunque después cambien los precios.', `Devolución del 100 % si cancelas hasta ${h} horas antes del inicio de la actividad.`, 'Te recibimos en portería y te guiamos con el código QR de entrada a la marina.', 'Grupos de 8 o más personas: cotización especial.'],
    fleetH: 'Tres veleros clásicos', fleetP: 'Barcos de vela de verdad, no lanchas: a vela cuando el viento lo permite y a motor cuando hace falta, por la costa del Tayrona.',
    safetyH: 'Seguridad a bordo',
    safety: [['Capitanes certificados', 'Tripulación con décadas de experiencia en estas aguas.'], ['Equipo completo', 'Chaleco para cada pasajero, GPS, radio VHF, luces de navegación y botiquín.'], ['Barcos certificados', 'Certificación marítima anual y mantenimiento riguroso.'], ['Empresa registrada', '{legal}, RNT {rnt}, NIT {nit}.']],
    faqH: 'Preguntas frecuentes', faqP: (p) => `¿No encuentras tu respuesta? Escríbenos al ${p}.`, all: 'Ver todas', blogH: 'Del blog',
  },
  tours: {
    title: 'Tours en velero en Santa Marta y el Parque Tayrona | Tayrona Sailing',
    desc: 'Velero a Bahía Concha en el Parque Tayrona y atardecer en velero por la bahía de Santa Marta, compartidos o privados.',
    groups: [['Tours en velero', 'Dos experiencias, cada una compartida (pagas por persona) o privada (el barco para tu grupo).'], ['Privados y grupos', 'Escoge el velero según el tamaño de tu grupo, o ve a motor en lancha o yate.']],
  },
  fleet: {
    title: 'Nuestra flota de veleros clásicos | Tayrona Sailing', desc: 'Sonata, Dragon Lady y Anna Lezah: tres veleros clásicos para navegar al Parque Tayrona desde Santa Marta.',
    h1: 'Nuestra flota', lead: 'Tres veleros clásicos, cada uno con su carácter.', see: (n) => `Ver y reservar ${n} privado`,
    model: 'Modelo', year: 'Año', length: 'Eslora', capacity: 'Capacidad', rig: 'Aparejo', tbc: 'por confirmar', persons: (n) => `${n} personas`, feet: 'pies', hullLoa: (h, t) => `${h} pies de casco (${t} con el bauprés)`,
    safetyH: 'Seguridad en todos los barcos', safety: ['Chaleco salvavidas para cada pasajero', 'GPS, radio VHF y luces de navegación', 'Botiquín de primeros auxilios', 'Certificación marítima anual', 'Charla de seguridad antes de zarpar'],
    sailboat: (n) => `Velero ${n}`,
  },
  boat: {
    title: (n) => `Velero ${n} privado en Santa Marta | Tayrona Sailing`,
    desc: (n, p) => `Alquila el velero ${n} para tu grupo, hasta ${p} personas: pasadía a Bahía Concha o atardecer por la bahía de Santa Marta.`,
    prices: 'Precios en privado', note: (p) => `Precio en pesos colombianos por el barco completo, hasta ${p} personas.`,
    sheet: 'Ficha del barco', more: 'Qué incluye y cómo es cada recorrido: en la página de cada tour (enlaces en la tabla).',
  },
  faq: {
    title: 'Preguntas frecuentes y políticas | Tayrona Sailing', desc: 'Todo lo que necesitas saber antes de tu paseo en velero al Tayrona: reservas, pagos, cancelaciones, qué llevar y seguridad.',
    h1: 'Preguntas frecuentes', lead: 'Antes de reservar, revisa también nuestras políticas.',
    policies: 'Políticas de reserva y cancelación', arrival: 'Horarios, llegada y abordaje', booking: 'Reservas y pago', cancel: 'Cancelaciones', weather: 'Clima y cierres del parque', onboard: 'A bordo', extras: 'Otros servicios a bordo', from: 'desde ',
  },
  about: {
    title: 'Quiénes somos | Tayrona Sailing, Santa Marta', desc: 'Tayrona Sailing es una empresa de navegantes de Santa Marta que opera tres veleros clásicos al Parque Tayrona.',
    h1: 'Navegantes de Santa Marta', lead: 'Llevamos viajeros al Tayrona a bordo de veleros clásicos.',
    storyH: 'Nuestra historia',
    story: ['Tayrona Sailing nació en 2018, cuando Nicolás y Kevin, dos amantes de la navegación a vela, se juntaron con una idea sencilla: llevar a la gente al Parque Tayrona en velero.', 'Llegar a sus bahías en un velero clásico, a vela cuando el viento acompaña y a motor cuando hace falta, es una experiencia única, de esas que hay que vivir cuando se visita Santa Marta.', 'Empezamos con Sonata, un velero Formosa construido en 1979. El proyecto fue creciendo y hoy contamos con tres veleros clásicos: Sonata, Dragon Lady y Anna Lezah.', 'Navegamos con cuidado: grupos pequeños, sin dejar rastro y respetando los ecosistemas del parque.'],
    photo: 'Capitán al timón de un velero de Tayrona Sailing',
    valuesH: 'Lo que nos importa',
    values: [['Seguridad', 'Capitanes y barcos certificados, equipo completo y charla de seguridad.'], ['Grupos pequeños', 'Limitamos los cupos para que la experiencia sea tranquila.'], ['Vela de verdad', 'Veleros, no lanchas llenas de gente.'], ['El mar cuidado', 'No dejamos rastro y protegemos el parque.']],
    dataH: 'Datos de la empresa', legal: 'Razón social', rnt: 'Registro Nacional de Turismo', place: 'Sede', phone: 'Teléfono y WhatsApp',
    crewH: 'Nuestro equipo', crewP: 'Las personas que organizan tu viaje, te reciben a bordo y llevan el timón.',
  },
  reviews: {
    title: 'Lo que dicen nuestros pasajeros', stars: (n) => `${n} de 5 estrellas`, count: 'reseñas en Google',
    fallback: 'Lee las opiniones de quienes ya navegaron con nosotros.', all: 'Ver todas en Google', source: 'Reseñas tomadas de Google.',
  },
  ig: { text: 'Atardeceres, días de bahía y la vida a bordo de nuestros veleros.', follow: 'Síguenos en Instagram', see: (h) => `Ver @${h} en Instagram` },
  map: { marina: 'Marina Santa Marta', sierra: 'Sierra Nevada de Santa Marta' },
  pending: 'Foto pendiente',
};

const en = {
  exp: {
    badges: (h) => [h ? 'Free cancellation' : null, 'Instant confirmation'],
    duration: 'Duration', group: 'Group', times: 'Times', langs: 'Languages',
    sharedOrPrivate: 'Shared or private', privateOn: (b, n) => `Private on ${b}, up to ${n}`, privateUpTo: (n) => `Private, up to ${n}`,
    langNames: { es: 'Spanish', en: 'English', fr: 'French', de: 'German', pt: 'Portuguese', it: 'Italian' },
    rating: (r, n, b) => `★ ${r} · ${n} reviews · ${b}`,
    highlight: 'Highlight', special: 'What makes it special', itinerary: 'Itinerary', includes: 'Included', excludes: 'Not included', bring: 'What to bring',
    addons: 'Add-ons you can include', meeting: 'Meeting point and check-in', meetTag: 'Meeting point', openMaps: 'Open in Google Maps ↗',
    directions: 'Get directions', sameEnd: 'Ends back at the meeting point.', before: 'Before you book', req: 'Requirements', restr: 'Restrictions',
    notes: 'Good to know', faq: 'Frequently asked questions', cancel: 'Cancellation', seasons: 'Prices by season', all: '← All experiences',
    share: 'Share', shareText: (n) => `Check out this trip: ${n}`, copy: 'Copy link', copied: 'Link copied', email: 'Email',
  },
  nav: { tours: 'Tours', fleet: 'Fleet', about: 'About us', blog: 'Blog', faq: 'FAQ', main: 'Main', book: 'Book now', language: 'Language', menu: 'Menu' },
  theme: 'Switch light or dark mode',
  foot: { tagline: 'Sailing trips around Santa Marta bay and Tayrona National Park.', contact: 'Contact', explore: 'Explore', policies: 'Booking policy', legal: 'Legal', privacy: 'Privacy policy', terms: 'Terms and conditions', esOnly: ' (in Spanish)',
    minors: 'In compliance with Colombian Laws 679 of 2001 and 1336 of 2009, we reject the sexual exploitation of minors, child pornography, sex tourism and every form of sexual abuse of minors. These acts are punished by criminal and administrative penalties in Colombia.' },
  kind: { shared: 'Shared', both: 'Shared or private', private: 'Private' },
  unit: { adult: 'per adult', boat: 'per boat', quote: 'depending on destination and group' },
  from: 'From',
  upTo: (n) => `Up to ${n} guests`,
  upToByBoat: (a, b) => `${a} to ${b} guests, depending on the boat`,
  duration: (h, t) => `${h} · meet at ${t}`,
  row: { adult: 'Shared · adult (14+)', child: 'Shared · child (3–13)', infant: 'Infants (under 3)', priv: (b, n) => `Private · ${b}, up to ${n} guests` },
  free: 'Free', na: 'Not available',
  tour: {
    boat: 'Boat', capacity: 'Capacity', schedule: 'Schedule', departure: 'Meeting time', marina: 'Santa Marta Marina',
    prices: 'Prices', pricesNote: 'Prices in Colombian pesos. Shared trips are per person; private trips are for the whole boat.',
    rest: 'the rest of the year.', examplePriv: 'Private prices are examples, to be confirmed.',
    byBoat: 'Prices per boat', sailboat: 'Sailboat', day: 'Day trip', sunset: 'Sunset',
    boatNote: 'Prices in Colombian pesos for the whole boat.', example: 'Example prices, to be confirmed.',
    how: 'How it goes', includes: "What's included", excludes: 'Not included', bring: 'What to bring', meeting: 'Meeting point',
    important: 'Good to know', faq: 'Frequently asked questions', before: 'Before you go', boats: 'The sailboats',
    boatLine: (m, y, n) => `${m}, ${y}. Up to ${n} guests.`,
    viewing: 'Viewing', seePhotos: 'see photos ↑', photo: 'See photo',
    cancel: (h) => `Full refund if you cancel up to ${h} hours before the activity starts.`, seePolicies: 'See policies',
    quote: 'Get a quote on WhatsApp', quoteShort: 'Get a quote', quoteMail: 'Ask for a quote by email', quoteBody: 'Date:\nNumber of people:\nDestination or plan:\nName and phone:\n', inSM: ' in Santa Marta', quoteMsg: "Hi, I'd like a quote for: ", reviews: 'Google reviews', others: 'More tours',
    meta: (lead, from, unit) => `${lead} From ${from} COP ${unit}. Departs from Santa Marta Marina.`,
  },
  priv: {
    name: 'Private sailboat', alt: 'Private sailboat anchored in Bahía Concha', lead: 'The whole sailboat for your group. Choose the boat by group size.',
    duration: 'Day trip or sunset', or: 'or', line: (h, t) => `${h}, meet at ${t}.`,
    includes: ['The whole boat with crew', 'Everything included in the shared tour'],
  },
  boats: {
    name: 'Private boats and yachts', photoAlt: 'Speedboat on turquoise water (reference photo)', label: 'Motorboat or yacht', duration: '9:00 am to 5:00 pm',
    lead: 'Prefer to go by motor? We have motorboats and yachts for groups of up to 35 to the beaches of Tayrona. Quote on WhatsApp.',
    schedule: [['9:00 am', 'Meet at the Charter Dock.'], ['Destinations', 'Inca Inca, Granate, Bahía Concha, Playa Cristal or Cinto. Full package: Cinto, Cristal and Bahía Concha.'], ['5:00 pm', 'Back at the marina.']],
    includes: ['Crew', 'Sound system', 'Cooler with ice', '24 bottles of water'],
    excludes: ['Marina entrance: COP 11,000 per person', 'National Parks entry insurance: COP 6,000 per person'],
  },
  home: {
    title: 'Sailing trips to Tayrona National Park from Santa Marta | Tayrona Sailing',
    desc: 'Day trips, sunset sails and private charters to Tayrona National Park on three classic sailboats, departing from Santa Marta Marina. Book online.',
    heroAlt: 'The sailboat Sonata anchored in Bahía Concha, Tayrona National Park',
    h1: 'Sail to Tayrona National Park aboard a classic sailboat',
    lead: 'Day trips, sunset sails and private charters from Santa Marta Marina, on three classic sailboats with certified captains.',
    cta: 'See tours and book', wa: 'Chat on WhatsApp',
    facts: ['<b>3</b> sailboats: Sonata, Dragon Lady and Anna Lezah', 'Bahía Concha in <b>1 h 15 min</b>', 'Tourism registry <b>{rnt}</b>'],
    strip: 'Book', bookDay: 'Book the day trip', bookSunset: 'Book the sunset', bookPriv: 'Book a private boat',
    subDay: (t, p) => `Bahía Concha · ${t} · from ${p}`, subSunset: (t, p) => `Santa Marta bay · ${t} · from ${p}`, subPriv: (p) => `The sailboat for your group · from ${p}`,
    toursH: 'Sailing tours', toursP: 'Two sailing trips, shared or private, plus motorboats for large groups.',
    directH: 'Book direct with the operator', directP: 'We own and run the boats. When you book here, you talk to the people who will take you to sea.',
    direct: (h) => ['Your rate is locked in when you pay, even if prices change later.', `Full refund if you cancel up to ${h} hours before the activity starts.`, 'We meet you at the marina gate and help you with the QR entry code.', 'Groups of 8 or more: special quote.'],
    fleetH: 'Three classic sailboats', fleetP: 'Real sailing boats, not speedboats: under sail when the wind allows and under engine when needed, along the Tayrona coast.',
    safetyH: 'Safety on board',
    safety: [['Certified captains', 'A crew with decades of experience in these waters.'], ['Full equipment', 'A life jacket for every guest, GPS, VHF radio, navigation lights and first aid kit.'], ['Certified boats', 'Annual maritime certification and careful maintenance.'], ['Registered company', '{legal}, tourism registry {rnt}, tax ID {nit}.']],
    faqH: 'Frequently asked questions', faqP: (p) => `Can't find your answer? Write to us at ${p}.`, all: 'See all', blogH: 'From the blog',
  },
  tours: {
    title: 'Sailing tours in Santa Marta and Tayrona National Park | Tayrona Sailing',
    desc: 'Sail to Bahía Concha in Tayrona National Park or watch the sunset from a sailboat in Santa Marta bay, shared or private.',
    groups: [['Sailing tours', 'Two trips, each one shared (pay per person) or private (the boat for your group).'], ['Private and groups', 'Choose the sailboat by group size, or go by motor on a boat or yacht.']],
  },
  fleet: {
    title: 'Our fleet of classic sailboats | Tayrona Sailing', desc: 'Sonata, Dragon Lady and Anna Lezah: three classic sailboats to sail to Tayrona National Park from Santa Marta.',
    h1: 'Our fleet', lead: 'Three classic sailboats, each with its own character.', see: (n) => `See and book ${n} privately`,
    model: 'Model', year: 'Year', length: 'Length', capacity: 'Capacity', rig: 'Rig', tbc: 'to be confirmed', persons: (n) => `${n} guests`, feet: 'ft', hullLoa: (h, t) => `${h} ft hull (${t} ft with bowsprit)`,
    safetyH: 'Safety on every boat', safety: ['A life jacket for every guest', 'GPS, VHF radio and navigation lights', 'First aid kit', 'Annual maritime certification', 'Safety briefing before departure'],
    sailboat: (n) => `Sailboat ${n}`,
  },
  boat: {
    title: (n) => `Private sailboat ${n} in Santa Marta | Tayrona Sailing`,
    desc: (n, p) => `Charter the sailboat ${n} for your group of up to ${p}: day trip to Bahía Concha or sunset in Santa Marta bay.`,
    prices: 'Private prices', note: (p) => `Price in Colombian pesos for the whole boat, up to ${p} guests.`,
    sheet: 'Boat details', more: "What's included and how each trip goes: see each tour's page (links in the table).",
  },
  faq: {
    title: 'FAQ and policies | Tayrona Sailing', desc: 'Everything you need to know before your sailing trip to Tayrona: bookings, payments, cancellations, what to bring and safety.',
    h1: 'Frequently asked questions', lead: 'Before booking, please also read our policies.',
    policies: 'Booking and cancellation policy', arrival: 'Schedule, arrival and boarding', booking: 'Bookings and payment', cancel: 'Cancellations', weather: 'Weather and park closures', onboard: 'On board', extras: 'Other services on board', from: 'from ',
  },
  about: {
    title: 'About us | Tayrona Sailing, Santa Marta', desc: 'Tayrona Sailing is a Santa Marta sailing company running three classic sailboats to Tayrona National Park.',
    h1: 'Sailors from Santa Marta', lead: 'We take travelers to Tayrona aboard classic sailboats.',
    storyH: 'Our story',
    story: ['Tayrona Sailing was born in 2018, when Nicolás and Kevin, two people who love sailing, teamed up with a simple idea: take people to Tayrona National Park by sailboat.', 'Reaching its bays on a classic sailboat, under sail when the wind is with us and under engine when needed, is a one-of-a-kind experience, the kind you shouldn’t miss when you visit Santa Marta.', 'We started with Sonata, a Formosa sailboat built in 1979. The company kept growing, and today we sail three classic sailboats: Sonata, Dragon Lady and Anna Lezah.', 'We sail with care: small groups, leaving no trace and respecting the park’s ecosystems.'],
    photo: 'Captain at the helm of a Tayrona Sailing sailboat',
    valuesH: 'What we care about',
    values: [['Safety', 'Certified captains and boats, full equipment and a safety briefing.'], ['Small groups', 'We limit the number of guests so the trip stays relaxed.'], ['Real sailing', 'Sailboats, not crowded speedboats.'], ['Caring for the sea', 'We leave no trace and protect the park.']],
    dataH: 'Company details', legal: 'Legal name', rnt: 'National Tourism Registry', place: 'Base', phone: 'Phone and WhatsApp',
    crewH: 'Our team', crewP: 'The people who plan your trip, welcome you on board and take the helm.',
  },
  reviews: {
    title: 'What our guests say', stars: (n) => `${n} out of 5 stars`, count: 'reviews on Google',
    fallback: 'Read what people who sailed with us have to say.', all: 'See all on Google', source: 'Reviews from Google.',
  },
  ig: { text: 'Sunsets, bay days and life on board our sailboats.', follow: 'Follow us on Instagram', see: (h) => `See @${h} on Instagram` },
  map: { marina: 'Santa Marta Marina', sierra: 'Sierra Nevada de Santa Marta' },
  pending: 'Photo coming soon',
};

const fr = {
  exp: {
    badges: (h) => [h ? 'Annulation gratuite' : null, 'Confirmation immédiate'],
    duration: 'Durée', group: 'Groupe', times: 'Horaires', langs: 'Langues',
    sharedOrPrivate: 'Partagé ou privé', privateOn: (b, n) => `Privé sur ${b}, jusqu’à ${n}`, privateUpTo: (n) => `Privé, jusqu’à ${n}`,
    langNames: { es: 'Espagnol', en: 'Anglais', fr: 'Français', de: 'Allemand', pt: 'Portugais', it: 'Italien' },
    rating: (r, n, b) => `★ ${r} · ${n} avis · ${b}`,
    highlight: 'À la une', special: 'Ce qui la rend unique', itinerary: 'Programme', includes: 'Inclus', excludes: 'Non inclus', bring: 'À emporter',
    addons: 'Suppléments à ajouter', meeting: 'Point de rendez-vous et accueil', meetTag: 'Point de rendez-vous', openMaps: 'Ouvrir dans Google Maps ↗',
    directions: 'Itinéraire', sameEnd: 'Retour au point de départ.', before: 'Avant de réserver', req: 'Conditions', restr: 'Restrictions',
    notes: 'À savoir', faq: 'Questions fréquentes', cancel: 'Annulation', seasons: 'Tarifs par saison', all: '← Toutes les expériences',
    share: 'Partager', shareText: (n) => `Regarde cette sortie : ${n}`, copy: 'Copier le lien', copied: 'Lien copié', email: 'E-mail',
  },
  nav: { tours: 'Excursions', fleet: 'Flotte', about: 'Qui sommes-nous', blog: 'Blog', faq: 'FAQ', main: 'Principal', book: 'Réserver', language: 'Langue', menu: 'Menu' },
  theme: 'Passer en mode clair ou sombre',
  foot: { tagline: 'Sorties en voilier dans la baie de Santa Marta et le parc national Tayrona.', contact: 'Contact', explore: 'Découvrir', policies: 'Conditions de réservation', legal: 'Mentions légales', privacy: 'Protection des données', terms: 'Conditions générales', esOnly: ' (en espagnol)',
    minors: 'Conformément aux lois colombiennes 679 de 2001 et 1336 de 2009, nous rejetons l’exploitation sexuelle des mineurs, la pédopornographie, le tourisme sexuel et toute forme d’abus sexuel envers des mineurs. Ces actes sont punis pénalement et administrativement en Colombie.' },
  kind: { shared: 'Partagé', both: 'Partagé ou privé', private: 'Privé' },
  unit: { adult: 'par adulte', boat: 'par bateau', quote: 'selon la destination et le groupe' },
  from: 'À partir de',
  upTo: (n) => `Jusqu’à ${n} personnes`,
  upToByBoat: (a, b) => `De ${a} à ${b} personnes selon le voilier`,
  duration: (h, t) => `${h} · rendez-vous ${t}`,
  row: { adult: 'Partagé · adulte (14+)', child: 'Partagé · enfant (3–13)', infant: 'Bébés (moins de 3 ans)', priv: (b, n) => `Privé · ${b}, jusqu’à ${n} personnes` },
  free: 'Gratuit', na: 'Non disponible',
  tour: {
    boat: 'Bateau', capacity: 'Capacité', schedule: 'Horaires', departure: 'Rendez-vous', marina: 'Marina de Santa Marta',
    prices: 'Tarifs', pricesNote: 'Tarifs en pesos colombiens. Les sorties partagées sont par personne ; les privées, pour le bateau entier.',
    rest: 'le reste de l’année.', examplePriv: 'Tarifs privés donnés à titre d’exemple, à confirmer.',
    byBoat: 'Tarifs par bateau', sailboat: 'Voilier', day: 'Journée', sunset: 'Coucher de soleil',
    boatNote: 'Tarifs en pesos colombiens pour le bateau entier.', example: 'Tarifs donnés à titre d’exemple, à confirmer.',
    how: 'Déroulement', includes: 'Inclus', excludes: 'Non inclus', bring: 'À emporter', meeting: 'Point de rendez-vous',
    important: 'À savoir', faq: 'Questions fréquentes', before: 'Avant de partir', boats: 'Les voiliers',
    boatLine: (m, y, n) => `${m}, ${y}. Jusqu’à ${n} personnes.`,
    viewing: 'Vous regardez', seePhotos: 'voir les photos ↑', photo: 'Voir la photo',
    cancel: (h) => `Remboursement intégral en cas d’annulation jusqu’à ${h} heures avant le début de l’activité.`, seePolicies: 'Voir les conditions',
    quote: 'Demander un devis sur WhatsApp', quoteShort: 'Devis', quoteMail: 'Devis par e-mail', quoteBody: 'Date :\nNombre de personnes :\nDestination ou programme :\nNom et téléphone :\n', inSM: ' à Santa Marta', quoteMsg: 'Bonjour, je souhaite un devis pour : ', reviews: 'Avis Google', others: 'Autres excursions',
    meta: (lead, from, unit) => `${lead} À partir de ${from} COP ${unit}. Départ de la marina de Santa Marta.`,
  },
  priv: {
    name: 'Voilier privé', alt: 'Voilier privé au mouillage à Bahía Concha', lead: 'Le voilier entier pour votre groupe. Choisissez le bateau selon le nombre de personnes.',
    duration: 'Journée ou coucher de soleil', or: 'ou', line: (h, t) => `${h}, rendez-vous à ${t}.`,
    includes: ['Le bateau entier avec équipage', 'Tout ce qui est inclus dans la sortie partagée'],
  },
  boats: {
    name: 'Bateaux à moteur et yachts privés', photoAlt: 'Vedette sur une eau turquoise (photo d’illustration)', label: 'Bateau à moteur ou yacht', duration: '9h00 à 17h00',
    lead: 'Vous préférez le moteur ? Nous avons des bateaux et des yachts pour des groupes jusqu’à 35 personnes vers les plages du Tayrona. Devis sur WhatsApp.',
    schedule: [['9h00', 'Rendez-vous au quai des charters (Muelle Charter).'], ['Destinations', 'Inca Inca, Granate, Bahía Concha, Playa Cristal ou Cinto. Formule complète : Cinto, Cristal et Bahía Concha.'], ['17h00', 'Retour à la marina.']],
    includes: ['Équipage', 'Sono', 'Glacière avec glace', '24 bouteilles d’eau'],
    excludes: ['Entrée à la marina : 11 000 COP par personne', 'Assurance d’entrée aux parcs nationaux : 6 000 COP par personne'],
  },
  home: {
    title: 'Sorties en voilier au parc Tayrona depuis Santa Marta | Tayrona Sailing',
    desc: 'Journées, couchers de soleil et voiliers privés vers le parc national Tayrona au départ de la marina de Santa Marta. Trois voiliers classiques, réservation en ligne.',
    heroAlt: 'Le voilier Sonata au mouillage à Bahía Concha, parc national Tayrona',
    h1: 'Naviguez jusqu’au parc Tayrona à bord d’un voilier classique',
    lead: 'Journées, couchers de soleil et voiliers privés depuis la marina de Santa Marta, à bord de trois voiliers classiques avec des capitaines certifiés.',
    cta: 'Voir les excursions et réserver', wa: 'Écrire sur WhatsApp',
    facts: ['<b>3</b> voiliers : Sonata, Dragon Lady et Anna Lezah', 'Bahía Concha en <b>1 h 15</b>', 'Registre du tourisme <b>{rnt}</b>'],
    strip: 'Réserver', bookDay: 'Réserver la journée', bookSunset: 'Réserver le coucher de soleil', bookPriv: 'Réserver un voilier privé',
    subDay: (t, p) => `Bahía Concha · ${t} · dès ${p}`, subSunset: (t, p) => `Baie de Santa Marta · ${t} · dès ${p}`, subPriv: (p) => `Le voilier pour votre groupe · dès ${p}`,
    toursH: 'Sorties en voilier', toursP: 'Deux sorties en voilier, partagées ou privées, et des bateaux à moteur pour les grands groupes.',
    directH: 'Réservez directement auprès de l’opérateur', directP: 'Nous sommes propriétaires et exploitants des bateaux. En réservant ici, vous parlez à ceux qui vous emmènent en mer.',
    direct: (h) => ['Votre tarif est garanti dès le paiement, même si les prix changent ensuite.', `Remboursement intégral en cas d’annulation jusqu’à ${h} heures avant le début de l’activité.`, 'Nous vous accueillons à l’entrée et vous aidons avec le code QR d’accès à la marina.', 'Groupes de 8 personnes ou plus : devis spécial.'],
    fleetH: 'Trois voiliers classiques', fleetP: 'De vrais voiliers, pas des vedettes : à la voile quand le vent le permet et au moteur si besoin, le long de la côte du Tayrona.',
    safetyH: 'Sécurité à bord',
    safety: [['Capitaines certifiés', 'Un équipage avec des décennies d’expérience dans ces eaux.'], ['Équipement complet', 'Un gilet pour chaque passager, GPS, radio VHF, feux de navigation et trousse de secours.'], ['Bateaux certifiés', 'Certification maritime annuelle et entretien rigoureux.'], ['Entreprise enregistrée', '{legal}, registre du tourisme {rnt}, NIT {nit}.']],
    faqH: 'Questions fréquentes', faqP: (p) => `Vous ne trouvez pas la réponse ? Écrivez-nous au ${p}.`, all: 'Tout voir', blogH: 'Le blog',
  },
  tours: {
    title: 'Sorties en voilier à Santa Marta et au parc Tayrona | Tayrona Sailing',
    desc: 'Voilier vers Bahía Concha dans le parc national Tayrona et coucher de soleil en voilier dans la baie de Santa Marta, en partagé ou en privé.',
    groups: [['Sorties en voilier', 'Deux sorties, chacune en partagé (prix par personne) ou en privé (le bateau pour votre groupe).'], ['Privé et groupes', 'Choisissez le voilier selon la taille de votre groupe, ou partez en bateau à moteur ou en yacht.']],
  },
  fleet: {
    title: 'Notre flotte de voiliers classiques | Tayrona Sailing', desc: 'Sonata, Dragon Lady et Anna Lezah : trois voiliers classiques pour naviguer jusqu’au parc Tayrona depuis Santa Marta.',
    h1: 'Notre flotte', lead: 'Trois voiliers classiques, chacun avec son caractère.', see: (n) => `Voir et réserver ${n} en privé`,
    model: 'Modèle', year: 'Année', length: 'Longueur', capacity: 'Capacité', rig: 'Gréement', tbc: 'à confirmer', persons: (n) => `${n} personnes`, feet: 'pieds', hullLoa: (h, t) => `${h} pieds de coque (${t} avec le beaupré)`,
    safetyH: 'La sécurité sur tous nos bateaux', safety: ['Un gilet de sauvetage pour chaque passager', 'GPS, radio VHF et feux de navigation', 'Trousse de premiers secours', 'Certification maritime annuelle', 'Consignes de sécurité avant le départ'],
    sailboat: (n) => `Voilier ${n}`,
  },
  boat: {
    title: (n) => `Voilier ${n} privé à Santa Marta | Tayrona Sailing`,
    desc: (n, p) => `Louez le voilier ${n} pour votre groupe, jusqu’à ${p} personnes : journée à Bahía Concha ou coucher de soleil dans la baie de Santa Marta.`,
    prices: 'Tarifs en privé', note: (p) => `Tarif en pesos colombiens pour le bateau entier, jusqu’à ${p} personnes.`,
    sheet: 'Fiche technique', more: 'Ce qui est inclus et le déroulement de chaque sortie : voir la page de chaque excursion (liens dans le tableau).',
  },
  faq: {
    title: 'Questions fréquentes et conditions | Tayrona Sailing', desc: 'Tout ce qu’il faut savoir avant votre sortie en voilier au Tayrona : réservation, paiement, annulation, quoi emporter et sécurité.',
    h1: 'Questions fréquentes', lead: 'Avant de réserver, lisez aussi nos conditions.',
    policies: 'Conditions de réservation et d’annulation', arrival: 'Horaires, arrivée et embarquement', booking: 'Réservation et paiement', cancel: 'Annulations', weather: 'Météo et fermetures du parc', onboard: 'À bord', extras: 'Autres services à bord', from: 'dès ',
  },
  about: {
    title: 'Qui sommes-nous | Tayrona Sailing, Santa Marta', desc: 'Tayrona Sailing est une entreprise de navigateurs de Santa Marta qui exploite trois voiliers classiques vers le parc Tayrona.',
    h1: 'Navigateurs de Santa Marta', lead: 'Nous emmenons les voyageurs au Tayrona à bord de voiliers classiques.',
    storyH: 'Notre histoire',
    story: ['Tayrona Sailing est née en 2018, quand Nicolás et Kevin, deux passionnés de voile, se sont associés autour d’une idée simple : emmener les voyageurs au parc Tayrona en voilier.', 'Rejoindre ses baies à bord d’un voilier classique, à la voile quand le vent le permet et au moteur quand il le faut, est une expérience unique, à ne pas manquer lors d’un séjour à Santa Marta.', 'Nous avons commencé avec Sonata, un voilier Formosa construit en 1979. L’aventure a grandi et nous naviguons aujourd’hui avec trois voiliers classiques : Sonata, Dragon Lady et Anna Lezah.', 'Nous naviguons avec soin : petits groupes, sans laisser de traces et dans le respect des écosystèmes du parc.'],
    photo: 'Capitaine à la barre d’un voilier de Tayrona Sailing',
    valuesH: 'Ce qui compte pour nous',
    values: [['Sécurité', 'Capitaines et bateaux certifiés, équipement complet et consignes de sécurité.'], ['Petits groupes', 'Nous limitons les places pour que la sortie reste paisible.'], ['De la vraie voile', 'Des voiliers, pas des vedettes bondées.'], ['Une mer préservée', 'Nous ne laissons aucune trace et protégeons le parc.']],
    dataH: 'Informations sur l’entreprise', legal: 'Raison sociale', rnt: 'Registre national du tourisme', place: 'Siège', phone: 'Téléphone et WhatsApp',
    crewH: 'Notre équipe', crewP: 'Ceux qui organisent votre sortie, vous accueillent à bord et tiennent la barre.',
  },
  reviews: {
    title: 'Ce que disent nos passagers', stars: (n) => `${n} sur 5 étoiles`, count: 'avis sur Google',
    fallback: 'Lisez les avis de ceux qui ont déjà navigué avec nous.', all: 'Voir tous les avis Google', source: 'Avis provenant de Google.',
  },
  ig: { text: 'Couchers de soleil, journées dans la baie et la vie à bord de nos voiliers.', follow: 'Suivez-nous sur Instagram', see: (h) => `Voir @${h} sur Instagram` },
  map: { marina: 'Marina de Santa Marta', sierra: 'Sierra Nevada de Santa Marta' },
  pending: 'Photo à venir',
};

const de = {
  exp: {
    badges: (h) => [h ? 'Kostenlose Stornierung' : null, 'Sofortige Bestätigung'],
    duration: 'Dauer', group: 'Gruppe', times: 'Zeiten', langs: 'Sprachen',
    sharedOrPrivate: 'Geteilt oder privat', privateOn: (b, n) => `Privat auf der ${b}, bis zu ${n}`, privateUpTo: (n) => `Privat, bis zu ${n}`,
    langNames: { es: 'Spanisch', en: 'Englisch', fr: 'Französisch', de: 'Deutsch', pt: 'Portugiesisch', it: 'Italienisch' },
    rating: (r, n, b) => `★ ${r} · ${n} Bewertungen · ${b}`,
    highlight: 'Highlight', special: 'Das macht sie besonders', itinerary: 'Ablauf', includes: 'Inklusive', excludes: 'Nicht inklusive', bring: 'Mitbringen',
    addons: 'Zusätzlich buchbar', meeting: 'Treffpunkt und Check-in', meetTag: 'Treffpunkt', openMaps: 'In Google Maps öffnen ↗',
    directions: 'Route', sameEnd: 'Endet am Treffpunkt.', before: 'Vor der Buchung', req: 'Voraussetzungen', restr: 'Einschränkungen',
    notes: 'Gut zu wissen', faq: 'Häufige Fragen', cancel: 'Stornierung', seasons: 'Preise nach Saison', all: '← Alle Erlebnisse',
    share: 'Teilen', shareText: (n) => `Schau dir diese Tour an: ${n}`, copy: 'Link kopieren', copied: 'Link kopiert', email: 'E-Mail',
  },
  nav: { tours: 'Touren', fleet: 'Flotte', about: 'Über uns', blog: 'Blog', faq: 'FAQ', main: 'Hauptmenü', book: 'Buchen', language: 'Sprache', menu: 'Menü' },
  theme: 'Hellen oder dunklen Modus wählen',
  foot: { tagline: 'Segeltörns in der Bucht von Santa Marta und im Tayrona-Nationalpark.', contact: 'Kontakt', explore: 'Entdecken', policies: 'Buchungsbedingungen', legal: 'Rechtliches', privacy: 'Datenschutz', terms: 'AGB', esOnly: ' (auf Spanisch)',
    minors: 'Gemäß den kolumbianischen Gesetzen 679 von 2001 und 1336 von 2009 lehnen wir die sexuelle Ausbeutung von Minderjährigen, Kinderpornografie, Sextourismus und jede Form sexuellen Missbrauchs Minderjähriger ab. Diese Taten werden in Kolumbien straf- und verwaltungsrechtlich verfolgt.' },
  kind: { shared: 'Geteilt', both: 'Geteilt oder privat', private: 'Privat' },
  unit: { adult: 'pro Erwachsenem', boat: 'pro Boot', quote: 'je nach Ziel und Gruppe' },
  from: 'Ab',
  upTo: (n) => `Bis zu ${n} Personen`,
  upToByBoat: (a, b) => `${a} bis ${b} Personen, je nach Boot`,
  duration: (h, t) => `${h} · Treffpunkt ${t}`,
  row: { adult: 'Geteilt · Erwachsene (14+)', child: 'Geteilt · Kinder (3–13)', infant: 'Babys (unter 3)', priv: (b, n) => `Privat · ${b}, bis zu ${n} Personen` },
  free: 'Kostenlos', na: 'Nicht verfügbar',
  tour: {
    boat: 'Boot', capacity: 'Kapazität', schedule: 'Zeiten', departure: 'Treffpunkt', marina: 'Marina Santa Marta',
    prices: 'Preise', pricesNote: 'Preise in kolumbianischen Pesos. Geteilte Touren pro Person, private Touren für das ganze Boot.',
    rest: 'den Rest des Jahres.', examplePriv: 'Privatpreise sind Beispielpreise und noch zu bestätigen.',
    byBoat: 'Preise pro Boot', sailboat: 'Segelboot', day: 'Tagestour', sunset: 'Sonnenuntergang',
    boatNote: 'Preise in kolumbianischen Pesos für das ganze Boot.', example: 'Beispielpreise, noch zu bestätigen.',
    how: 'Ablauf', includes: 'Inklusive', excludes: 'Nicht inklusive', bring: 'Mitbringen', meeting: 'Treffpunkt',
    important: 'Gut zu wissen', faq: 'Häufige Fragen', before: 'Vor der Tour', boats: 'Die Segelboote',
    boatLine: (m, y, n) => `${m}, ${y}. Bis zu ${n} Personen.`,
    viewing: 'Du siehst', seePhotos: 'Fotos ansehen ↑', photo: 'Foto ansehen',
    cancel: (h) => `Volle Rückerstattung bei Stornierung bis ${h} Stunden vor Beginn der Aktivität.`, seePolicies: 'Bedingungen ansehen',
    quote: 'Angebot per WhatsApp anfragen', quoteShort: 'Angebot', quoteMail: 'Angebot per E-Mail', quoteBody: 'Datum:\nAnzahl Personen:\nZiel oder Plan:\nName und Telefon:\n', inSM: ' in Santa Marta', quoteMsg: 'Hallo, ich möchte ein Angebot für: ', reviews: 'Google-Bewertungen', others: 'Weitere Touren',
    meta: (lead, from, unit) => `${lead} Ab ${from} COP ${unit}. Abfahrt an der Marina Santa Marta.`,
  },
  priv: {
    name: 'Privates Segelboot', alt: 'Privates Segelboot vor Anker in Bahía Concha', lead: 'Das ganze Segelboot für deine Gruppe. Wähle das Boot nach Gruppengröße.',
    duration: 'Tagestour oder Sonnenuntergang', or: 'oder', line: (h, t) => `${h}, Treffpunkt ${t}.`,
    includes: ['Das ganze Boot mit Crew', 'Alles, was in der geteilten Tour enthalten ist'],
  },
  boats: {
    name: 'Private Motorboote und Yachten', photoAlt: 'Motorboot auf türkisem Wasser (Beispielfoto)', label: 'Motorboot oder Yacht', duration: '9:00 bis 17:00 Uhr',
    lead: 'Lieber mit Motor? Wir haben Motorboote und Yachten für Gruppen bis zu 35 Personen zu den Stränden des Tayrona. Angebot per WhatsApp.',
    schedule: [['9:00 Uhr', 'Treffpunkt am Charter-Steg (Muelle Charter).'], ['Ziele', 'Inca Inca, Granate, Bahía Concha, Playa Cristal oder Cinto. Komplettpaket: Cinto, Cristal und Bahía Concha.'], ['17:00 Uhr', 'Rückkehr zur Marina.']],
    includes: ['Crew', 'Musikanlage', 'Kühlbox mit Eis', '24 Flaschen Wasser'],
    excludes: ['Eintritt Marina: 11.000 COP pro Person', 'Versicherung für den Nationalpark: 6.000 COP pro Person'],
  },
  home: {
    title: 'Segeltörns zum Tayrona-Nationalpark ab Santa Marta | Tayrona Sailing',
    desc: 'Tagestouren, Sonnenuntergangstörns und private Segelboote zum Tayrona-Nationalpark ab der Marina Santa Marta. Drei klassische Segelboote, Online-Buchung.',
    heroAlt: 'Das Segelboot Sonata vor Anker in Bahía Concha, Tayrona-Nationalpark',
    h1: 'Segle zum Tayrona-Nationalpark an Bord eines klassischen Segelboots',
    lead: 'Tagestouren, Sonnenuntergangstörns und private Segelboote ab der Marina Santa Marta, auf drei klassischen Segelbooten mit zertifizierten Kapitänen.',
    cta: 'Touren ansehen und buchen', wa: 'Per WhatsApp schreiben',
    facts: ['<b>3</b> Segelboote: Sonata, Dragon Lady und Anna Lezah', 'Bahía Concha in <b>1 Std. 15 Min.</b>', 'Tourismusregister <b>{rnt}</b>'],
    strip: 'Buchen', bookDay: 'Tagestour buchen', bookSunset: 'Sonnenuntergang buchen', bookPriv: 'Privates Boot buchen',
    subDay: (t, p) => `Bahía Concha · ${t} · ab ${p}`, subSunset: (t, p) => `Bucht von Santa Marta · ${t} · ab ${p}`, subPriv: (p) => `Das Segelboot für deine Gruppe · ab ${p}`,
    toursH: 'Segeltörns', toursP: 'Zwei Segeltörns, geteilt oder privat, und Motorboote für große Gruppen.',
    directH: 'Direkt beim Veranstalter buchen', directP: 'Die Boote gehören uns und wir fahren sie selbst. Wenn du hier buchst, sprichst du mit den Leuten, die dich aufs Meer bringen.',
    direct: (h) => ['Dein Preis steht fest, sobald du bezahlst, auch wenn sich die Preise später ändern.', `Volle Rückerstattung bei Stornierung bis ${h} Stunden vor Beginn der Aktivität.`, 'Wir empfangen dich am Eingang und helfen dir mit dem QR-Code für die Marina.', 'Gruppen ab 8 Personen: Sonderangebot.'],
    fleetH: 'Drei klassische Segelboote', fleetP: 'Echte Segelboote, keine Schnellboote: unter Segeln, wenn der Wind es erlaubt, und mit Motor, wenn nötig, an der Küste des Tayrona entlang.',
    safetyH: 'Sicherheit an Bord',
    safety: [['Zertifizierte Kapitäne', 'Eine Crew mit jahrzehntelanger Erfahrung in diesen Gewässern.'], ['Komplette Ausrüstung', 'Rettungsweste für jeden Gast, GPS, UKW-Funk, Navigationslichter und Erste-Hilfe-Set.'], ['Zertifizierte Boote', 'Jährliche Schiffszertifizierung und sorgfältige Wartung.'], ['Registriertes Unternehmen', '{legal}, Tourismusregister {rnt}, NIT {nit}.']],
    faqH: 'Häufige Fragen', faqP: (p) => `Keine Antwort gefunden? Schreib uns unter ${p}.`, all: 'Alle ansehen', blogH: 'Aus dem Blog',
  },
  tours: {
    title: 'Segeltörns in Santa Marta und im Tayrona-Nationalpark | Tayrona Sailing',
    desc: 'Mit dem Segelboot nach Bahía Concha im Tayrona-Nationalpark und Sonnenuntergang in der Bucht von Santa Marta, geteilt oder privat.',
    groups: [['Segeltörns', 'Zwei Touren, jeweils geteilt (Preis pro Person) oder privat (das Boot für deine Gruppe).'], ['Privat und Gruppen', 'Wähle das Segelboot nach Gruppengröße oder fahr mit Motorboot oder Yacht.']],
  },
  fleet: {
    title: 'Unsere Flotte klassischer Segelboote | Tayrona Sailing', desc: 'Sonata, Dragon Lady und Anna Lezah: drei klassische Segelboote für Törns zum Tayrona-Nationalpark ab Santa Marta.',
    h1: 'Unsere Flotte', lead: 'Drei klassische Segelboote, jedes mit eigenem Charakter.', see: (n) => `${n} privat ansehen und buchen`,
    model: 'Modell', year: 'Baujahr', length: 'Länge', capacity: 'Kapazität', rig: 'Takelage', tbc: 'noch offen', persons: (n) => `${n} Personen`, feet: 'Fuß', hullLoa: (h, t) => `${h} Fuß Rumpf (${t} mit Bugspriet)`,
    safetyH: 'Sicherheit auf allen Booten', safety: ['Rettungsweste für jeden Gast', 'GPS, UKW-Funk und Navigationslichter', 'Erste-Hilfe-Set', 'Jährliche Schiffszertifizierung', 'Sicherheitseinweisung vor dem Ablegen'],
    sailboat: (n) => `Segelboot ${n}`,
  },
  boat: {
    title: (n) => `Privates Segelboot ${n} in Santa Marta | Tayrona Sailing`,
    desc: (n, p) => `Miete das Segelboot ${n} für deine Gruppe mit bis zu ${p} Personen: Tagestour nach Bahía Concha oder Sonnenuntergang in der Bucht von Santa Marta.`,
    prices: 'Preise privat', note: (p) => `Preis in kolumbianischen Pesos für das ganze Boot, bis zu ${p} Personen.`,
    sheet: 'Bootsdaten', more: 'Was inklusive ist und wie jede Tour abläuft: auf der Seite der jeweiligen Tour (Links in der Tabelle).',
  },
  faq: {
    title: 'Häufige Fragen und Bedingungen | Tayrona Sailing', desc: 'Alles, was du vor deinem Segeltörn zum Tayrona wissen musst: Buchung, Zahlung, Stornierung, was mitbringen und Sicherheit.',
    h1: 'Häufige Fragen', lead: 'Lies vor der Buchung bitte auch unsere Bedingungen.',
    policies: 'Buchungs- und Stornobedingungen', arrival: 'Zeiten, Ankunft und Einschiffung', booking: 'Buchung und Zahlung', cancel: 'Stornierungen', weather: 'Wetter und Parkschließungen', onboard: 'An Bord', extras: 'Weitere Leistungen an Bord', from: 'ab ',
  },
  about: {
    title: 'Über uns | Tayrona Sailing, Santa Marta', desc: 'Tayrona Sailing ist ein Seglerunternehmen aus Santa Marta mit drei klassischen Segelbooten für Törns zum Tayrona-Nationalpark.',
    h1: 'Segler aus Santa Marta', lead: 'Wir bringen Reisende an Bord klassischer Segelboote zum Tayrona.',
    storyH: 'Unsere Geschichte',
    story: ['Tayrona Sailing entstand 2018, als sich Nicolás und Kevin, zwei begeisterte Segler, mit einer einfachen Idee zusammentaten: Menschen mit dem Segelboot zum Tayrona-Nationalpark zu bringen.', 'Seine Buchten auf einem klassischen Segelboot zu erreichen, unter Segeln, wenn der Wind mitspielt, und mit Motor, wenn es nötig ist, ist ein einzigartiges Erlebnis, das man sich bei einem Besuch in Santa Marta nicht entgehen lassen sollte.', 'Angefangen haben wir mit Sonata, einem 1979 gebauten Formosa-Segelboot. Das Unternehmen ist gewachsen, und heute segeln wir mit drei klassischen Segelbooten: Sonata, Dragon Lady und Anna Lezah.', 'Wir segeln mit Sorgfalt: kleine Gruppen, keine Spuren und Respekt vor den Ökosystemen des Parks.'],
    photo: 'Kapitän am Steuer eines Segelboots von Tayrona Sailing',
    valuesH: 'Was uns wichtig ist',
    values: [['Sicherheit', 'Zertifizierte Kapitäne und Boote, komplette Ausrüstung und Sicherheitseinweisung.'], ['Kleine Gruppen', 'Wir begrenzen die Plätze, damit die Tour entspannt bleibt.'], ['Echtes Segeln', 'Segelboote, keine vollen Schnellboote.'], ['Schutz des Meeres', 'Wir hinterlassen keine Spuren und schützen den Park.']],
    dataH: 'Unternehmensdaten', legal: 'Firmenname', rnt: 'Nationales Tourismusregister', place: 'Sitz', phone: 'Telefon und WhatsApp',
    crewH: 'Unser Team', crewP: 'Die Menschen, die deinen Törn planen, dich an Bord begrüßen und am Steuer stehen.',
  },
  reviews: {
    title: 'Das sagen unsere Gäste', stars: (n) => `${n} von 5 Sternen`, count: 'Bewertungen bei Google',
    fallback: 'Lies, was Gäste über ihren Törn mit uns sagen.', all: 'Alle bei Google ansehen', source: 'Bewertungen von Google.',
  },
  ig: { text: 'Sonnenuntergänge, Tage in der Bucht und das Leben an Bord unserer Segelboote.', follow: 'Folge uns auf Instagram', see: (h) => `@${h} auf Instagram ansehen` },
  map: { marina: 'Marina Santa Marta', sierra: 'Sierra Nevada de Santa Marta' },
  pending: 'Foto folgt',
};

const UI = { es, en, fr, de };
export const t = (lang) => UI[lang] || UI.es;
