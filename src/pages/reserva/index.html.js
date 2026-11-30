// Genera /reserva/index.html: la caja de prueba con los precios y horarios del catálogo.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CONFIG, usesTravesiaWidget } from '../../data/booking.js';
import { catalog } from '../../data/catalog.js';

export function GET() {
  // Con el widget de Travesía activo, esta caja de prueba no se usa: la página solo manda a los tours.
  if (usesTravesiaWidget) return new Response('<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/tours/"><title>Reservar</title><a href="/tours/">Ver tours y reservar</a>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  const tpl = readFileSync(join(process.cwd(), 'src/reserva/caja.html'), 'utf8');
  const m = tpl.match(/const CONFIG = (\{[\s\S]*?\n\});/);
  const base = new Function('return ' + m[1])();
  const cfg = { ...base, whatsapp: catalog.operator.whatsapp, products: CONFIG.products, boats: CONFIG.boats };
  const html = tpl.replace(m[0], 'const CONFIG = ' + JSON.stringify(cfg, null, 2) + ';');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
