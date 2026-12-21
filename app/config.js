// Cambiar por el número real (código de país, sin + ni espacios). Ejemplo Perú: 51987654321
export const WHATSAPP = '51999999999';

if (process.env.NODE_ENV === 'production' && WHATSAPP === '51999999999') {
  console.warn('\n⚠️  app/config.js: WHATSAPP sigue con el número de ejemplo. Los botones llevarían a un número ajeno. Cámbialo antes de publicar.\n');
}

export const WA_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Miguel, vi la página del Diagnóstico Ruta Fija (1 hora por Meet, S/ 300) y quiero reservar mi espacio. ¿Cómo seguimos?')}`;
