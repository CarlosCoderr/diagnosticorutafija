// Formulario corto del inversor (quien aún no tiene camión o quiere comprar otro).
// Fuente: 03 KIT DIAGNÓSTICO/2 Formularios/03_FORMULARIO_INVERSOR.md y 3 Calculos y lecturas/07_SEMAFORO_INVERSOR.md.
export { NS, ZONAS, OTRA_PROVINCIA, RESPUESTAS } from '../formulario-transportista/datos';

export const STORAGE_KEY = 'rf-formulario-inversor-v3';

export const PASOS = [
  {
    id: 'contacto', corto: 'Contacto', titulo: 'Tus datos de contacto',
    paraQue: 'Te lo pido para escribirte por WhatsApp y confirmar los detalles de tu reunión.',
  },
  {
    id: 'partida', corto: 'Tu punto de partida', titulo: 'Tu punto de partida',
    paraQue: 'Con esto sé en qué momento estás y con cuánto dinero cuentas para empezar. Sirve para armar bien tu proyección, no para juzgarte.',
  },
  {
    id: 'unidad', corto: 'La unidad', titulo: 'La unidad que evalúas',
    paraQue: 'Con esto armo una primera proyección de tu caja. Si todavía no sabes algo, marca «No sé» y lo vemos juntos.',
  },
  {
    id: 'cliente', corto: 'Tu primer cliente', titulo: 'Tu primer cliente',
    paraQue: 'En el transporte, primero va el contrato y después el camión. Quiero saber qué tienes hoy.',
  },
  {
    id: 'empresa', corto: 'Tu preparación', titulo: 'Tu preparación',
    paraQue: 'Son cinco preguntas rápidas para ubicar en qué etapa de Ruta Fija estás. No hay respuestas buenas o malas.',
  },
  {
    id: 'palabras', corto: 'Tus palabras', titulo: 'En tus palabras',
    paraQue: 'Quiero empezar la reunión hablando de lo que a ti te importa.',
  },
];

export const SITUACION = [
  ['sin', 'Aún no tengo camión'],
  ['chofer', 'Manejo para otro y quiero independizarme'],
  ['otro', 'Ya tengo uno y quiero comprar otro'],
];
export const CONOCE = [['nada', 'Nada'], ['algo', 'Algo'], ['rubro', 'Trabajo en el rubro']];
export const PLAZO = [['1', 'Menos de 1 mes'], ['3', '1 a 3 meses'], ['6', '3 a 6 meses'], ['sf', 'Sin fecha']];
export const CARGAS = [['refrigerada', 'Refrigerada'], ['congelada', 'Congelada'], ['seca', 'Seca'], ['mixta', 'Mixta'], ['ns', 'No sé']];
export const UNIDADES = [['isotermo', 'Isotermo'], ['frigorifico', 'Frigorífico'], ['furgon', 'Furgón'], ['otro', 'Otro'], ['ns', 'No sé']];
export const PAGO = [['contado', 'Al contado'], ['financiada', 'Financiada'], ['leasing', 'Leasing']];
export const CLIENTE = [
  ['ninguno', 'Ninguno por ahora'],
  ['conversaciones', 'Estoy en conversaciones'],
  ['escrito', 'Tengo un compromiso firmado o por escrito'],
];

// Una pregunta por etapa del semáforo adaptado (Costos, Salud financiera, Camión, Comercial, Empresarial)
export const PREGUNTAS = [
  { id: 'MI01', texto: '¿Sabes cuánto te dejaría cada viaje con el camión que piensas comprar?' },
  { id: 'MI05', texto: '¿Puedes pagar la inicial sin quedarte en cero?' },
  { id: 'MI08', texto: '¿Sabes qué mantenimiento necesita y cuánto cuesta?' },
  { id: 'MI12', texto: '¿Puedes enviar hoy una cotización formal?' },
  { id: 'MI15', texto: '¿Sabes quién manejaría el camión y cómo lo supervisarías?' },
];

export function estadoInicial() {
  return {
    paso: 0, // 0 = bienvenida, 1 a 6 = pasos, 7 = gracias
    maxPaso: 0,
    contacto: { nombre: '', whatsapp: '', zona: '', zonaOtra: '', acepto: false },
    partida: { situacion: '', conoce: '', plazo: '', dinero: '', inicial: '' },
    unidad: { carga: '', tipo: '', precio: '', pago: '', cuota: '' },
    cliente: { compromiso: '', servicios: '', tarifa: '' },
    semaforo: { MI01: '', MI05: '', MI08: '', MI12: '', MI15: '' },
    palabras: { g1: '', g2: '' },
    web: '', // campo trampa contra robots: debe quedar vacío
    enviado: false,
    modoEnvio: '',
  };
}
