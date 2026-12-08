// Reseñas de Google de Tayrona Sailing, traídas al publicar la web con la API de Google Places (New).
// Variables en Cloudflare Pages:
//   GOOGLE_PLACES_API_KEY  (secreta, obligatoria para mostrar reseñas)
//   GOOGLE_PLACE_ID        (opcional; si falta, usa PLACE_ID de abajo)
// Sin la llave, o si Google falla, la web se publica igual y solo muestra el enlace a Google.

export const GOOGLE_PROFILE_URL = 'https://share.google/8KtPT7NUzrgzPkNo1';
// Tayrona Sailing, Marina Internacional, Santa Marta (encontrado en el build del 30 nov 2026)
const PLACE_ID = 'ChIJz0p5xZ_19I4Ry9s0RMa-IfI';
const SEARCH_TEXT = 'Tayrona Sailing, Santa Marta, Colombia';
const API = 'https://places.googleapis.com/v1';

async function findPlaceId(key) {
  const r = await fetch(`${API}/places:searchText`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress' },
    body: JSON.stringify({ textQuery: SEARCH_TEXT, languageCode: 'es' }),
  });
  if (!r.ok) throw new Error(`searchText ${r.status}`);
  const place = (await r.json()).places?.[0];
  if (!place) throw new Error('no encontré el negocio');
  console.log(`[reseñas] Place ID encontrado: ${place.id} (${place.displayName?.text}, ${place.formattedAddress}). Guárdalo en GOOGLE_PLACE_ID.`);
  return place.id;
}

async function load() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) { console.log('[reseñas] Sin GOOGLE_PLACES_API_KEY: se muestra solo el enlace a Google.'); return null; }
  try {
    const id = process.env.GOOGLE_PLACE_ID || PLACE_ID || (await findPlaceId(key));
    const r = await fetch(`${API}/places/${id}?languageCode=es`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews,googleMapsUri' },
    });
    if (!r.ok) {
      // Mensaje de Google (sin la llave) para saber qué falta: API no habilitada, restricción, facturación…
      let why = ''; try { const j = await r.json(); why = [j.error?.status, j.error?.message].filter(Boolean).join(': '); } catch {}
      throw new Error(`place ${r.status}${why ? ' — ' + why.slice(0, 300) : ''}`);
    }
    const p = await r.json();
    console.log(`[reseñas] OK: ${p.rating} estrellas, ${p.userRatingCount} reseñas, ${(p.reviews || []).length} textos.`);
    return {
      rating: p.rating ?? null,
      count: p.userRatingCount ?? 0,
      url: p.googleMapsUri || GOOGLE_PROFILE_URL,
      reviews: (p.reviews || [])
        .filter((v) => (v.text?.text || v.originalText?.text || '').trim())
        .map((v) => ({
          author: v.authorAttribution?.displayName || 'Cliente de Google',
          authorUrl: v.authorAttribution?.uri || null,
          rating: v.rating ?? 5,
          when: v.relativePublishTimeDescription || '', published: v.publishTime || null,
          text: (v.text?.text || v.originalText?.text).trim(),
          url: v.googleMapsUri || null,
        })),
    };
  } catch (e) {
    console.warn(`[reseñas] No pude traer las reseñas de Google (${e.message}). Se publica sin ellas.`);
    return null;
  }
}

export const google = await load();
