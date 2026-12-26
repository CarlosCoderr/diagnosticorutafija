import { NS } from './datos';
import { num, validarPaso as validarBase } from '../formulario-transportista/validar';

const enRango = (v, max) => { const n = num(v); return n >= 0 && n <= max; };

// Devuelve { 'seccion.campo': 'mensaje' } para el paso indicado. Vacío = todo bien.
export function validarPaso(id, d) {
  if (id === 'contacto' || id === 'palabras') return validarBase(id, d); // mismas reglas que el del transportista
  const e = {};
  if (id === 'partida') {
    const p = d.partida;
    if (!p.situacion) e['partida.situacion'] = 'Elige cuál es tu situación.';
    if (!p.plazo) e['partida.plazo'] = 'Elige en qué plazo piensas comprar.';
    if (!p.carga) e['partida.carga'] = 'Elige qué carga quieres mover.';
  }
  if (id === 'compra') {
    const c = d.compra;
    if (c.dinero === '' || !enRango(c.dinero, 10000000)) e['compra.dinero'] = 'Escribe solo números: cuánto dinero tienes hoy para esto. Si no tienes, pon 0.';
    if (c.precio === '') e['compra.precio'] = 'Escribe un precio aproximado o marca «No sé».';
    else if (c.precio !== NS && !(num(c.precio) > 0 && num(c.precio) <= 10000000)) e['compra.precio'] = 'Escribe solo números. Ejemplo: 250000.';
    if (!c.pago) e['compra.pago'] = 'Elige cómo lo pagarías.';
  }
  if (id === 'final') {
    if (!d.cliente.compromiso) e['cliente.compromiso'] = 'Elige una opción.';
    Object.assign(e, validarBase('palabras', d));
  }
  return e;
}
