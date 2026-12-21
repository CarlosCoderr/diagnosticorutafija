// Cambiar por el número real (código de país, sin + ni espacios). Ejemplo Perú: 51987654321
export const WHATSAPP = '51999999999';

if (process.env.NODE_ENV === 'production' && WHATSAPP === '51999999999') {
  console.warn('\n⚠️  app/config.js: WHATSAPP sigue con el número de ejemplo. Los botones llevarían a un número ajeno. Cámbialo antes de publicar.\n');
}

export const WA_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Miguel, quiero mi Diagnóstico Ruta Fija')}`;
