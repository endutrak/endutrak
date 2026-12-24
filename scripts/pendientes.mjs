// Lista los eventos de Notion con «Fecha por confirmar», para revisar si el organizador ya la ha publicado.
// Uso: node --env-file=.env scripts/pendientes.mjs
import { DB, TBC, queryAll, val } from './notion.mjs';

const today = new Date().toISOString().slice(0, 10);
const rows = await queryAll(DB.events, { property: 'Estado', select: { equals: TBC } });
rows
  .map((r) => r.properties)
  .sort((a, b) => (val(a.Fechas)?.start || '').localeCompare(val(b.Fechas)?.start || ''))
  .forEach((p) => {
    const start = val(p.Fechas)?.start || 'sin fecha';
    console.log(`${start}${start < today ? ' (¡pasada!)' : ''} · ${[val(p.Organizador), val(p.Evento)].filter(Boolean).join(' - ')}`);
    console.log(`  ${val(p.Web) || 'sin web'}${val(p.Detalles) ? ` · ${val(p.Detalles)}` : ''}`);
  });
console.log(`${rows.length} pendientes de confirmar`);
