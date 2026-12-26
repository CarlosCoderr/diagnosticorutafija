import { NS, OTRA_PROVINCIA } from './datos';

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

// Devuelve { 'seccion.campo': 'mensaje' } para el paso indicado. Vacío = todo bien.
export function validarPaso(id, d) {
  const e = {};
  if (id === 'contacto') {
    const c = d.contacto;
    if (!/^[\p{L}]+(\s[\p{L}]+)*\s?$/u.test(c.nombre) || c.nombre.replace(/\s/g, '').length < 3 || c.nombre.length > 80) e['contacto.nombre'] = 'Escribe tu nombre completo, solo con letras (sin números ni signos).';
    if (!/^9\d{8}$/.test(c.whatsapp)) e['contacto.whatsapp'] = 'Escribe 9 números, sin espacios ni signos, y que empiece con 9. Ejemplo: 987654321.';
    if (!c.zona) e['contacto.zona'] = 'Elige dónde operas.';
    if (c.zona === OTRA_PROVINCIA && !/^\p{L}[\p{L}\s]{1,}$/u.test(c.zonaOtra.trim())) e['contacto.zonaOtra'] = 'Escribe en qué provincia operas, solo con letras.';
    if (!c.acepto) e['contacto.acepto'] = 'Necesito tu autorización para usar tus datos en tu diagnóstico.';
  }
  if (id === 'operacion') {
    const o = d.operacion;
    if (!o.camiones) e['operacion.camiones'] = 'Elige cuántos camiones tienes.';
    const anio = Number((o.camion.match(/\b(19[7-9]\d|20\d\d)\b/) || [])[1]);
    if (o.camion.trim().length < 8 || !anio || anio > new Date().getFullYear() + 1) e['operacion.camion'] = 'Escribe el camión y su año. Ejemplo: Hino frigorífico, 2019.';
    if (!(num(o.capacidad) > 0 && num(o.capacidad) <= 40)) e['operacion.capacidad'] = 'Escribe la capacidad en toneladas. Ejemplo: 5.';
    if (o.carga.trim().length < 3) e['operacion.carga'] = 'Escribe qué carga mueve tu camión principal.';
    if (!/^\d{1,2}$/.test(o.servicios)) e['operacion.servicios'] = 'Escribe solo números: cuántos servicios hizo el último mes (de 0 a 99). Si no salió, pon 0.';
  }
  if (id === 'servicio') {
    const s = d.servicio;
    if (s.ruta.trim().length < 3 || s.ruta.length > 120) e['servicio.ruta'] = 'Escribe la ruta. Ejemplo: Lima – Huaral, ida y vuelta (máximo 120 caracteres).';
    const tarifa = num(s.tarifa);
    if (!(tarifa > 0 && tarifa <= 100000)) e['servicio.tarifa'] = 'Escribe cuánto cobras por ese servicio, sin IGV. Ejemplo: 900.';
    if (s.libre === '') e['servicio.libre'] = 'Escribe un porcentaje aproximado o marca «No sé».';
    else if (s.libre !== NS) {
      const libre = num(s.libre);
      if (!(libre >= 0 && libre <= 100)) e['servicio.libre'] = 'Escribe un porcentaje de 0 a 100, o marca «No sé».';
    }
  }
  if (id === 'final') {
    if (!d.clave.situacion) e['clave.situacion'] = 'Elige una opción.';
    if (!d.clave.cliente) e['clave.cliente'] = 'Elige una opción.';
    Object.assign(e, validarPaso('palabras', d));
  }
  if (id === 'palabras') {
    if (d.palabras.g1.trim().length < 5) e['palabras.g1'] = 'Cuéntame con tus palabras, aunque sea en una frase.';
    Object.keys(d.palabras).forEach((k) => { if (d.palabras[k].length > 1000) e[`palabras.${k}`] = 'Es muy largo. Resúmelo en pocas líneas (máximo 1000 caracteres).'; });
  }
  return e;
}
