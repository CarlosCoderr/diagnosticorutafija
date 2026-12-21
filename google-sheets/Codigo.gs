/**
 * Formulario del Diagnóstico Ruta Fija -> Hoja de Google.
 * Pega este archivo completo en Apps Script (Extensiones > Apps Script) de la hoja de Miguel.
 * Pasos de instalación: FORMULARIO-GOOGLE-SHEETS.md
 */

// ====== CONFIGURACIÓN (lo único que se toca) ======
var HOJA = 'Respuestas';              // nombre de la pestaña donde caen las respuestas
var EMAIL_AVISO = '';                 // correo de Miguel para avisarle de cada respuesta nueva. Vacío = sin aviso.
var MAX_POR_HORA_POR_WHATSAPP = 5;    // freno contra envíos repetidos del mismo número

// Columnas, en el mismo orden y con los mismos nombres que envía el formulario (enviar.js > carga()).
var COLUMNAS = [
  'fecha', 'nombre', 'whatsapp', 'zona', 'consentimiento',
  'camiones', 'carga', 'quien_maneja', 'servicios_mes',
  'ruta', 'km', 'tarifa_sin_igv', 'cree_que_le_queda',
  'cuota_mensual', 'cliente_fijo',
  'M01', 'M05', 'M07', 'M11', 'M13',
  'le_preocupa', 'quiere_lograr', 'pregunta_para_miguel'
];
// Columnas extra que llena el propio script (van al final)
var EXTRA = ['estado', 'notas_miguel'];

var NUMERICAS = ['servicios_mes', 'km', 'tarifa_sin_igv', 'cree_que_le_queda', 'cuota_mensual'];

// ====== RECIBE EL FORMULARIO ======
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var datos = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    var error = validar_(datos);
    if (error) return salida_({ ok: false, error: error });

    var hoja = hoja_();
    if (repetido_(hoja, datos.whatsapp)) return salida_({ ok: false, error: 'demasiados envios' });

    var fila = COLUMNAS.map(function (c) { return limpiar_(c, datos[c]); });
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
function hoja_() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(HOJA);
  if (!hoja) hoja = libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) prepararHoja_(hoja);
  return hoja;
}

function prepararHoja_(hoja) {
  var titulos = COLUMNAS.concat(EXTRA);
  hoja.getRange(1, 1, 1, titulos.length).setValues([titulos])
    .setFontWeight('bold').setBackground('#0F2433').setFontColor('#FFFFFF');
  hoja.setFrozenRows(1);
  hoja.setFrozenColumns(2);
  hoja.getRange(2, COLUMNAS.length + 1, 1000, 1).setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['Nuevo', 'Contactado', 'Reunión agendada', 'Reunión hecha', 'Cobrado', 'Descartado'], true)
      .build()
  );
  hoja.getRange(2, 1, 1000, 1).setNumberFormat('dd/mm/yyyy hh:mm');
  hoja.setColumnWidths(1, titulos.length, 130);
  hoja.setColumnWidth(COLUMNAS.indexOf('le_preocupa') + 1, 320);
  hoja.setColumnWidth(COLUMNAS.indexOf('quiere_lograr') + 1, 320);
  hoja.setColumnWidth(COLUMNAS.indexOf('pregunta_para_miguel') + 1, 320);
}

// Corre una vez a mano si quieres crear la pestaña antes de recibir la primera respuesta
function prepararHoja() { hoja_(); }

// ====== ANTI-SPAM ======
function repetido_(hoja, whatsapp) {
  var ultimas = Math.min(hoja.getLastRow() - 1, 200);
  if (ultimas < 1) return false;
  var col = COLUMNAS.indexOf('whatsapp') + 1;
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
  var cuerpo = [
    'Nueva respuesta del formulario del Diagnóstico Ruta Fija.', '',
    'Nombre: ' + d.nombre,
    'WhatsApp: https://wa.me/' + d.whatsapp,
    'Zona: ' + d.zona,
    'Servicio típico: ' + d.ruta + ' (' + d.km + ' km, S/ ' + d.tarifa_sin_igv + ' sin IGV)',
    'Cree que le queda: ' + d.cree_que_le_queda,
    'Le preocupa: ' + d.le_preocupa
  ].join('\n');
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
    cuota_mensual: 2500, cliente_fijo: 'Sí, con contrato o acuerdo por escrito',
    M01: 'Sí', M05: 'A medias', M07: 'No', M11: 'Sí', M13: 'A medias',
    le_preocupa: 'Texto de prueba', quiere_lograr: '', pregunta_para_miguel: ''
  }) } });
  Logger.log(r.getContent());
}
