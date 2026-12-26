import { WHATSAPP, ENDPOINT_RESPUESTAS } from '../config';
import { NS, CAMIONES, CLIENTE, SITUACION } from './datos';
import { num, normalizarWhatsapp } from './validar';

// Sin servidor: las respuestas se quedan en el celular del cliente y él se las manda a Miguel
// por WhatsApp desde la pantalla final. Miguel las pasa a la hoja de cálculo de respuestas.

const et = (lista, v) => (lista.find(([k]) => k === v) || [])[1] || '—';
const monto = (v) => (v === NS ? 'No sé' : v === '' || v == null ? '—' : String(num(v)));

// Una fila plana, en el mismo orden que la pestaña «Respuestas» del Excel
export function carga(d) {
  const c = d.contacto;
  return {
    fecha: new Date().toISOString(),
    nombre: c.nombre.trim(),
    whatsapp: normalizarWhatsapp(c.whatsapp),
    zona: c.zona === 'Otra provincia' ? `Otra provincia: ${c.zonaOtra.trim()}` : c.zona,
    consentimiento: c.acepto ? 'Sí' : 'No',
    camiones: et(CAMIONES, d.operacion.camiones),
    capacidad_tm: num(d.operacion.capacidad),
    anio_camion: num(d.operacion.anio),
    carga: d.operacion.carga.trim(),
    servicios_mes: num(d.operacion.servicios),
    ruta: d.servicio.ruta.trim(),
    tarifa_sin_igv: num(d.servicio.tarifa),
    cree_que_le_queda_pct: d.servicio.libre === NS ? 'No sé' : num(d.servicio.libre),
    situacion_camion: et(SITUACION, d.clave.situacion),
    cliente_fijo: et(CLIENTE, d.clave.cliente),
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
      body: JSON.stringify({ formulario: 'transportista', ...carga(d) }),
    });
    return r.ok ? { ok: true, modo: 'remoto' } : { ok: false };
  } catch {
    return { ok: false };
  }
}

export const waLink = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
const quien = (d) => d.contacto.nombre.trim() || 'un transportista';
export const mensajeAviso = (d) => `Hola Miguel, soy ${quien(d)}. Ya llené mi formulario del Diagnóstico Ruta Fija.`;

// Texto plano con todas las respuestas (para copiar o pegar en WhatsApp)
export function textoResumen(d) {
  const f = carga(d);
  const L = [
    'FORMULARIO · DIAGNÓSTICO RUTA FIJA', '',
    `Nombre: ${f.nombre}`, `WhatsApp: ${f.whatsapp}`, `Zona: ${f.zona}`, '',
    `Camiones: ${f.camiones} · Carga: ${f.carga}`,
    `Camión principal: ${f.capacidad_tm} toneladas · Año ${f.anio_camion}`,
    `Servicios el último mes: ${f.servicios_mes}`, '',
    `Servicio más frecuente: ${f.ruta}`,
    `Cobra: S/ ${f.tarifa_sin_igv} (sin IGV)`,
    `Cree que le queda: ${f.cree_que_le_queda_pct === 'No sé' ? 'No sé' : `${f.cree_que_le_queda_pct}% (unos S/ ${Math.round(f.tarifa_sin_igv * f.cree_que_le_queda_pct / 100)})`}`,
    `Camión: ${f.situacion_camion}`,
    `Cliente fijo: ${f.cliente_fijo}`, '',
    `Le preocupa: ${f.le_preocupa}`,
  ];
  return L.join('\n');
}
export { monto };
