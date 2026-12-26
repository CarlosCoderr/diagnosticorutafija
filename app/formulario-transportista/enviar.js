import { WHATSAPP, ENDPOINT_RESPUESTAS } from '../config';
import { NS, CAMIONES, QUIEN, CLIENTE, SITUACION, PAGO_DIAS, RESPUESTAS, PREGUNTAS } from './datos';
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
    camion: d.operacion.camion.trim(),
    carga: d.operacion.carga.trim(),
    quien_maneja: et(QUIEN, d.operacion.quien),
    servicios_mes: num(d.operacion.servicios),
    ruta: d.servicio.ruta.trim(),
    km: d.servicio.km === NS ? 'No sé' : d.servicio.km === '' ? '—' : num(d.servicio.km),
    tarifa_sin_igv: num(d.servicio.tarifa),
    cree_que_le_queda: d.servicio.libre === NS ? 'No sé' : num(d.servicio.libre),
    situacion_camion: et(SITUACION, d.clave.situacion),
    cuota_mensual: d.clave.situacion === 'pagado' ? 0 : d.clave.cuota === NS ? 'No sé' : num(d.clave.cuota),
    valor_camion: d.clave.situacion === 'pagado' ? (d.clave.valor === NS ? 'No sé' : num(d.clave.valor)) : '',
    plata_disponible: d.clave.plata === NS ? 'No sé' : num(d.clave.plata),
    cliente_fijo: et(CLIENTE, d.clave.cliente),
    dias_de_pago: et(PAGO_DIAS, d.clave.diasPago),
    M01: et(RESPUESTAS, d.semaforo.M01),
    M06: et(RESPUESTAS, d.semaforo.M06),
    M07: et(RESPUESTAS, d.semaforo.M07),
    M12: et(RESPUESTAS, d.semaforo.M12),
    M15: et(RESPUESTAS, d.semaforo.M15),
    le_preocupa: d.palabras.g1.trim(),
    meta_12_meses: d.palabras.g2.trim(),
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
    `Camiones: ${f.camiones} · Carga: ${f.carga} · Lo maneja: ${f.quien_maneja}`,
    `Camión principal: ${f.camion}`,
    `Servicios el último mes: ${f.servicios_mes}`, '',
    `Servicio más frecuente: ${f.ruta}`,
    `Km: ${f.km} · Cobra: S/ ${f.tarifa_sin_igv} (sin IGV)`,
    `Cree que le queda: ${f.cree_que_le_queda === 'No sé' ? 'No sé' : `S/ ${f.cree_que_le_queda}`}`,
    `Camión: ${f.situacion_camion}`,
    d.clave.situacion === 'pagado'
      ? `Valor aproximado: ${f.valor_camion === 'No sé' ? 'No sé' : `S/ ${f.valor_camion}`}`
      : `Cuota o alquiler mensual: ${f.cuota_mensual === 'No sé' ? 'No sé' : `S/ ${f.cuota_mensual}`}`,
    `Plata disponible: ${f.plata_disponible === 'No sé' ? 'No sé' : `S/ ${f.plata_disponible}`}`,
    `Cliente fijo: ${f.cliente_fijo} · Le pagan: ${f.dias_de_pago}`, '',
    'SEMÁFORO (5 preguntas)',
    ...PREGUNTAS.map((p) => `  ${p.id} ${p.texto} → ${f[p.id]}`), '',
    `Le preocupa: ${f.le_preocupa}`,
    `Meta a 12 meses: ${f.meta_12_meses}`,
  ];
  return L.join('\n');
}
export { monto };
