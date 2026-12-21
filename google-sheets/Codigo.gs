/**
 * Formulario del Diagnóstico Ruta Fija -> Hoja de Google.
 * Pega este archivo completo en Apps Script (Extensiones > Apps Script) de la hoja de Miguel.
 * Pasos de instalación: FORMULARIO-GOOGLE-SHEETS.md
 */

// ====== CONFIGURACIÓN (lo único que se toca) ======
var HOJA = 'Respuestas';              // pestaña del formulario del transportista
var HOJA_INVERSOR = 'Respuestas inversor'; // pestaña del formulario del inversor
var EMAIL_AVISO = '';                 // correo de Miguel para avisarle de cada respuesta nueva. Vacío = sin aviso.
var MAX_POR_HORA_POR_WHATSAPP = 5;    // freno contra envíos repetidos del mismo número

// Columnas, en el mismo orden y con los mismos nombres que envía el formulario (enviar.js > carga()).
var COLUMNAS = [
  'fecha', 'nombre', 'whatsapp', 'zona', 'consentimiento',
  'camiones', 'carga', 'quien_maneja', 'servicios_mes',
  'ruta', 'km', 'tarifa_sin_igv', 'cree_que_le_queda',
  'situacion_camion', 'cuota_mensual', 'valor_camion', 'cliente_fijo',
  'M01', 'M05', 'M07', 'M11', 'M13',
  'le_preocupa', 'quiere_lograr', 'pregunta_para_miguel'
];
// Columnas extra que llena el propio script (van al final)
var EXTRA = ['estado', 'notas_miguel'];

// Formulario del inversor: mismas columnas de contacto, otras de contenido (enviar.js del inversor > carga()).
var COLUMNAS_INVERSOR = [
  'fecha', 'nombre', 'whatsapp', 'zona', 'consentimiento',
  'situacion', 'conoce_rubro', 'plazo_compra', 'dinero_hoy', 'inicial', 'retiro_mensual',
  'carga', 'tipo_unidad', 'precio_unidad', 'forma_pago', 'cuota_mensual',
  'compromiso_cliente', 'servicios_mes_esperados', 'tarifa_esperada',
  'MI01', 'MI05', 'MI07', 'MI11', 'MI13',
  'le_preocupa', 'quiere_lograr', 'pregunta_para_miguel'
];

var NUMERICAS = ['servicios_mes', 'km', 'tarifa_sin_igv', 'cree_que_le_queda', 'cuota_mensual', 'valor_camion',
  'dinero_hoy', 'inicial', 'retiro_mensual', 'precio_unidad', 'servicios_mes_esperados', 'tarifa_esperada'];

// ====== RECIBE EL FORMULARIO ======
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var datos = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    var inversor = datos.formulario === 'inversor';
    var columnas = inversor ? COLUMNAS_INVERSOR : COLUMNAS;

    var error = inversor ? validarInversor_(datos) : validar_(datos);
    if (error) return salida_({ ok: false, error: error });

    var hoja = hoja_(inversor);
    if (repetido_(hoja, datos.whatsapp, columnas)) return salida_({ ok: false, error: 'demasiados envios' });

    var fila = columnas.map(function (c) { return limpiar_(c, datos[c]); });
    fila.push('Nuevo', '');
    hoja.appendRow(fila);

    avisar_(datos);
    return salida_({ ok: true });
  } catch (err) {
    return salida_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Abrir la dirección del script en el navegador sirve para comprobar que está publicado
function doGet() {
  return salida_({ ok: true, mensaje: 'Formulario Ruta Fija activo' });
}

// ====== VALIDACIÓN (el navegador ya validó; esto protege la hoja de envíos falsos) ======
function validar_(d) {
  if (!d || typeof d !== 'object') return 'datos vacios';
  if (!d.nombre || String(d.nombre).trim().length < 3 || String(d.nombre).length > 80) return 'nombre';
  if (!/^519\d{8}$/.test(String(d.whatsapp || ''))) return 'whatsapp';
  if (d.consentimiento !== 'Sí') return 'consentimiento';
  if (!d.zona || String(d.zona).length > 120) return 'zona';
  if (!d.ruta || String(d.ruta).length > 120) return 'ruta';
  if (!(Number(d.servicios_mes) >= 0 && Number(d.servicios_mes) <= 99)) return 'servicios_mes';
  if (!(Number(d.km) > 0 && Number(d.km) <= 5000)) return 'km';
  if (!(Number(d.tarifa_sin_igv) > 0 && Number(d.tarifa_sin_igv) <= 100000)) return 'tarifa';
  if (!d.le_preocupa || String(d.le_preocupa).trim().length < 5) return 'le_preocupa';
  return '';
}

// Validación del formulario del inversor
function validarInversor_(d) {
  if (!d || typeof d !== 'object') return 'datos vacios';
  if (!d.nombre || String(d.nombre).trim().length < 3 || String(d.nombre).length > 80) return 'nombre';
  if (!/^519\d{8}$/.test(String(d.whatsapp || ''))) return 'whatsapp';
  if (d.consentimiento !== 'Sí') return 'consentimiento';
  if (!d.zona || String(d.zona).length > 120) return 'zona';
  if (!d.situacion || d.situacion === '—') return 'situacion';
  if (!d.le_preocupa || String(d.le_preocupa).trim().length < 5) return 'le_preocupa';
  return '';
}

// Normaliza cada celda. Los textos que empiezan con = + - @ se marcan con una comilla para que Sheets
// no los ejecute como fórmula (protección contra inyección de fórmulas).
function limpiar_(columna, valor) {
  if (valor === undefined || valor === null) return '';
  if (NUMERICAS.indexOf(columna) !== -1) {
    return typeof valor === 'number' ? valor : String(valor).slice(0, 20); // «No sé» queda como texto
  }
  var t = String(valor).slice(0, 1200);
  if (/^[=+\-@\t\r]/.test(t)) t = "'" + t;
  return t;
}

// ====== HOJA ======
function hoja_(inversor) {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var nombre = inversor ? HOJA_INVERSOR : HOJA;
  var hoja = libro.getSheetByName(nombre);
  if (!hoja) hoja = libro.insertSheet(nombre);
  if (hoja.getLastRow() === 0) prepararHoja_(hoja, inversor ? COLUMNAS_INVERSOR : COLUMNAS);
  return hoja;
}

function prepararHoja_(hoja, columnas) {
  var titulos = columnas.concat(EXTRA);
  hoja.getRange(1, 1, 1, titulos.length).setValues([titulos])
    .setFontWeight('bold').setBackground('#0F2433').setFontColor('#FFFFFF');
  hoja.setFrozenRows(1);
  hoja.setFrozenColumns(2);
  hoja.getRange(2, columnas.length + 1, 1000, 1).setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['Nuevo', 'Contactado', 'Reunión agendada', 'Reunión hecha', 'Cobrado', 'Descartado'], true)
      .build()
  );
  hoja.getRange(2, 1, 1000, 1).setNumberFormat('dd/mm/yyyy hh:mm');
  hoja.setColumnWidths(1, titulos.length, 130);
  ['le_preocupa', 'quiere_lograr', 'pregunta_para_miguel'].forEach(function (c) { hoja.setColumnWidth(columnas.indexOf(c) + 1, 320); });
}

// Corre una vez a mano si quieres crear la pestaña antes de recibir la primera respuesta
function prepararHoja() { hoja_(false); hoja_(true); }

// ====== ANTI-SPAM ======
function repetido_(hoja, whatsapp, columnas) {
  var ultimas = Math.min(hoja.getLastRow() - 1, 200);
  if (ultimas < 1) return false;
  var col = columnas.indexOf('whatsapp') + 1;
  var fechas = hoja.getRange(hoja.getLastRow() - ultimas + 1, 1, ultimas, 1).getValues();
  var numeros = hoja.getRange(hoja.getLastRow() - ultimas + 1, col, ultimas, 1).getValues();
  var haceUnaHora = Date.now() - 3600 * 1000;
  var cuenta = 0;
  for (var i = 0; i < ultimas; i++) {
    var f = new Date(fechas[i][0]).getTime();
    if (String(numeros[i][0]) === String(whatsapp) && f > haceUnaHora) cuenta++;
  }
  return cuenta >= MAX_POR_HORA_POR_WHATSAPP;
}

// ====== AVISO A MIGUEL ======
function avisar_(d) {
  if (!EMAIL_AVISO) return;
  var detalle = d.formulario === 'inversor'
    ? ['Situación: ' + d.situacion, 'Plazo de compra: ' + d.plazo_compra, 'Dinero hoy: ' + d.dinero_hoy + ' · Inicial: ' + d.inicial, 'Cliente antes de comprar: ' + d.compromiso_cliente]
    : ['Servicio típico: ' + d.ruta + ' (' + d.km + ' km, S/ ' + d.tarifa_sin_igv + ' sin IGV)', 'Cree que le queda: ' + d.cree_que_le_queda];
  var cuerpo = [
    'Nueva respuesta del formulario ' + (d.formulario === 'inversor' ? 'del INVERSOR' : 'del transportista') + ' · Diagnóstico Ruta Fija.', '',
    'Nombre: ' + d.nombre,
    'WhatsApp: https://wa.me/' + d.whatsapp,
    'Zona: ' + d.zona
  ].concat(detalle, ['Le preocupa: ' + d.le_preocupa]).join('\n');
  MailApp.sendEmail(EMAIL_AVISO, 'Nuevo formulario Ruta Fija: ' + d.nombre, cuerpo);
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ====== PRUEBA ======
// Ejecuta esta función desde el editor para simular una respuesta y ver que la fila aparece.
function probarEnvio() {
  var r = doPost({ postData: { contents: JSON.stringify({
    fecha: new Date().toISOString(), nombre: 'Prueba Ruta Fija', whatsapp: '51987654321', zona: 'Huaral',
    consentimiento: 'Sí', camiones: '1 camión', carga: 'Refrigerada', quien_maneja: 'Yo mismo', servicios_mes: 18,
    ruta: 'Lima – Huaral, ida y vuelta', km: 180, tarifa_sin_igv: 900, cree_que_le_queda: 'No sé',
    situacion_camion: 'Lo estoy pagando (cuotas o leasing)', cuota_mensual: 2500, valor_camion: '', cliente_fijo: 'Sí, con contrato o acuerdo por escrito',
    M01: 'Sí', M05: 'A medias', M07: 'No', M11: 'Sí', M13: 'A medias',
    le_preocupa: 'Texto de prueba', quiere_lograr: '', pregunta_para_miguel: ''
  }) } });
  Logger.log(r.getContent());
}

// Igual que probarEnvio, para el formulario del inversor.
function probarEnvioInversor() {
  var r = doPost({ postData: { contents: JSON.stringify({
    formulario: 'inversor', fecha: new Date().toISOString(), nombre: 'Prueba Inversor', whatsapp: '51987654321', zona: 'Lima, Lurín',
    consentimiento: 'Sí', situacion: 'Aún no tengo camión', conoce_rubro: 'Algo', plazo_compra: '3 a 6 meses',
    dinero_hoy: 60000, inicial: 40000, retiro_mensual: 3000, carga: 'Refrigerada', tipo_unidad: 'Isotermo',
    precio_unidad: 'No sé', forma_pago: 'Financiada', cuota_mensual: 4500, compromiso_cliente: 'Ninguno por ahora',
    servicios_mes_esperados: 10, tarifa_esperada: 900,
    MI01: 'No', MI05: 'A medias', MI07: 'Sí', MI11: 'No', MI13: 'A medias',
    le_preocupa: 'Texto de prueba', quiere_lograr: '', pregunta_para_miguel: ''
  }) } });
  Logger.log(r.getContent());
}
