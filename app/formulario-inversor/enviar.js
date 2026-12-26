import { NS, SITUACION, PLAZO, CARGAS, PAGO, CLIENTE } from './datos';
import { num, normalizarWhatsapp } from '../formulario-transportista/validar';
import { waLink } from '../formulario-transportista/enviar';
import { ENDPOINT_RESPUESTAS } from '../config';

export { waLink };

const et = (lista, v) => (lista.find(([k]) => k === v) || [])[1] || '—';
const monto = (v) => (v === NS ? 'No sé' : v === '' || v == null ? '' : num(v));

// Una fila plana, en el mismo orden que la pestaña «Respuestas inversor» del Excel
export function carga(d) {
  const c = d.contacto, p = d.partida, k = d.compra;
  return {
    formulario: 'inversor',
    fecha: new Date().toISOString(),
    nombre: c.nombre.trim(),
    whatsapp: normalizarWhatsapp(c.whatsapp),
    zona: c.zona === 'Otra provincia' ? `Otra provincia: ${c.zonaOtra.trim()}` : c.zona,
    consentimiento: c.acepto ? 'Sí' : 'No',
    situacion: et(SITUACION, p.situacion),
    plazo_compra: et(PLAZO, p.plazo),
    carga: et(CARGAS, p.carga),
    dinero_hoy: monto(k.dinero),
    precio_unidad: monto(k.precio),
    forma_pago: et(PAGO, k.pago),
    compromiso_cliente: et(CLIENTE, d.cliente.compromiso),
    le_preocupa: d.palabras.g1.trim(),
  };
}

export async function enviar(d) {
  if (d.web) return { ok: true, modo: 'remoto' }; // robot: se finge éxito y no se guarda nada
  if (!ENDPOINT_RESPUESTAS) return { ok: true, modo: 'remoto' }; // pendiente de conectar (ver config.js)
  try {
    const r = await fetch(ENDPOINT_RESPUESTAS, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // evita la consulta previa (CORS) en la mayoría de los sistemas
      body: JSON.stringify({ formulario: 'inversor', ...carga(d) }),
    });
    return r.ok ? { ok: true, modo: 'remoto' } : { ok: false };
  } catch {
    return { ok: false };
  }
}

const quien = (d) => d.contacto.nombre.trim() || 'una persona interesada';
export const mensajeAviso = (d) => `Hola Miguel, soy ${quien(d)}. Ya llené mi formulario del Diagnóstico Ruta Fija (inversor).`;

const s = (v) => (v === 'No sé' ? 'No sé' : v === '' ? '—' : `S/ ${v}`);
// Texto plano con todas las respuestas (para copiar o pegar en WhatsApp)
export function textoResumen(d) {
  const f = carga(d);
  return [
    'FORMULARIO INVERSOR · DIAGNÓSTICO RUTA FIJA', '',
    `Nombre: ${f.nombre}`, `WhatsApp: ${f.whatsapp}`, `Zona: ${f.zona}`, '',
    `Situación: ${f.situacion} · Plazo: ${f.plazo_compra} · Carga: ${f.carga}`,
    `Dinero hoy: ${s(f.dinero_hoy)} · Precio del camión: ${s(f.precio_unidad)} · Pago: ${f.forma_pago}`,
    `Cliente antes de comprar: ${f.compromiso_cliente}`, '',
    `Le preocupa: ${f.le_preocupa}`,
  ].join('\n');
}
