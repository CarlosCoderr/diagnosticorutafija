// Formulario corto del Diagnóstico Ruta Fija.
// Fuente de las preguntas: 03 KIT DIAGNÓSTICO/2 Formularios/02_FORMULARIO_TRANSPORTISTA.md (F1 a F20; F21 y F22 se quitaron el 22/12/2026).
// Cada paso trae «paraQue»: la frase en primera persona que explica por qué se pregunta.

export const STORAGE_KEY = 'rf-formulario-v3';
export const NS = 'ns'; // valor interno de «No sé»

export const PASOS = [
  {
    id: 'contacto', corto: 'Contacto', titulo: 'Tus datos de contacto',
    paraQue: 'Te lo pido para escribirte por WhatsApp y confirmar el día y la hora de tu reunión.',
  },
  {
    id: 'operacion', corto: 'Operación', titulo: 'Tu operación',
    paraQue: 'Te lo pido para confirmar que el diagnóstico te sirve y saber cuántos viajes hace tu camión. Si tienes varios, responde pensando en el que más trabaja.',
  },
  {
    id: 'servicio', corto: 'Servicio', titulo: 'Tu servicio más frecuente',
    paraQue: 'Con esto hago una primera cuenta antes de la reunión. Después la afinamos juntos con tus facturas.',
  },
  {
    id: 'clave', corto: 'Tu camión y clientes', titulo: 'Tu camión y tus clientes',
    paraQue: 'Si el camión ya es tuyo o lo estás pagando cambia por completo la cuenta, y saber si tienes clientes fijos me dice en qué etapa estás.',
  },
  {
    id: 'empresa', corto: 'Tu empresa', titulo: 'Tu empresa hoy',
    paraQue: 'Son cinco preguntas rápidas para ubicar en qué etapa de Ruta Fija estás. No hay respuestas buenas o malas.',
  },
  {
    id: 'palabras', corto: 'Tus palabras', titulo: 'En tus palabras',
    paraQue: 'Quiero empezar la reunión hablando de lo que a ti te importa.',
  },
];

export const ZONAS = [
  'Lima, Lurín', 'Lima, Ate', 'Lima, Callao', 'Lima, Puente Piedra', 'Otro distrito de Lima',
  'Huaral', 'Chincha', 'Trujillo', 'Arequipa', 'Otra provincia',
];
export const OTRA_PROVINCIA = 'Otra provincia';

export const CAMIONES = [['1', '1 camión'], ['2', '2 camiones'], ['3', '3 camiones'], ['mas', 'Más de 3']];
export const CARGAS = [['refrigerada', 'Refrigerada'], ['congelada', 'Congelada'], ['seca', 'Seca'], ['mixta', 'Mixta']];
export const QUIEN = [['yo', 'Yo mismo'], ['fijo', 'Chofer fijo'], ['eventual', 'Chofer eventual (le pago por viaje)']];
export const CLIENTE = [
  ['escrito', 'Sí, con contrato o acuerdo por escrito'],
  ['verbal', 'Sí, pero sin nada escrito'],
  ['no', 'No, solo servicios sueltos'],
];
export const SITUACION = [
  ['pagado', 'Ya está pagado, es mío'],
  ['pagando', 'Lo estoy pagando (cuotas o leasing)'],
  ['alquilado', 'Es de otra persona y le pago alquiler'],
];
export const RESPUESTAS = [['si', 'Sí'], ['medias', 'A medias'], ['no', 'No']];

// Una pregunta por etapa del semáforo (Base, Unidad, Equipo, Contratos, Sistema)
export const PREGUNTAS = [
  { id: 'M01', texto: '¿Sabes cuánto te deja cada servicio?' },
  { id: 'M05', texto: '¿Haces mantenimiento preventivo con fechas?' },
  { id: 'M07', texto: '¿La operación funciona si tú no estás?' },
  { id: 'M11', texto: '¿Tienes una cotización formal lista para enviar?' },
  { id: 'M13', texto: '¿Liquidas cada viaje?' },
];

export function estadoInicial() {
  return {
    paso: 0, // 0 = bienvenida, 1 a 6 = pasos, 7 = gracias
    maxPaso: 0,
    contacto: { nombre: '', whatsapp: '', zona: '', zonaOtra: '', acepto: false },
    operacion: { camiones: '', carga: '', quien: '', servicios: '' },
    servicio: { ruta: '', km: '', tarifa: '', libre: '' },
    clave: { situacion: '', cuota: '', valor: '', cliente: '' },
    semaforo: { M01: '', M05: '', M07: '', M11: '', M13: '' },
    palabras: { g1: '' },
    web: '', // campo trampa contra robots: debe quedar vacío
    enviado: false,
    modoEnvio: '',
  };
}
