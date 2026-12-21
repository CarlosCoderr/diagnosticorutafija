import { NS, SITUACION, CONOCE, PLAZO, CARGAS, UNIDADES, PAGO, CLIENTE, RESPUESTAS, PREGUNTAS } from './datos';
import { num, normalizarWhatsapp } from '../formulario-transportista/validar';
import { ENDPOINT, waLink } from '../formulario-transportista/enviar';

export { ENDPOINT, waLink };

const et = (lista, v) => (lista.find(([k]) => k === v) || [])[1] || '—';
const monto = (v) => (v === NS ? 'No sé' : v === '' || v == null ? '' : num(v));

// Una fila plana: es lo que recibe la hoja de Google (pestaña «Respuestas inversor»)
export function carga(d) {
  const c = d.contacto, p = d.partida, u = d.unidad, k = d.cliente;
  return {
    formulario: 'inversor',
    fecha: new Date().toISOString(),
    nombre: c.nombre.trim(),
    whatsapp: normalizarWhatsapp(c.whatsapp),
    zona: c.zona === 'Otra provincia' ? `Otra provincia: ${c.zonaOtra.trim()}` : c.zona,
    consentimiento: c.acepto ? 'Sí' : 'No',
    situacion: et(SITUACION, p.situacion),
    conoce_rubro: et(CONOCE, p.conoce),
    plazo_compra: et(PLAZO, p.plazo),
    dinero_hoy: monto(p.dinero),
    inicial: monto(p.inicial),
    retiro_mensual: monto(p.retiro),
    carga: et(CARGAS, u.carga),
    tipo_unidad: et(UNIDADES, u.tipo),
    precio_unidad: monto(u.precio),
    forma_pago: et(PAGO, u.pago),
    cuota_mensual: u.pago === 'contado' ? 0 : monto(u.cuota),
    compromiso_cliente: et(CLIENTE, k.compromiso),
    servicios_mes_esperados: monto(k.servicios),
    tarifa_esperada: monto(k.tarifa),
    MI01: et(RESPUESTAS, d.semaforo.MI01),
    MI05: et(RESPUESTAS, d.semaforo.MI05),
    MI07: et(RESPUESTAS, d.semaforo.MI07),
    MI11: et(RESPUESTAS, d.semaforo.MI11),
    MI13: et(RESPUESTAS, d.semaforo.MI13),
    le_preocupa: d.palabras.g1.trim(),
    quiere_lograr: d.palabras.g2.trim(),
    pregunta_para_miguel: d.palabras.g3.trim(),
  };
}

export async function enviar(d) {
  if (d.web) return { ok: true, modo: 'remoto' }; // robot: se finge éxito y no se guarda nada
  if (!ENDPOINT) return { ok: true, modo: 'local' };
  try {
    await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(carga(d)) });
    return { ok: true, modo: 'remoto' };
  } catch {
    return { ok: false, modo: 'remoto' };
  }
}

const quien = (d) => d.contacto.nombre.trim() || 'una persona interesada';
export const mensajeAviso = (d) => `Hola Miguel, soy ${quien(d)}. Ya llené mi formulario del Diagnóstico Ruta Fija (inversor).`;
export const mensajeCotizaciones = (d) => `Hola Miguel, soy ${quien(d)}. Te envío las cotizaciones que tengo para el diagnóstico.`;

const s = (v) => (v === 'No sé' ? 'No sé' : v === '' ? '—' : `S/ ${v}`);
// Texto plano con todas las respuestas (para copiar o pegar en WhatsApp)
export function textoResumen(d) {
  const f = carga(d);
  return [
    'FORMULARIO INVERSOR · DIAGNÓSTICO RUTA FIJA', '',
    `Nombre: ${f.nombre}`, `WhatsApp: ${f.whatsapp}`, `Zona: ${f.zona}`, '',
    `Situación: ${f.situacion} · Conoce el rubro: ${f.conoce_rubro} · Plazo: ${f.plazo_compra}`,
    `Dinero hoy: ${s(f.dinero_hoy)} · Inicial: ${s(f.inicial)} · Retiro mensual: ${s(f.retiro_mensual)}`, '',
    `Unidad: ${f.tipo_unidad} · Carga: ${f.carga} · Precio: ${s(f.precio_unidad)}`,
    `Pago: ${f.forma_pago} · Cuota: ${f.cuota_mensual === 0 ? '—' : s(f.cuota_mensual)}`, '',
    `Cliente antes de comprar: ${f.compromiso_cliente}`,
    `Servicios al mes esperados: ${f.servicios_mes_esperados} · Tarifa esperada: ${s(f.tarifa_esperada)}`, '',
    'SEMÁFORO (5 preguntas)',
    ...PREGUNTAS.map((p) => `  ${p.id} ${p.texto} → ${f[p.id]}`), '',
    `Le preocupa: ${f.le_preocupa}`, `Quiere lograr: ${f.quiere_lograr || '—'}`,
    `Pregunta para Miguel: ${f.pregunta_para_miguel || '—'}`,
  ].join('\n');
}
