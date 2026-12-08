// Fotos del catálogo copiadas dentro de la web al publicar.
// Al leer el catálogo de Travesía, cada foto se descarga a una carpeta temporal y su dirección se cambia a
// /fotos/cat/<nombre>. La integración de astro.config.mjs copia esa carpeta a dist/fotos/cat/ al terminar.
// Si una foto no se puede descargar, se deja su dirección original (la web se publica igual).
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export const FOTOS_DIR = join(tmpdir(), 'ts-fotos-cat');
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif', 'image/gif': 'gif' };

// Recorre el catálogo y junta los objetos de foto ({ url, ... }) que vienen de Travesía.
function collect(node, from, out) {
  if (Array.isArray(node)) { node.forEach((x) => collect(x, from, out)); return; }
  if (!node || typeof node !== 'object') return;
  if (typeof node.url === 'string' && node.url.startsWith(from)) out.push(node);
  for (const k of Object.keys(node)) if (k !== 'url') collect(node[k], from, out);
}

async function download(url) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    const type = (r.headers.get('content-type') || '').split(';')[0].trim();
    if (!r.ok || !EXT[type]) return null;
    const name = createHash('sha1').update(url).digest('hex').slice(0, 16) + '.' + EXT[type];
    const file = join(FOTOS_DIR, name);
    if (!existsSync(file)) writeFileSync(file, Buffer.from(await r.arrayBuffer()));
    return '/fotos/cat/' + name;
  } catch { return null; } finally { clearTimeout(t); }
}

export async function localizePhotos(catalog, from) {
  const list = []; collect(catalog, from, list);
  if (!list.length) return { ok: 0, total: 0 };
  mkdirSync(FOTOS_DIR, { recursive: true });
  const urls = [...new Set(list.map((p) => p.url))], map = {};
  let i = 0;
  const worker = async () => { while (i < urls.length) { const u = urls[i++]; map[u] = await download(u); } };
  await Promise.all(Array.from({ length: 6 }, worker));
  let ok = 0;
  for (const p of list) if (map[p.url]) { p.url = map[p.url]; ok++; }
  const okUrls = Object.values(map).filter(Boolean).length;
  console.log(`[fotos] ${okUrls} de ${urls.length} fotos copiadas a la web (${ok} usos).`);
  return { ok: okUrls, total: urls.length };
}
