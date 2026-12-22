// Cambiar por el número real (código de país, sin + ni espacios). Ejemplo Perú: 51987654321
export const WHATSAPP = '51999999999';

if (process.env.NODE_ENV === 'production' && WHATSAPP === '51999999999') {
  console.warn('\n⚠️  app/config.js: WHATSAPP sigue con el número de ejemplo. Los botones llevarían a un número ajeno. Cámbialo antes de publicar.\n');
}

// Dirección de tu sistema que recibe las respuestas de los formularios (POST con JSON).
// Mientras esté vacía, el formulario muestra «Listo» pero NO envía nada a ningún lado. Conéctala antes de publicar.
export const ENDPOINT_RESPUESTAS = '';

if (process.env.NODE_ENV === 'production' && !ENDPOINT_RESPUESTAS) {
  console.warn('\n⚠️  app/config.js: ENDPOINT_RESPUESTAS está vacío. Los formularios no están enviando las respuestas a ninguna parte.\n');
}

export const WA_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Miguel, vi la página del Diagnóstico Ruta Fija (1 hora por Meet, S/ 300) y quiero reservar mi espacio. ¿Cómo seguimos?')}`;
