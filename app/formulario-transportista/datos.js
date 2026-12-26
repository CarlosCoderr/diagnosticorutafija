// Formulario corto del Diagnóstico Ruta Fija.
// Fuente de las preguntas: 03 KIT DIAGNÓSTICO/2 Formularios/02_FORMULARIO_TRANSPORTISTA.md (versión de 14 preguntas).
// Cada paso trae «paraQue»: la frase en primera persona que explica por qué se pregunta.

export const STORAGE_KEY = 'rf-formulario-v10';
export const NS = 'ns'; // valor interno de «No sé»

export const PASOS = [
  {
    id: 'contacto', corto: 'Contacto', titulo: 'Tus datos de contacto',
    paraQue: 'Te lo pido para escribirte por WhatsApp y confirmar el día y la hora de tu reunión.',
  },
  {
    id: 'operacion', corto: 'Tu camión', titulo: 'Tu camión',
    paraQue: 'Si tienes varios, responde pensando en el que más trabaja.',
  },
  {
    id: 'servicio', corto: 'Tu viaje', titulo: 'Tu viaje más común',
    paraQue: 'Con esto hago una primera cuenta antes de la reunión. Después la afinamos juntos con tus facturas.',
  },
  {
    id: 'final', corto: 'Para terminar', titulo: 'Para terminar',
    paraQue: 'Quiero empezar la reunión hablando de lo que a ti te importa.',
  },
];

export const ZONAS = [
  'Lima, Lurín', 'Lima, Ate', 'Lima, Callao', 'Lima, Puente Piedra', 'Otro distrito de Lima',
  'Huaral', 'Chincha', 'Trujillo', 'Arequipa', 'Otra provincia',
];
export const OTRA_PROVINCIA = 'Otra provincia';

export const CAMIONES = [['1', '1 camión'], ['2', '2 camiones'], ['3', '3 camiones'], ['mas', 'Más de 3']];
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

export function estadoInicial() {
  return {
    paso: 0, // 0 = bienvenida, 1 a 4 = pasos, 5 = gracias
    maxPaso: 0,
    contacto: { nombre: '', whatsapp: '', zona: '', zonaOtra: '', acepto: false },
    operacion: { camiones: '', camion: '', capacidad: '', carga: '', servicios: '' },
    servicio: { ruta: '', tarifa: '', libre: '' },
    clave: { situacion: '', cliente: '' },
    palabras: { g1: '' },
    web: '', // campo trampa contra robots: debe quedar vacío
    enviado: false,
    modoEnvio: '',
  };
}
