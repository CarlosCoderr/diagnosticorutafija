import { NS, PREGUNTAS } from './datos';
import { num, validarPaso as validarBase } from '../formulario-transportista/validar';

const soles = (n) => `S/ ${Number(n).toLocaleString('es-PE')}`;
const enRango = (v, max) => { const n = num(v); return n >= 0 && n <= max; };

// Devuelve { 'seccion.campo': 'mensaje' } para el paso indicado. Vacío = todo bien.
export function validarPaso(id, d) {
  if (id === 'contacto' || id === 'palabras') return validarBase(id, d); // mismas reglas que el del transportista
  const e = {};
  if (id === 'partida') {
    const p = d.partida;
    if (!p.situacion) e['partida.situacion'] = 'Elige cuál es tu situación.';
    if (!p.conoce) e['partida.conoce'] = 'Elige cuánto conoces del transporte de carga.';
    if (!p.plazo) e['partida.plazo'] = 'Elige en qué plazo piensas comprar.';
    if (!enRango(p.dinero, 10000000) || p.dinero === '') e['partida.dinero'] = 'Escribe solo números: cuánto dinero tienes hoy para esto. Si no tienes, pon 0.';
    if (!enRango(p.inicial, 10000000) || p.inicial === '') e['partida.inicial'] = 'Escribe solo números: cuánto puedes poner de inicial. Si no tienes, pon 0.';
    else if (enRango(p.dinero, 10000000) && p.dinero !== '' && num(p.inicial) > num(p.dinero)) e['partida.inicial'] = `La inicial no puede ser más que el dinero con el que cuentas hoy (${soles(num(p.dinero))}).`;
    if (p.retiro !== '' && !enRango(p.retiro, 1000000)) e['partida.retiro'] = 'Escribe solo números, o déjalo vacío.';
  }
  if (id === 'unidad') {
    const u = d.unidad;
    if (!u.carga) e['unidad.carga'] = 'Elige qué carga quieres mover.';
    if (!u.tipo) e['unidad.tipo'] = 'Elige qué tipo de unidad evalúas, o «No sé».';
    if (u.precio === '') e['unidad.precio'] = 'Escribe un precio aproximado o marca «No sé».';
    else if (u.precio !== NS && !(num(u.precio) > 0 && num(u.precio) <= 10000000)) e['unidad.precio'] = 'Escribe solo números. Ejemplo: 250000.';
    if (!u.pago) e['unidad.pago'] = 'Elige cómo la pagarías.';
    if (u.pago && u.pago !== 'contado') {
      if (u.cuota === '') e['unidad.cuota'] = 'Escribe la cuota mensual aproximada o marca «No sé».';
      else if (u.cuota !== NS && !(num(u.cuota) > 0 && num(u.cuota) <= 1000000)) e['unidad.cuota'] = 'Escribe solo números. Ejemplo: 4500.';
    }
  }
  if (id === 'cliente') {
    const c = d.cliente;
    if (!c.compromiso) e['cliente.compromiso'] = 'Elige una opción.';
    if (c.servicios === '') e['cliente.servicios'] = 'Escribe un número o marca «No sé».';
    else if (c.servicios !== NS && !/^\d{1,2}$/.test(c.servicios)) e['cliente.servicios'] = 'Escribe solo números (de 0 a 99).';
    if (c.tarifa === '') e['cliente.tarifa'] = 'Escribe un monto aproximado o marca «No sé».';
    else if (c.tarifa !== NS && !(num(c.tarifa) > 0 && num(c.tarifa) <= 100000)) e['cliente.tarifa'] = 'Escribe solo números, sin IGV. Ejemplo: 900.';
  }
  if (id === 'empresa') {
    PREGUNTAS.forEach((p) => { if (!d.semaforo[p.id]) e[`semaforo.${p.id}`] = 'Elige una respuesta.'; });
  }
  return e;
}
