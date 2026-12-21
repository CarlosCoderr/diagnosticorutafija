import { WHATSAPP } from '../config';
import { NS, CAMIONES, CARGAS, QUIEN, CLIENTE, SITUACION, RESPUESTAS, PREGUNTAS } from './datos';
import { num, normalizarWhatsapp } from './validar';

// Las respuestas viajan a una hoja de Google (Apps Script). Pasos en FORMULARIO-GOOGLE-SHEETS.md.
// Mientras NEXT_PUBLIC_FORM_ENDPOINT esté vacío, las respuestas se quedan en el celular del cliente
// y él se las manda a Miguel por WhatsApp desde la pantalla final.
export const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

const et = (lista, v) => (lista.find(([k]) => k === v) || [])[1] || '—';
const monto = (v) => (v === NS ? 'No sé' : v === '' || v == null ? '—' : String(num(v)));

// Una fila plana: es lo que recibe la hoja de Google
export function carga(d) {
  const c = d.contacto;
  return {
    fecha: new Date().toISOString(),
    nombre: c.nombre.trim(),
    whatsapp: normalizarWhatsapp(c.whatsapp),
    zona: c.zona === 'Otra provincia' ? `Otra provincia: ${c.zonaOtra.trim()}` : c.zona,
    consentimiento: c.acepto ? 'Sí' : 'No',
    camiones: et(CAMIONES, d.operacion.camiones),
    carga: et(CARGAS, d.operacion.carga),
    quien_maneja: et(QUIEN, d.operacion.quien),
    servicios_mes: num(d.operacion.servicios),
    ruta: d.servicio.ruta.trim(),
    km: num(d.servicio.km),
    tarifa_sin_igv: num(d.servicio.tarifa),
    cree_que_le_queda: d.servicio.libre === NS ? 'No sé' : num(d.servicio.libre),
    situacion_camion: et(SITUACION, d.clave.situacion),
    cuota_mensual: d.clave.situacion === 'pagado' ? 0 : d.clave.cuota === NS ? 'No sé' : num(d.clave.cuota),
    valor_camion: d.clave.situacion === 'pagado' ? (d.clave.valor === NS ? 'No sé' : num(d.clave.valor)) : '',
    cliente_fijo: et(CLIENTE, d.clave.cliente),
    M01: et(RESPUESTAS, d.semaforo.M01),
    M05: et(RESPUESTAS, d.semaforo.M05),
    M07: et(RESPUESTAS, d.semaforo.M07),
    M11: et(RESPUESTAS, d.semaforo.M11),
    M13: et(RESPUESTAS, d.semaforo.M13),
    le_preocupa: d.palabras.g1.trim(),
    quiere_lograr: d.palabras.g2.trim(),
    pregunta_para_miguel: d.palabras.g3.trim(),
  };
}

export async function enviar(d) {
  if (d.web) return { ok: true, modo: 'remoto' }; // robot: se finge éxito y no se guarda nada
  if (!ENDPOINT) return { ok: true, modo: 'local' };
  try {
    // Apps Script no responde al navegador con permisos de lectura; text/plain evita la consulta previa (CORS).
    await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(carga(d)) });
    return { ok: true, modo: 'remoto' };
  } catch {
    return { ok: false, modo: 'remoto' };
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
    `Camiones: ${f.camiones} · Carga: ${f.carga} · Lo maneja: ${f.quien_maneja}`,
    `Servicios el último mes: ${f.servicios_mes}`, '',
    `Servicio más frecuente: ${f.ruta}`,
    `Km: ${f.km} · Cobra: S/ ${f.tarifa_sin_igv} (sin IGV)`,
    `Cree que le queda: ${f.cree_que_le_queda === 'No sé' ? 'No sé' : `S/ ${f.cree_que_le_queda}`}`,
    `Camión: ${f.situacion_camion}`,
    d.clave.situacion === 'pagado'
      ? `Valor aproximado: ${f.valor_camion === 'No sé' ? 'No sé' : `S/ ${f.valor_camion}`}`
      : `Cuota o alquiler mensual: ${f.cuota_mensual === 'No sé' ? 'No sé' : `S/ ${f.cuota_mensual}`}`,
    `Cliente fijo: ${f.cliente_fijo}`, '',
    'SEMÁFORO (5 preguntas)',
    ...PREGUNTAS.map((p) => `  ${p.id} ${p.texto} → ${f[p.id]}`), '',
    `Le preocupa: ${f.le_preocupa}`, `Quiere lograr: ${f.quiere_lograr || '—'}`,
    `Pregunta para Miguel: ${f.pregunta_para_miguel || '—'}`,
  ];
  return L.join('\n');
}
export { monto };
