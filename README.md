# tayronasailing-web

Sitio web de **Tayrona Sailing** (Sonata Más S.A.S., Santa Marta): paseos en velero al Parque Tayrona y por la bahía de Santa Marta. Reemplaza la página actual de Wix (tayronasailing.com).

Hecho con [Astro](https://astro.build) 7 como sitio estático: HTML, CSS y un poco de JavaScript, sin base de datos. Letra Red Hat Display / Red Hat Text, colores del logo, modo claro y oscuro.

## Correrlo localmente

Necesita Node 22 o más reciente.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera el sitio en dist/
npm run preview   # sirve dist/ para revisarlo
```

## Publicación

Todavía no está publicado. Plan: **Cloudflare Pages** conectado a este repositorio.

- Build command: `npm run build`
- Output directory: `dist`
- Variables: `NODE_VERSION=22`; opcionales `TRAVESIA_CATALOG_URL` (ver abajo), `GOOGLE_PLACES_API_KEY` (secreta) y `GOOGLE_PLACE_ID` para las reseñas
- Después: apuntar el dominio tayronasailing.com a Cloudflare, con redirecciones 301 desde las direcciones viejas de Wix, y enviar el mapa del sitio en Google Search Console.

## De dónde salen precios, horarios y contenidos

Toda la información de las experiencias sale del **catálogo de Travesía** (el motor de reservas y OTA, repositorio `Nicksbogota/travesia`). El formato está descrito en el documento del proyecto **"contrato-api-catalogo-web"**.

- `src/data/catalog.js` carga el catálogo:
  - si existe la variable `TRAVESIA_CATALOG_URL`, lo descarga al publicar (por ejemplo `https://travesia-8fv.pages.dev/api/public/operators/tayrona-sailing/catalog`);
  - si no, usa `src/data/catalog.json`, una **copia** del catálogo de Travesía (30 nov 2026). Sirve para trabajar sin internet y para la vista previa; se refresca copiando el JSON del catálogo.
- `src/data/site.js` adapta el catálogo a lo que usan las páginas. **No escribir precios ni textos de tours en el código**: se cambian en Travesía.
- Del catálogo salen: nombres, resumen, descripción, highlights, itinerario, incluye/no incluye, qué llevar, avisos, preguntas frecuentes, fotos, horarios, opciones, precios, barcos y políticas.
- Lo único que no sale del catálogo: la página de **lanchas y yates** (no existe en Travesía) y las páginas propias de la web (inicio, nosotros, blog).

- Precios por temporada: un precio en 0 en una temporada significa "por llenar" y se muestra el de la temporada base (igual que en Travesía). Cada tour muestra la tabla de temporadas con sus fechas.
- Las fotos se cargan desde Travesía (`https://travesia-8fv.pages.dev/fotos/...`). Si el slug de un barco no es válido (por ejemplo "SONATA MAS"), la web usa el nombre del barco.

## Reseñas de Google e Instagram

- `src/components/Reviews.astro` (en el inicio y en cada tour) muestra la calificación, el número de reseñas y hasta 5 reseñas de Google. Los datos los trae `src/data/reviews.js` al publicar, con la API de Google Places (New). Sin `GOOGLE_PLACES_API_KEY` se publica igual y solo muestra el botón "Ver todas en Google". El ID del negocio en Google (`ChIJz0p5xZ_19I4Ry9s0RMa-IfI`) está fijo en `reviews.js`; `GOOGLE_PLACE_ID` lo reemplaza si hace falta.
- `src/components/InstagramBanner.astro` (en todas las páginas, antes del pie): franja de @tayronasailing con 6 fotos propias. No usa la API de Instagram; para cambiar fotos se edita la lista del componente.

## Info según la opción escogida

- En las páginas de tour, la parte izquierda cambia según la opción escogida en el widget: fotos, "Embarcación", "Capacidad", resumen y descripción (de `options[].photos/capacity/summary/description` del catálogo; si vienen null, se usan las del producto). Horario, itinerario, incluye, preguntas y precios no cambian.
- El widget avisa con `postMessage({type:'travesia:option', product, option, resource})`; la página solo acepta mensajes del origen de Travesía (o del propio sitio, en la vista previa) y de su propio iframe.
- Enlace directo: `?opcion=dragon` abre la página y el widget en esa opción.
- En celular aparece el letrero "Viendo: Dragon Lady · ver fotos ↑" encima de la caja.

## Páginas

| Ruta | Qué es | Caja de reserva |
|---|---|---|
| `/` | Inicio: portada, botones "Reservar pasadía / atardecer / privado", tours, galería, flota, preguntas, blog | — (botones a las páginas de tour) |
| `/tours/` | Lista de tours | — |
| `/tours/pasadia-velero-bahia-concha/` | Velero a Bahía Concha en el Parque Tayrona | Abierta en `product=pasadia&option=shared`, sin pestañas |
| `/tours/atardecer-velero-santa-marta/` | Atardecer en velero por la bahía de Santa Marta | Abierta en `product=sunset&option=shared`, sin pestañas |
| `/tours/velero-privado-santa-marta/` | Velero privado (tabla de precios por barco) | Abierta en `product=pasadia&option=sonata`, con pestañas |
| `/tours/lanchas-yates-privados/` | Lanchas y yates (contenido local) | No: cotización por WhatsApp |
| `/flota/` y `/flota/{sonata,dragon-lady,anna-lezah}/` | Flota y página de cada barco | Abierta en el privado de ese barco, con pestañas |
| `/nosotros/`, `/preguntas/`, `/blog/…` | Empresa, preguntas y políticas, blog | — |
| `/en/…`, `/fr/…`, `/de/…` | Las mismas páginas (menos el blog) en inglés, francés y alemán | Con `lang=en` (el widget aún no tiene francés ni alemán) |
| `/reserva/` | La caja de reserva de prueba (la usan las páginas en un iframe) | — |

## Ficha de experiencia (igual al modo viajero de Travesía)

- `src/views/Tour.astro` sigue el orden de la vista de viajero de Travesía (`public/admin/index.html` → `expPage`/`cbBlocks`): foto con etiquetas, miniaturas, categoría, título, resumen, calificación de Google, cajitas (Duración, Grupo, Horarios, Idiomas), descripción, Destacado, Lo que la hace especial, Itinerario, Incluye/No incluye, Qué llevar, Adicionales, Punto de encuentro y check-in (mapa), Antes de reservar, Preguntas, Cancelación. Al final, lo propio de la web: precios por temporada, reseñas y otros tours. Sin tarjeta de anfitrión.
- Mismas letras que Travesía (Bricolage Grotesque y Figtree) en toda la web, con los colores de Tayrona.
- Duración, grupo y horarios cambian con la opción escogida en la caja. Si la opción no trae `times`/`start_time`/`duration_min`, se usan los del producto.
- Campos opcionales que la web ya usa si Travesía los manda: `options[].times`, `options[].start_time`, `options[].duration_min`, `languages`, `place`/`destination`/`category`, `addons`, `end_location`.

## Compartir y origen de las reservas

- Botón **Compartir** junto al título de cada experiencia: en iPad/celular abre el menú de compartir del teléfono; si no existe, una cajita con WhatsApp, Facebook, correo y copiar enlace.
- El enlace lleva la opción que se está viendo (`?opcion=dragon`, se omite si es la de por defecto) y la marca de origen `?ref=compartir-whatsapp|facebook|correo|copia` (o `compartir` desde el menú del teléfono).
- `?codigo=VERANO15` en el enlace se pasa a la caja como `&codigo=` (Travesía lo deja escrito y lo valida). Las promociones se manejan solo en Travesía; la web no las anuncia.
- `ReservaBox` pasa `ref` (o `utm_source`) al widget de Travesía como `&ref=` para que la reserva guarde de dónde llegó. Si el enlace trae `?opcion=`, la caja abre ya en esa opción (una sola carga).
- Vista previa al compartir: cada ficha manda su foto principal como `og:image`.

## Mapa del punto de encuentro

- Con la variable `GOOGLE_MAPS_EMBED_KEY` en Cloudflare se muestra el mapa real de Google (Maps Embed API, gratis). Sin ella, un dibujo con el pin que abre Google Maps.
- La llave queda visible en la página: debe ser una llave aparte, restringida a los dominios de la web y solo a Maps Embed API. No usar la de Travesía (`GOOGLE_MAPS_KEY`, tiene APIs de pago).

## Idiomas

- Español (sin prefijo), inglés (`/en/`), francés (`/fr/`) y alemán (`/de/`). El blog solo está en español.
- **Textos fijos** (menú, títulos, botones, etiquetas, "Nosotros", seguridad, lanchas): `src/i18n/ui.js`, un bloque por idioma. Para agregar un idioma: sumarlo a `LANGS` y copiar un bloque.
- **Textos de los tours**: del catálogo de Travesía. Si un texto no viene en ese idioma, se usa el inglés y luego el español.
- Cada página va en `src/views/` y recibe `lang`; las rutas de `src/pages/` (español) y `src/pages/[lang]/` (los demás) solo la llaman.
- Cada página le avisa a Google sus versiones (`hreflang`); el selector de idioma del menú lleva a la misma página en el otro idioma.
- El widget de Travesía solo tiene `es` y `en` (`WIDGET_LANGS` en `ui.js`): en francés y alemán abre en inglés. Cuando Travesía sume idiomas, agregarlos ahí.
- Precios: en español `$256.000`; en los demás `COP 256,000` para que no se confunda con dólares.

## La caja de reserva

- `src/components/ReservaBox.astro` es **el único lugar** donde se inserta la reserva. Pone un iframe con `?product=…&option=…&tabs=0|1&lang=es|en`, ajusta el alto cuando la caja lo avisa y le pasa el modo oscuro.
- Apunta al **widget de Travesía** (`/widget/?operator=…&product=…&option=…&tabs=…&lang=…`, dirección tomada de `booking_url` del catálogo), con cupos reales y pago. Escucha el aviso de alto `travesia:height`.
- La **caja de prueba** (`src/reserva/caja.html`, por WhatsApp) solo se usa en la vista previa de claude.ai, que no deja cargar otras páginas: se activa con `PREVIEW_LOCAL_WIDGET=1`. En la web publicada `/reserva/` solo redirige a `/tours/`.

## Estructura

```
public/            logo, favicon y fotos (fotos/*.jpg, ya recortadas y comprimidas)
src/
  components/      Photo, TourCard, Scene (mapa ilustrado del recorrido), ReservaBox
  data/            catalog.json (prueba), catalog.js (carga), booking.js (caja), site.js (adaptador)
  layouts/         Layout (cabecera, pie, modo oscuro, SEO), Post (blog)
  pages/           rutas del sitio (ver tabla)
  reserva/         caja.html, plantilla de la caja de prueba
  styles/          global.css
```

## Reglas

- En la web pública solo va el número corporativo **314 251 4625**.
- No crear un segundo sistema de reservas ni cobrar por fuera de Travesía.
- Nombres de productos y opciones iguales a los de Travesía, GetYourGuide y Viator.
