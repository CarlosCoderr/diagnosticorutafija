import { NS, OTRA_PROVINCIA, PREGUNTAS } from './datos';

// Convierte lo que escribe el cliente en número. Acepta 900, 1,200, 1 200, 1.200,50 y 12,5. Devuelve NaN si no es número.
export function num(v) {
  if (v === NS || v === '' || v == null) return NaN;
  let s = String(v).trim().replace(/\s/g, '').replace(/^S\/\.?/i, '');
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
  else if (/,\d{1,2}$/.test(s) && !s.includes('.')) s = s.replace(',', '.');
  else s = s.replace(/,/g, '');
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}

// Celular peruano de 9 dígitos que empieza con 9 (acepta +51). Devuelve '51987654321' o '' si no es válido.
export function normalizarWhatsapp(v) {
  const s = String(v || '').replace(/\D/g, '');
  const sin = s.startsWith('51') && s.length === 11 ? s.slice(2) : s;
  return /^9\d{8}$/.test(sin) ? `51${sin}` : '';
}

const soles = (n) => `S/ ${Number(n).toLocaleString('es-PE')}`;

// Devuelve { 'seccion.campo': 'mensaje' } para el paso indicado. Vacío = todo bien.
export function validarPaso(id, d) {
  const e = {};
  if (id === 'contacto') {
    const c = d.contacto;
    if (c.nombre.trim().length < 3 || c.nombre.length > 80 || !/\p{L}/u.test(c.nombre)) e['contacto.nombre'] = 'Escribe tu nombre completo (solo letras, máximo 80 caracteres).';
    if (!normalizarWhatsapp(c.whatsapp)) e['contacto.whatsapp'] = 'Escribe un celular de 9 dígitos que empiece con 9. Ejemplo: 987 654 321.';
    if (!c.zona) e['contacto.zona'] = 'Elige dónde operas.';
    if (c.zona === OTRA_PROVINCIA && c.zonaOtra.trim().length < 2) e['contacto.zonaOtra'] = 'Escribe en qué provincia operas.';
    if (!c.acepto) e['contacto.acepto'] = 'Necesito tu autorización para usar tus datos en tu diagnóstico.';
  }
  if (id === 'operacion') {
    const o = d.operacion;
    if (!o.camiones) e['operacion.camiones'] = 'Elige cuántos camiones tienes.';
    if (!o.carga) e['operacion.carga'] = 'Elige qué carga mueve tu camión principal.';
    if (!o.quien) e['operacion.quien'] = 'Elige quién lo maneja.';
    const s = num(o.servicios);
    if (!(Number.isInteger(s) && s >= 0 && s <= 99)) e['operacion.servicios'] = 'Escribe cuántos servicios hizo el último mes, con un número entero. Si no salió, pon 0.';
  }
  if (id === 'servicio') {
    const s = d.servicio;
    if (s.ruta.trim().length < 3 || s.ruta.length > 120) e['servicio.ruta'] = 'Escribe la ruta. Ejemplo: Lima – Huaral, ida y vuelta (máximo 120 caracteres).';
    const km = num(s.km);
    if (!(km > 0 && km <= 5000)) e['servicio.km'] = 'Escribe los kilómetros totales, contando el regreso. Ejemplo: 180.';
    const tarifa = num(s.tarifa);
    if (!(tarifa > 0 && tarifa <= 100000)) e['servicio.tarifa'] = 'Escribe cuánto cobras por ese servicio, sin IGV. Ejemplo: 900.';
    if (s.libre === '') e['servicio.libre'] = 'Escribe un monto aproximado o marca «No sé».';
    else if (s.libre !== NS) {
      const libre = num(s.libre);
      if (Number.isNaN(libre)) e['servicio.libre'] = 'Escribe solo números, o marca «No sé».';
      else if (tarifa > 0 && libre > tarifa) e['servicio.libre'] = `Lo que te queda no puede ser más de lo que cobras (${soles(tarifa)}).`;
    }
  }
  if (id === 'clave') {
    const c = d.clave;
    if (c.cuota === '') e['clave.cuota'] = 'Escribe tu cuota mensual, o 0 si ya la terminaste de pagar, o marca «No sé».';
    else if (c.cuota !== NS) {
      const cuota = num(c.cuota);
      if (!(cuota >= 0 && cuota <= 100000)) e['clave.cuota'] = 'Escribe solo números. Ejemplo: 2500.';
    }
    if (!c.cliente) e['clave.cliente'] = 'Elige una opción.';
  }
  if (id === 'empresa') {
    PREGUNTAS.forEach((p) => { if (!d.semaforo[p.id]) e[`semaforo.${p.id}`] = 'Elige una respuesta.'; });
  }
  if (id === 'palabras') {
    if (d.palabras.g1.trim().length < 5) e['palabras.g1'] = 'Cuéntame con tus palabras, aunque sea en una frase.';
    // g2 y g3 son opcionales: solo se limita el largo
    ['g1', 'g2', 'g3'].forEach((k) => { if (d.palabras[k].length > 1000) e[`palabras.${k}`] = 'Es muy largo. Resúmelo en pocas líneas (máximo 1000 caracteres).'; });
  }
  return e;
}
