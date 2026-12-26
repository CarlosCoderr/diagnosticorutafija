// Formulario corto del inversor (quien aún no tiene camión o quiere comprar otro).
// Fuente: 03 KIT DIAGNÓSTICO/2 Formularios/03_FORMULARIO_INVERSOR.md y 3 Calculos y lecturas/07_SEMAFORO_INVERSOR.md.
export { NS, ZONAS, OTRA_PROVINCIA } from '../formulario-transportista/datos';

export const STORAGE_KEY = 'rf-formulario-inversor-v4';

export const PASOS = [
  {
    id: 'contacto', corto: 'Contacto', titulo: 'Tus datos de contacto',
    paraQue: 'Te lo pido para escribirte por WhatsApp y confirmar los detalles de tu reunión.',
  },
  {
    id: 'partida', corto: 'Tu punto de partida', titulo: 'Tu punto de partida',
    paraQue: 'Con esto sé en qué momento estás.',
  },
  {
    id: 'compra', corto: 'Tu compra', titulo: 'El camión que quieres comprar',
    paraQue: 'Con esto armo una primera idea de tu caja. Si todavía no sabes algo, marca «No sé» y lo vemos juntos.',
  },
  {
    id: 'final', corto: 'Para terminar', titulo: 'Para terminar',
    paraQue: 'En el transporte, primero va el contrato y después el camión. Y quiero empezar la reunión por lo que a ti te importa.',
  },
];

export const SITUACION = [
  ['sin', 'Aún no tengo camión'],
  ['chofer', 'Manejo para otro y quiero independizarme'],
  ['otro', 'Ya tengo uno y quiero comprar otro'],
];
export const PLAZO = [['1', 'Menos de 1 mes'], ['3', '1 a 3 meses'], ['6', '3 a 6 meses'], ['sf', 'Sin fecha']];
export const CARGAS = [['refrigerada', 'Refrigerada'], ['congelada', 'Congelada'], ['seca', 'Seca'], ['mixta', 'Mixta'], ['ns', 'No sé']];
export const PAGO = [['contado', 'Al contado'], ['financiada', 'Financiada'], ['leasing', 'Leasing']];
export const CLIENTE = [
  ['ninguno', 'Ninguno por ahora'],
  ['conversaciones', 'Estoy en conversaciones'],
  ['escrito', 'Tengo un compromiso firmado o por escrito'],
];

export function estadoInicial() {
  return {
    paso: 0, // 0 = bienvenida, 1 a 4 = pasos, 5 = gracias
    maxPaso: 0,
    contacto: { nombre: '', whatsapp: '', zona: '', zonaOtra: '', acepto: false },
    partida: { situacion: '', plazo: '', carga: '' },
    compra: { dinero: '', precio: '', pago: '' },
    cliente: { compromiso: '' },
    palabras: { g1: '' },
    web: '', // campo trampa contra robots: debe quedar vacío
    enviado: false,
    modoEnvio: '',
  };
}
