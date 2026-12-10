/**
 * EDUVIE · Automatización de los Eduvie de VIETUR
 * Corre en la cuenta de Naty (desarrollo@vietur.com.ar). Los mails salen desde el alias eduvie@vietur.com.ar.
 * Fuente: Hoja "Calendario EDUVIES" (solapas "Calendario EDUVIE <año>").
 * Mantiene: agente EDUVIE (bitácora vietur-bitacora, respaldos/eduvie/). Decisiones: decisiones/2026-12-07_*_eduvie.md
 *
 * Flujo por cada fila nueva (Fecha, Hora, Edición y Temática cargadas, sin link de formulario):
 *  1. Crea el formulario de inscripción (copia del modelo con estética VIE) y deja el link en la Hoja.
 *  2. Crea la encuesta del final, la palabra clave y la planilla de inscriptos.
 *  3. Cada inscripción: mail de confirmación + invitación de Google Calendar (invitados ocultos) cuando hay link de Zoom.
 *  4. Recordatorios por mail 24 h y 1 h antes.
 *  5. Al terminar: mail con la encuesta. Si la palabra clave coincide, mail con el certificado PDF.
 *
 * MODO PRUEBA (por defecto): solo procesa filas con "PRUEBA" en Edición y solo manda a CFG.PRUEBA_MAILS
 * (más los mails de la propiedad PRUEBA_MAILS). Para pasar a producción: pasarAProduccion().
 */

const CFG = {
  SHEET_ID: '1Aet3MRQf_wvTWcdIqx91IBRE--K1clwwps6VlAQxU2w',
  TAB_PREFIX: 'Calendario EDUVIE ',
  FROM: 'eduvie@vietur.com.ar',
  FROM_NAME: 'Eduvie VIETUR',
  FIRMA: 'Equipo Eduvie | VIETUR',
  AVISO_NATY: 'desarrollo@vietur.com.ar',
  AVISO_EQUIPO: 'desarrollo@vietur.com.ar,producto@vietur.com.ar', // "formulario listo": Naty y Cinthia
  AVISO_ERRORES: 'agustin@vietur.com.ar',
  PRUEBA_MAILS: ['agustin@vietur.com.ar'], // casillas extra de prueba en la propiedad PRUEBA_MAILS (no en el repo)
  COMPARTIR_CON: 'agustin@vietur.com.ar', // editor de la carpeta "EDUVIE · Automatización"
  TZ: 'America/Argentina/Buenos_Aires',
  FILA_DATOS: 3,
  COL: { FECHA: 2, HORA: 3, EDICION: 4, TEMA: 5, FORM: 6, DISERTANTE: 7, INSCRIPTOS: 8, ZOOM: 9, CLAVE: 10, ENCUESTA: 11, TEXTO_CERT: 12, ESTADO: 13 },
  ENCABEZADOS_NUEVOS: ['Palabra clave', 'Link encuesta', 'Texto certificado', 'Estado automatización'],
  // Tiempos en minutos. Producción y prueba (la prueba comprime todo en una mañana).
  TIEMPOS: { DURACION: 60, REC1: 24 * 60, REC2: 60, ENCUESTA_DIAS: 7 },
  TIEMPOS_PRUEBA: { DURACION: 15, REC1: 30, REC2: 10, ENCUESTA_DIAS: 1 },
  CARPETA: 'EDUVIE · Automatización',
  FONDO_CERT: 'EDUVIE - fondo certificado.jpg',
  // Plantilla del certificado con la medida exacta (562,2 x 357,24 pt), convertida desde "EDUVIE - plantilla certificado.pptx".
  // La API de Slides ignora el tamaño de página al crear, por eso crearPlantillaCertificado_ queda solo como respaldo.
  TPL_CERT_ID: '1y_-afV9K43MQ3E6-LsB0DvVCXVeqkxmf4fyb0lkvt5Y', // con {{NUM}} (N° de Eduvie) después de "EDUVIE", desde el 09/12/2026
  LOGO_ID: '1efVmw58HVde3bYZGZzr9hAIpbRrbZQ3H', // LOGO VIETUR BLANCO HORIZONTAL TRANSPARENTE.png (sobre la franja azul)
  COLOR: '#0B3D91',
  COLOR2: '#1E9BD7',
  PALABRAS: ['BRUJULA', 'PASAPORTE', 'MOCHILA', 'ITINERARIO', 'ESCALA', 'VALIJA', 'HORIZONTE', 'BITACORA', 'AURORA', 'CARAVANA',
    'MERIDIANO', 'TRAVESIA', 'FARO', 'ATLAS', 'GLOBO', 'BOARDING', 'SAFARI', 'OASIS', 'CIRCUITO', 'EXPEDICION',
    'PUERTO', 'CUMBRE', 'ARCHIPIELAGO', 'LATITUD', 'MAPAMUNDI', 'SENDERO', 'VELERO', 'TROTAMUNDOS', 'EQUIPAJE', 'POSTAL']
};

const P_INSC = { NOMBRE: 'Nombre', APELLIDO: 'Apellido', MAIL: 'Mail', CEL: 'Celular', AGENCIA: 'Agencia', CIUDAD: 'Ciudad' };
const P_ENC = { NOMBRE: 'Nombre (como querés que figure en el certificado)', APELLIDO: 'Apellido', MAIL: 'Mail',
  AGENCIA: 'Agencia', PUNTAJE: 'Del 1 al 5, qué tan útil te resultó el Eduvie?', UTIL: 'Qué fue lo más útil?',
  PROXIMO: 'Qué tema te gustaría para el próximo Eduvie?', CLAVE: 'Palabra clave' };
const SEG_HEAD = ['ID respuesta', 'Inscripción', 'Nombre', 'Apellido', 'Mail', 'Celular', 'Agencia', 'Ciudad',
  'Confirmación', 'Invitación', 'Recordatorio 24 h', 'Recordatorio 1 h', 'Encuesta enviada'];
const CERT_HEAD = ['ID respuesta', 'Fecha', 'Nombre', 'Apellido', 'Mail', 'Clave OK', 'Resultado'];
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

/* ============================== INSTALACIÓN ============================== */

/** Se corre una sola vez, en la cuenta de Naty. Crea carpeta, modelos, plantilla del certificado, columnas y el disparador. */
function instalar() {
  const props = PropertiesService.getScriptProperties();
  const alias = GmailApp.getAliases();
  if (alias.indexOf(CFG.FROM) < 0) throw new Error('La cuenta no tiene ' + CFG.FROM + ' como alias de envío. Configurarlo en Gmail > Configuración > Cuentas > Enviar como.');

  const carpeta = carpetaBase_();
  props.setProperty('FOLDER_ID', carpeta.getId());
  if (carpeta.getEditors().map(u => u.getEmail()).indexOf(CFG.COMPARTIR_CON) < 0) carpeta.addEditor(CFG.COMPARTIR_CON);

  if (!props.getProperty('TPL_INSC')) props.setProperty('TPL_INSC', crearModeloInscripcion_(carpeta));
  if (!props.getProperty('TPL_ENC')) props.setProperty('TPL_ENC', crearModeloEncuesta_(carpeta));
  if (!props.getProperty('TPL_CERT')) props.setProperty('TPL_CERT', CFG.TPL_CERT_ID || crearPlantillaCertificado_(carpeta));
  if (!props.getProperty('MODO')) props.setProperty('MODO', 'PRUEBA');

  agregarColumnas_();

  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'tick') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('tick').timeBased().everyMinutes(5).create();

  Logger.log('Instalado. Modo ' + props.getProperty('MODO') + '. Carpeta ' + carpeta.getUrl());
  Logger.log('Modelo inscripción (ponerle logo y color) ' + FormApp.openById(props.getProperty('TPL_INSC')).getEditUrl());
  Logger.log('Modelo encuesta (ponerle logo y color) ' + FormApp.openById(props.getProperty('TPL_ENC')).getEditUrl());
  Logger.log('Plantilla certificado ' + DriveApp.getFileById(props.getProperty('TPL_CERT')).getUrl());
}

function pasarAProduccion() {
  PropertiesService.getScriptProperties().setProperty('MODO', 'PRODUCCION');
  Logger.log('Modo PRODUCCION: se procesan todas las filas nuevas y los mails salen a las agencias.');
}

function volverAPrueba() {
  PropertiesService.getScriptProperties().setProperty('MODO', 'PRUEBA');
}

/** Borra todo lo generado por filas de prueba (Edición con "PRUEBA"): carpetas, eventos de calendario (sin avisar) y estado. */
function limpiarPrueba() {
  const props = PropertiesService.getScriptProperties();
  const todas = props.getProperties();
  Object.keys(todas).filter(k => k.indexOf('EDU|') === 0 && /PRUEBA/i.test(k)).forEach(k => {
    const st = JSON.parse(todas[k]);
    try { if (st.eventId) Calendar.Events.remove('primary', st.eventId, { sendUpdates: 'none' }); } catch (e) { Logger.log('Evento ' + e); }
    try { DriveApp.getFolderById(st.carpeta).setTrashed(true); } catch (e) { Logger.log('Carpeta ' + e); }
    props.deleteProperty(k);
    Logger.log('Limpio ' + k);
  });
  const it = carpetaBase_().getFolders(); // también las carpetas de intentos fallidos, que no tienen estado
  while (it.hasNext()) {
    const f = it.next();
    if (/PRUEBA/i.test(f.getName())) { f.setTrashed(true); Logger.log('Carpeta a la papelera ' + f.getName()); }
  }
}

/** Genera un certificado de muestra y lo manda a CFG.AVISO_ERRORES, para revisar el diseño. */
function probarCertificado() {
  const pdf = generarCertificado_('Natalia Godino', '"Novedades del destino Dubai"', fechaLarga_(new Date()), 'N° 1079');
  GmailApp.sendEmail(CFG.AVISO_ERRORES, 'Eduvie · certificado de muestra', 'Adjunto el certificado de muestra.',
    { from: CFG.FROM, name: CFG.FROM_NAME, attachments: [pdf] });
}

function carpetaBase_() {
  const id = PropertiesService.getScriptProperties().getProperty('FOLDER_ID');
  if (id) return DriveApp.getFolderById(id);
  const it = DriveApp.getFoldersByName(CFG.CARPETA);
  return it.hasNext() ? it.next() : DriveApp.createFolder(CFG.CARPETA);
}

function subcarpeta_(nombre) {
  const base = carpetaBase_();
  const it = base.getFoldersByName(nombre);
  return it.hasNext() ? it.next() : base.createFolder(nombre);
}

function abrirAlPublico_(form) {
  // Las copias nacen sin publicar y Forms no deja tocar nada hasta publicarlas: primero publicar.
  if (typeof form.setPublished === 'function') form.setPublished(true);
  form.setRequireLogin(false);
  form.setAcceptingResponses(true);
  form.setShowLinkToRespondAgain(false);
}

function crearModeloInscripcion_(carpeta) {
  const f = FormApp.create('MODELO · Inscripción Eduvie (no usar)');
  f.setDescription('Modelo. El script lo copia para cada Eduvie.');
  f.setConfirmationMessage('Listo, tu inscripción quedó confirmada. En unos minutos te llega un mail de eduvie@vietur.com.ar con los datos.');
  f.addTextItem().setTitle(P_INSC.NOMBRE).setRequired(true);
  f.addTextItem().setTitle(P_INSC.APELLIDO).setRequired(true);
  f.addTextItem().setTitle(P_INSC.MAIL).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().setHelpText('Revisá el mail').build());
  f.addTextItem().setTitle(P_INSC.CEL).setRequired(true);
  f.addTextItem().setTitle(P_INSC.AGENCIA).setRequired(true);
  f.addTextItem().setTitle(P_INSC.CIUDAD).setRequired(true);
  abrirAlPublico_(f);
  DriveApp.getFileById(f.getId()).moveTo(carpeta);
  return f.getId();
}

function crearModeloEncuesta_(carpeta) {
  const f = FormApp.create('MODELO · Encuesta Eduvie (no usar)');
  f.setDescription('Modelo. El script lo copia para cada Eduvie.');
  f.setConfirmationMessage('Gracias. Si la palabra clave es correcta, en unos minutos te llega el certificado por mail.');
  f.addTextItem().setTitle(P_ENC.NOMBRE).setRequired(true);
  f.addTextItem().setTitle(P_ENC.APELLIDO).setRequired(true);
  f.addTextItem().setTitle(P_ENC.MAIL).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().setHelpText('Revisá el mail').build());
  f.addTextItem().setTitle(P_ENC.AGENCIA).setRequired(true);
  f.addScaleItem().setTitle(P_ENC.PUNTAJE).setBounds(1, 5).setLabels('Poco', 'Mucho').setRequired(true);
  f.addParagraphTextItem().setTitle(P_ENC.UTIL);
  f.addParagraphTextItem().setTitle(P_ENC.PROXIMO);
  f.addTextItem().setTitle(P_ENC.CLAVE).setHelpText('La compartimos durante el Eduvie. Sin ella no podemos emitir el certificado.').setRequired(true);
  abrirAlPublico_(f);
  DriveApp.getFileById(f.getId()).moveTo(carpeta);
  return f.getId();
}

/** Plantilla de Slides con el tamaño del certificado original (562,2 x 357,24 pt), el fondo y tres marcadores. */
function crearPlantillaCertificado_(carpeta) {
  const fondoIt = DriveApp.getFilesByName(CFG.FONDO_CERT);
  if (!fondoIt.hasNext()) throw new Error('Falta subir "' + CFG.FONDO_CERT + '" al Drive de esta cuenta.');
  const fondo = fondoIt.next();

  const W = 562.2, H = 357.24;
  const pres = Slides.Presentations.create({
    title: 'MODELO · Certificado Eduvie (no tocar)',
    pageSize: { width: { magnitude: W, unit: 'PT' }, height: { magnitude: H, unit: 'PT' } }
  });
  const p = SlidesApp.openById(pres.presentationId);
  const s = p.getSlides()[0];
  s.getPageElements().forEach(e => e.remove());
  const img = s.insertImage(fondo.getBlob());
  img.setLeft(0).setTop(0).setWidth(W).setHeight(H);

  // Posiciones tomadas de los campos del PDF original (y medida desde arriba = H - y superior del PDF).
  caja_(s, '{{NOMBRE}}', 30, H - 204, 322, 40, 'Great Vibes', 28, '#0000B6', SlidesApp.ParagraphAlignment.CENTER);
  caja_(s, '{{TEXTO}}', 30, H - 145, 322, 22, 'Arial', 12, '#000000', SlidesApp.ParagraphAlignment.CENTER);
  caja_(s, '{{FECHA}}', 150, H - 127, 180, 20, 'Arial', 12, '#000000', SlidesApp.ParagraphAlignment.START);
  p.saveAndClose();
  DriveApp.getFileById(pres.presentationId).moveTo(carpeta);
  return pres.presentationId;
}

function caja_(slide, texto, x, y, w, h, fuente, tam, color, alin) {
  const sh = slide.insertTextBox(texto, x, y, w, h);
  const t = sh.getText();
  t.getTextStyle().setFontFamily(fuente).setFontSize(tam).setForegroundColor(color);
  t.getParagraphStyle().setParagraphAlignment(alin);
  sh.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  return sh;
}

function agregarColumnas_() {
  const ss = SpreadsheetApp.openById(CFG.SHEET_ID);
  ss.getSheets().filter(sh => sh.getName().indexOf(CFG.TAB_PREFIX) === 0).forEach(sh => {
    const anio = parseInt(sh.getName().replace(CFG.TAB_PREFIX, ''), 10);
    if (anio >= 2026) prepararSolapa_(sh);
  });
}

/**
 * Si a la solapa le faltan las columnas J a M, las agrega con el mismo formato que el resto de la Hoja
 * (Arial Narrow 10, centrado, bordes negros, encabezado gris en negrita combinado en las filas 1 y 2).
 * Esquema de colores aprobado: verde = completa Naty (B, C, D, E, G, I); gris = automático (F, H, J a M).
 */
function prepararSolapa_(sh) {
  const r = sh.getRange(1, CFG.COL.CLAVE, 1, CFG.ENCABEZADOS_NUEVOS.length);
  if (!r.getValues()[0].every(v => !v)) return;
  r.setValues([CFG.ENCABEZADOS_NUEVOS]);
  const estilo = (rg, fondo, negrita) => rg.setBackground(fondo).setFontFamily('Arial Narrow').setFontSize(10)
    .setFontWeight(negrita ? 'bold' : 'normal').setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true)
    .setBorder(true, true, true, true, true, true, '#000000', SpreadsheetApp.BorderStyle.SOLID);
  for (let c = CFG.COL.CLAVE; c <= CFG.COL.ESTADO; c++) {
    const enc = sh.getRange(1, c, 2, 1);
    enc.merge();
    estilo(enc, '#cccccc', true);
  }
  estilo(sh.getRange(CFG.FILA_DATOS, CFG.COL.CLAVE, Math.max(sh.getMaxRows() - CFG.FILA_DATOS + 1, 1), CFG.ENCABEZADOS_NUEVOS.length), '#efefef', false);
  [120, 220, 220, 280].forEach((w, i) => sh.setColumnWidth(CFG.COL.CLAVE + i, w));
}

/* ============================== CICLO (cada 5 minutos) ============================== */

function tick() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const ss = SpreadsheetApp.openById(CFG.SHEET_ID);
    const anioActual = parseInt(Utilities.formatDate(new Date(), CFG.TZ, 'yyyy'), 10);
    [anioActual, anioActual + 1].forEach(anio => {
      const sh = ss.getSheetByName(CFG.TAB_PREFIX + anio);
      if (sh) { prepararSolapa_(sh); procesarSolapa_(sh, anio); }
    });
  } catch (e) {
    avisarError_('tick', e);
  } finally {
    lock.releaseLock();
  }
}

function procesarSolapa_(sh, anio) {
  const ultima = sh.getLastRow();
  if (ultima < CFG.FILA_DATOS) return;
  const datos = sh.getRange(CFG.FILA_DATOS, 1, ultima - CFG.FILA_DATOS + 1, CFG.COL.ESTADO).getDisplayValues();
  for (let i = 0; i < datos.length; i++) {
    const f = datos[i];
    const c = k => String(f[CFG.COL[k] - 1] || '').trim();
    if (!c('FECHA') && !c('HORA') && !c('EDICION') && !c('TEMA')) break; // fin de la tabla principal
    const fila = CFG.FILA_DATOS + i;
    const ev = {
      fila: fila, anio: anio, fecha: c('FECHA'), hora: c('HORA'), edicion: c('EDICION'), tema: c('TEMA'),
      form: c('FORM'), disertante: c('DISERTANTE'), zoom: c('ZOOM'), clave: c('CLAVE'), textoCert: c('TEXTO_CERT')
    };
    try {
      const key = claveEvento_(sh.getName(), ev);
      let st = leerEstado_(key);
      if (!st) {
        if (!esNuevo_(ev)) continue;
        st = crearEduvie_(sh, ev, key);
      }
      if (st && !st.fin) procesarEduvie_(sh, ev, key, st);
    } catch (e) {
      avisarError_(sh.getName() + ' fila ' + fila + ' (' + ev.edicion + ')', e);
      escribir_(sh, fila, 'ESTADO', 'Error ' + ahora_() + ' · ' + String(e.message || e).slice(0, 200));
    }
  }
}

function esNuevo_(ev) {
  if (ev.form || !ev.fecha || !ev.hora || !ev.edicion || !ev.tema) return false;
  if (esPruebaModo_() && !esPrueba_(ev)) return false; // en modo prueba solo filas de prueba
  const ini = inicio_(ev);
  return ini && ini.getTime() > Date.now();
}

/* ------------------------------ Alta de un Eduvie ------------------------------ */

function crearEduvie_(sh, ev, key) {
  const props = PropertiesService.getScriptProperties();
  const ini = inicio_(ev);
  if (!ini) throw new Error('No pude leer la fecha u hora ("' + ev.fecha + '" "' + ev.hora + '")');
  const carpeta = subcarpeta_(ev.anio + ' · ' + nombreCorto_(ev));
  const titulo = 'Eduvie ' + ev.edicion + ' · ' + ev.tema;

  const ssInsc = SpreadsheetApp.create('Inscriptos · ' + titulo);
  DriveApp.getFileById(ssInsc.getId()).moveTo(carpeta);

  const fInsc = FormApp.openById(DriveApp.getFileById(props.getProperty('TPL_INSC')).makeCopy('Inscripción · ' + titulo, carpeta).getId());
  fInsc.setTitle(titulo);
  fInsc.setDescription(descripcionInscripcion_(ev, ini));
  fInsc.setDestination(FormApp.DestinationType.SPREADSHEET, ssInsc.getId());
  abrirAlPublico_(fInsc);

  const fEnc = FormApp.openById(DriveApp.getFileById(props.getProperty('TPL_ENC')).makeCopy('Encuesta · ' + titulo, carpeta).getId());
  fEnc.setTitle('Encuesta · ' + titulo);
  fEnc.setDescription('Gracias por participar. Completá la encuesta con la palabra clave que compartimos durante el Eduvie y te mandamos el certificado de participación por mail.');
  fEnc.setDestination(FormApp.DestinationType.SPREADSHEET, ssInsc.getId());
  abrirAlPublico_(fEnc);

  const seg = ssInsc.insertSheet('Seguimiento');
  seg.getRange(1, 1, 1, SEG_HEAD.length).setValues([SEG_HEAD]).setFontWeight('bold');
  const cer = ssInsc.insertSheet('Certificados');
  cer.getRange(1, 1, 1, CERT_HEAD.length).setValues([CERT_HEAD]).setFontWeight('bold');
  const hoja1 = ssInsc.getSheetByName('Hoja 1') || ssInsc.getSheetByName('Sheet1');
  if (hoja1 && ssInsc.getSheets().length > 1) ssInsc.deleteSheet(hoja1);

  const linkInsc = acortar_(fInsc, fInsc.getPublishedUrl());
  const linkEnc = acortar_(fEnc, fEnc.getPublishedUrl());
  const clave = ev.clave || CFG.PALABRAS[Math.floor(Math.random() * CFG.PALABRAS.length)];
  const textoCert = ev.textoCert || textoCertificadoPorDefecto_(ev.tema);

  escribir_(sh, ev.fila, 'FORM', linkInsc);
  escribir_(sh, ev.fila, 'INSCRIPTOS', ssInsc.getUrl());
  escribir_(sh, ev.fila, 'CLAVE', clave);
  escribir_(sh, ev.fila, 'ENCUESTA', linkEnc);
  escribir_(sh, ev.fila, 'TEXTO_CERT', textoCert);
  escribir_(sh, ev.fila, 'ESTADO', 'Formulario creado ' + ahora_() + (esPrueba_(ev) ? ' · PRUEBA' : ''));

  const st = { fInsc: fInsc.getId(), fEnc: fEnc.getId(), ss: ssInsc.getId(), carpeta: carpeta.getId(), eventId: '', zoom: '', encuestaEnviada: false, fin: false };
  guardarEstado_(key, st);

  // Aviso interno a Naty y Cinthia (en modo prueba, solo a Agustín).
  const [plano, html] = mailFormularioListo_(ev, ini, linkInsc, linkEnc, clave, ssInsc.getUrl(), /^https?:\/\//i.test(ev.zoom));
  enviar_(esPruebaModo_() ? CFG.AVISO_ERRORES : CFG.AVISO_EQUIPO, 'Formulario listo · Eduvie ' + ev.edicion + ' · ' + ev.tema, plano, html, null, true);
  return st;
}

/* ------------------------------ Seguimiento de un Eduvie ------------------------------ */

function procesarEduvie_(sh, ev, key, st) {
  const ini = inicio_(ev);
  const T = tiempos_(ev);
  const fin = new Date(ini.getTime() + T.DURACION * 60000);
  const cierreEnc = new Date(fin.getTime() + T.ENCUESTA_DIAS * 86400000);
  const now = Date.now();
  const ss = SpreadsheetApp.openById(st.ss);
  const seg = ss.getSheetByName('Seguimiento');
  const zoom = /^https?:\/\//i.test(ev.zoom) ? ev.zoom : '';

  // 1. Evento de calendario (cuando hay link de Zoom) o actualización si cambió el link.
  if (zoom && now < fin.getTime()) {
    if (!st.eventId) {
      st.eventId = crearEvento_(ev, ini, fin, zoom);
      st.zoom = zoom;
      guardarEstado_(key, st);
    } else if (st.zoom !== zoom) {
      Calendar.Events.patch({ location: zoom, description: descripcionEvento_(ev, zoom) }, 'primary', st.eventId, { sendUpdates: 'all' });
      st.zoom = zoom;
      guardarEstado_(key, st);
    }
  }

  // 2. Inscripciones nuevas: alta en Seguimiento + mail de confirmación.
  const filas = seg.getLastRow() > 1 ? seg.getRange(2, 1, seg.getLastRow() - 1, SEG_HEAD.length).getValues() : [];
  const ids = new Set(filas.map(r => r[0]));
  const mails = new Set(filas.map(r => String(r[4]).toLowerCase()));
  if (now < fin.getTime()) {
    FormApp.openById(st.fInsc).getResponses().forEach(resp => {
      if (ids.has(resp.getId())) return;
      const d = respuestas_(resp);
      const mail = String(d[P_INSC.MAIL] || '').trim().toLowerCase();
      const fila = [resp.getId(), resp.getTimestamp(), nombrePropio_(d[P_INSC.NOMBRE]), nombrePropio_(d[P_INSC.APELLIDO]), mail,
        d[P_INSC.CEL] || '', d[P_INSC.AGENCIA] || '', d[P_INSC.CIUDAD] || '', '', '', '', '', ''];
      if (mails.has(mail)) fila[8] = 'Duplicado';
      else fila[8] = enviar_(mail, 'Inscripción confirmada · Eduvie ' + ev.edicion, ...mailConfirmacion_(fila[2], ev, ini, zoom));
      seg.appendRow(fila);
      mails.add(mail);
    });
  }

  // Releer y trabajar sobre la tabla.
  const n = seg.getLastRow() - 1;
  if (n > 0) {
    const tabla = seg.getRange(2, 1, n, SEG_HEAD.length).getValues();
    const activos = tabla.map((r, i) => ({ r: r, i: i })).filter(x => x.r[8] !== 'Duplicado' && x.r[4]);

    // 3. Invitaciones de calendario pendientes (en un solo cambio del evento).
    if (st.eventId && now < fin.getTime()) {
      const pend = activos.filter(x => !x.r[9]);
      const permitidos = pend.filter(x => puedeEnviar_(x.r[4]));
      if (permitidos.length) {
        const evento = Calendar.Events.get('primary', st.eventId);
        const lista = (evento.attendees || []).map(a => ({ email: a.email }));
        const ya = new Set(lista.map(a => a.email.toLowerCase()));
        permitidos.forEach(x => { if (!ya.has(x.r[4])) lista.push({ email: x.r[4] }); });
        Calendar.Events.patch({ attendees: lista }, 'primary', st.eventId, { sendUpdates: 'all' });
      }
      pend.forEach(x => { x.r[9] = puedeEnviar_(x.r[4]) ? 'Enviada ' + ahora_() : 'Bloqueada (modo prueba)'; });
    }

    // 4. Recordatorios.
    const t1 = ini.getTime() - T.REC1 * 60000, t2 = ini.getTime() - T.REC2 * 60000;
    if (now >= t1 && now < t2) {
      activos.filter(x => !x.r[10] && new Date(x.r[1]).getTime() < t1 + 15 * 60000).forEach(x => {
        x.r[10] = enviar_(x.r[4], recordatorio1Asunto_(ev, T), ...mailRecordatorio1_(x.r[2], ev, ini, zoom, T));
      });
    }
    if (now >= t2 && now < ini.getTime()) {
      activos.filter(x => !x.r[11] && new Date(x.r[1]).getTime() < t2 + 5 * 60000).forEach(x => {
        x.r[11] = enviar_(x.r[4], 'En ' + textoMinutos_(T.REC2) + ' arrancamos · Eduvie ' + ev.edicion, ...mailRecordatorio2_(x.r[2], ev, zoom, T, ini));
      });
    }

    // 5. Encuesta al terminar.
    if (now >= fin.getTime() && now < cierreEnc.getTime()) {
      const linkEnc = acortar_(FormApp.openById(st.fEnc), FormApp.openById(st.fEnc).getPublishedUrl());
      activos.filter(x => !x.r[12]).forEach(x => {
        x.r[12] = enviar_(x.r[4], 'Tu certificado del Eduvie · completá la encuesta', ...mailEncuesta_(x.r[2], ev, linkEnc, cierreEnc));
      });
    }

    // Guardar columnas de estado (I a M).
    seg.getRange(2, 9, n, 5).setValues(tabla.map(r => r.slice(8, 13)));
  }

  // 6. Encuestas recibidas: validar palabra clave y mandar certificado.
  if (now >= ini.getTime()) procesarEncuestas_(st, ev, ss);

  // 7. Cierres.
  const fInsc = FormApp.openById(st.fInsc);
  if (now >= fin.getTime() && fInsc.isAcceptingResponses()) fInsc.setAcceptingResponses(false);
  if (now >= cierreEnc.getTime()) {
    procesarEncuestas_(st, ev, ss);
    FormApp.openById(st.fEnc).setAcceptingResponses(false);
    try { enviarResumenEduvie_(st, ev, ss, ini); } catch (e) { avisarError_('resumen ' + ev.edicion, e); }
    st.fin = true;
    guardarEstado_(key, st);
    escribir_(sh, ev.fila, 'ESTADO', 'Terminado ' + ahora_() + ' · ' + resumen_(ss));
  } else {
    escribir_(sh, ev.fila, 'ESTADO', 'Activo ' + ahora_() + ' · ' + resumen_(ss) + (esPrueba_(ev) ? ' · PRUEBA' : ''));
  }
}

function procesarEncuestas_(st, ev, ss) {
  const cer = ss.getSheetByName('Certificados');
  const previas = cer.getLastRow() > 1 ? cer.getRange(2, 1, cer.getLastRow() - 1, CERT_HEAD.length).getValues() : [];
  const ids = new Set(previas.map(r => r[0]));
  const yaCertificados = new Set(previas.filter(r => /^Enviado/.test(r[6])).map(r => String(r[4]).toLowerCase()));
  const fEnc = FormApp.openById(st.fEnc);
  const clave = normalizar_(ev.clave);
  const linkEnc = acortar_(fEnc, fEnc.getPublishedUrl());
  const textoCert = ev.textoCert || textoCertificadoPorDefecto_(ev.tema);
  const fechaCert = fechaLarga_(inicio_(ev));

  fEnc.getResponses().forEach(resp => {
    if (ids.has(resp.getId())) return;
    const d = respuestas_(resp);
    const nombre = nombrePropio_(d[P_ENC.NOMBRE]), apellido = nombrePropio_(d[P_ENC.APELLIDO]);
    const mail = String(d[P_ENC.MAIL] || '').trim().toLowerCase();
    const ok = !!clave && normalizar_(d[P_ENC.CLAVE]) === clave;
    let res;
    if (!ok) {
      res = 'Clave incorrecta · ' + enviar_(mail, 'Revisá la palabra clave · Eduvie ' + ev.edicion, ...mailClaveIncorrecta_(nombre, ev, linkEnc));
    } else if (yaCertificados.has(mail)) {
      res = 'Ya tenía certificado';
    } else if (!puedeEnviar_(mail)) {
      res = 'Bloqueado (modo prueba)';
    } else {
      const pdf = generarCertificado_(nombre + ' ' + apellido, textoCert, fechaCert, numEduvie_(ev.edicion));
      res = enviar_(mail, 'Tu certificado · Eduvie ' + ev.edicion, ...mailCertificado_(nombre, ev), [pdf]);
      yaCertificados.add(mail);
    }
    cer.appendRow([resp.getId(), resp.getTimestamp(), nombre, apellido, mail, ok ? 'Sí' : 'No', res]);
  });
}

function crearEvento_(ev, ini, fin, zoom) {
  const f = d => Utilities.formatDate(d, CFG.TZ, "yyyy-MM-dd'T'HH:mm:ssXXX");
  const r = Calendar.Events.insert({
    summary: 'Eduvie ' + ev.edicion + ' · ' + ev.tema,
    description: descripcionEvento_(ev, zoom),
    location: zoom,
    start: { dateTime: f(ini), timeZone: CFG.TZ },
    end: { dateTime: f(fin), timeZone: CFG.TZ },
    guestsCanSeeOtherGuests: false,
    guestsCanInviteOthers: false,
    guestsCanModify: false,
    reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 15 }] }
  }, 'primary', { sendUpdates: 'none' });
  return r.id;
}

/* ============================== CERTIFICADO ============================== */

function generarCertificado_(nombreCompleto, texto, fecha, num) {
  const props = PropertiesService.getScriptProperties();
  const tmp = DriveApp.getFileById(CFG.TPL_CERT_ID || props.getProperty('TPL_CERT')).makeCopy('tmp certificado ' + nombreCompleto, subcarpeta_('tmp'));
  try {
    const p = SlidesApp.openById(tmp.getId());
    const s = p.getSlides()[0];
    s.replaceAllText('{{NOMBRE}}', nombreCompleto);
    s.replaceAllText('{{TEXTO}}', texto);
    s.replaceAllText('{{FECHA}}', fecha);
    s.replaceAllText('{{NUM}}', num || '');
    // Achicar letra si el texto es largo, para que no pise la fecha.
    s.getShapes().forEach(sh => {
      const t = sh.getText().asString().trim();
      if (t === texto && texto.length > 50) sh.getText().getTextStyle().setFontSize(texto.length > 70 ? 9 : 10.5);
      if (t === nombreCompleto && nombreCompleto.length > 26) sh.getText().getTextStyle().setFontSize(22);
    });
    p.saveAndClose();
    return tmp.getAs('application/pdf').setName('Certificado Eduvie - ' + nombreCompleto + '.pdf');
  } finally {
    tmp.setTrashed(true);
  }
}

/* ============================== TEXTOS (aprobados por Agustín, ver TEXTOS.md) ============================== */

function descripcionInscripcion_(ev, ini) {
  return [
    fechaDia_(ini) + ' a las ' + horaTexto_(ini) + ' (hora de Argentina), por Zoom.',
    ev.disertante ? 'A cargo de ' + ev.disertante + '.' : '',
    '',
    'Completá tus datos y te llega la invitación a tu calendario con el link para conectarte.',
    'Al final del Eduvie vas a recibir una encuesta corta y, al completarla, tu certificado de participación.'
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
}

function descripcionEvento_(ev, zoom) {
  return 'Eduvie ' + ev.edicion + ' · ' + ev.tema + (ev.disertante ? '\nA cargo de ' + ev.disertante : '') +
    '\n\nLink de Zoom\n' + zoom + '\n\nConsultas a ' + CFG.FROM;
}

function mailConfirmacion_(nombre, ev, ini, zoom) {
  return plantilla_({
    etiqueta: 'INSCRIPCIÓN CONFIRMADA',
    titulo: 'Te esperamos en el Eduvie',
    saludo: 'Hola ' + nombre + ',',
    antes: ['Tu lugar quedó reservado. Estos son los datos.'],
    ficha: fichaEduvie_(ev, ini),
    boton: zoom ? { url: zoom, texto: 'Entrar al Zoom' } : null,
    despues: [zoom ? 'En unos minutos te llega también la invitación a tu calendario con este mismo link.'
                   : 'Cuando tengamos el link de Zoom te llega la invitación a tu calendario.'],
    pasos: {
      titulo: 'Qué sigue',
      items: ['Te lo recordamos el día anterior y una hora antes.',
              'Durante el Eduvie compartimos una palabra clave.',
              'Al terminar completás una encuesta corta con esa palabra y te llega tu certificado de participación.']
    },
    cierre: 'Nos vemos ahí.'
  });
}

function fichaEduvie_(ev, ini) {
  return {
    tema: ev.tema,
    filas: [
      ['Cuándo', capitalizar_(fechaDia_(ini)) + ' · ' + horaTexto_(ini) + ' h (Argentina)'],
      ev.disertante ? ['A cargo de', ev.disertante] : null,
      ['Dónde', 'Zoom']
    ].filter(Boolean)
  };
}

function capitalizar_(s) { return String(s).charAt(0).toUpperCase() + String(s).slice(1); }

/**
 * Plantilla común de los mails a agencias. Devuelve [texto plano, html].
 * o = { etiqueta, titulo, saludo, antes:[], ficha:{tema, filas:[[rótulo, valor]]}, boton:{url, texto}, despues:[], pasos:{titulo, items:[]}, cierre }
 */
function plantilla_(o) {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const link = s => esc(s).replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" style="color:' + CFG.COLOR2 + '">$1</a>').replace(/\n/g, '<br>');
  const P = t => '<p style="margin:0 0 14px">' + link(t) + '</p>';

  const plano = [o.saludo].concat(o.antes || [],
    o.ficha ? [o.ficha.tema + '\n' + o.ficha.filas.map(f => f[0] + ' ' + f[1]).join('\n')] : [],
    o.boton ? [o.boton.texto + '\n' + o.boton.url] : [],
    o.despues || [],
    o.nota ? ['Importante. ' + o.nota] : [],
    o.pasos ? [o.pasos.titulo + '\n' + o.pasos.items.map((x, i) => (i + 1) + '. ' + x).join('\n')] : [],
    o.cierre ? [o.cierre] : [], [CFG.FIRMA]).join('\n\n');

  const ficha = o.ficha ?
    '<div style="background:#f4f7fc;border-left:4px solid ' + CFG.COLOR2 + ';border-radius:6px;padding:16px 18px;margin:4px 0 20px">' +
    '<div style="font-size:18px;font-weight:bold;color:' + CFG.COLOR + ';margin-bottom:10px">' + esc(o.ficha.tema) + '</div>' +
    '<table role="presentation" cellspacing="0" cellpadding="0" style="font-size:14px">' +
    o.ficha.filas.map(f => '<tr><td style="color:#6b7280;padding:3px 14px 3px 0;white-space:nowrap">' + esc(f[0]) + '</td><td style="color:#1f2937;padding:3px 0">' + esc(f[1]) + '</td></tr>').join('') +
    '</table></div>' : '';
  const boton = o.boton ?
    '<div style="margin:0 0 20px"><a href="' + o.boton.url + '" style="display:inline-block;background:' + CFG.COLOR + ';color:#fff;text-decoration:none;padding:13px 26px;border-radius:6px;font-weight:bold;font-size:15px">' + esc(o.boton.texto) + '</a></div>' : '';
  const nota = o.nota ?
    '<div style="background:#fff8e6;border:1px solid #f3d38a;border-radius:6px;padding:12px 16px;margin:4px 0 16px;font-size:14px;color:#7a5200">' +
    '<b>Importante.</b> ' + esc(o.nota) + '</div>' : '';
  const pasos = o.pasos ?
    '<div style="border-top:1px solid #e3e6ee;margin-top:8px;padding-top:16px">' +
    '<div style="font-size:12px;color:#6b7280;letter-spacing:.5px;text-transform:uppercase;margin-bottom:10px">' + esc(o.pasos.titulo) + '</div>' +
    o.pasos.items.map((x, i) => '<table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 0 8px"><tr>' +
      '<td style="vertical-align:top;padding-right:10px"><div style="width:22px;height:22px;border-radius:11px;background:' + CFG.COLOR2 + ';color:#fff;font-size:12px;font-weight:bold;text-align:center;line-height:22px">' + (i + 1) + '</div></td>' +
      '<td style="font-size:14px;color:#374151;line-height:22px">' + esc(x) + '</td></tr></table>').join('') + '</div>' : '';

  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#1f2937;font-size:15px;line-height:1.55">' +
    '<div style="background:linear-gradient(90deg,' + CFG.COLOR + ',' + CFG.COLOR2 + ');background-color:' + CFG.COLOR + ';padding:22px 28px;border-radius:8px 8px 0 0">' +
    (logoDisponible_() ? '<img src="cid:logo" alt="VIETUR" style="height:30px;display:block;margin-bottom:16px">' : '<div style="color:#fff;font-size:20px;font-weight:bold;margin-bottom:16px">VIETUR</div>') +
    '<div style="color:#fff;font-size:12px;letter-spacing:1.5px;opacity:.85">EDUVIE · ' + esc(o.etiqueta || '') + '</div>' +
    '<div style="color:#fff;font-size:24px;font-weight:bold;margin-top:4px">' + esc(o.titulo || '') + '</div></div>' +
    '<div style="border:1px solid #e3e6ee;border-top:0;padding:26px 28px;border-radius:0 0 8px 8px">' +
    P(o.saludo) + (o.antes || []).map(P).join('') + ficha + boton + (o.despues || []).map(P).join('') + nota + pasos +
    (o.cierre ? '<p style="margin:18px 0 0">' + esc(o.cierre) + '</p>' : '') +
    '<p style="margin:18px 0 0;color:' + CFG.COLOR + ';font-weight:bold">' + esc(CFG.FIRMA) + '</p></div></div>';
  return [plano, html];
}

function recordatorio1Asunto_(ev, T) {
  return (T.REC1 >= 1440 ? 'Mañana es el Eduvie' : 'Hoy es el Eduvie') + ' · ' + ev.tema;
}

function mailRecordatorio1_(nombre, ev, ini, zoom, T) {
  const manana = T.REC1 >= 1440;
  return plantilla_({
    etiqueta: 'RECORDATORIO',
    titulo: (manana ? 'Mañana' : 'Hoy') + ' a las ' + horaTexto_(ini) + ' te esperamos',
    saludo: 'Hola ' + nombre + ',',
    antes: ['Te recordamos que ' + (manana ? 'mañana' : 'hoy') + ' es el Eduvie al que te inscribiste.'],
    ficha: fichaEduvie_(ev, ini),
    boton: zoom ? { url: zoom, texto: 'Entrar al Zoom' } : null,
    despues: [zoom ? 'Te sugerimos entrar unos minutos antes para chequear audio y conexión.'
                   : 'El link para conectarte está en la invitación de tu calendario.'],
    nota: 'Durante el Eduvie compartimos una palabra clave. Anotala, la vas a necesitar para la encuesta y el certificado.'
  });
}

function mailRecordatorio2_(nombre, ev, zoom, T, ini) {
  return plantilla_({
    etiqueta: 'EMPIEZA EN ' + textoMinutos_(T.REC2).toUpperCase(),
    titulo: 'En ' + textoMinutos_(T.REC2) + ' arrancamos',
    saludo: 'Hola ' + nombre + ',',
    antes: [zoom ? 'Te dejamos el link para entrar directo.' : 'El link para entrar está en la invitación de tu calendario.'],
    ficha: { tema: ev.tema, filas: [['Hoy', horaTexto_(ini) + ' h (Argentina)']].concat(ev.disertante ? [['A cargo de', ev.disertante]] : []) },
    boton: zoom ? { url: zoom, texto: 'Entrar al Zoom' } : null,
    nota: 'Acordate de anotar la palabra clave que compartimos durante el Eduvie.',
    cierre: 'Te esperamos.'
  });
}

function mailEncuesta_(nombre, ev, link, cierre) {
  return plantilla_({
    etiqueta: 'TU CERTIFICADO',
    titulo: 'Gracias por sumarte',
    saludo: 'Hola ' + nombre + ',',
    antes: ['Gracias por participar del Eduvie "' + ev.tema + '". Para recibir tu certificado de participación completá esta encuesta corta. Son dos minutos.'],
    boton: { url: link, texto: 'Completar encuesta' },
    nota: 'La encuesta te pide la palabra clave que compartimos durante el Eduvie. Sin ella no podemos emitir el certificado.',
    pasos: {
      titulo: 'Cómo sigue',
      items: ['Completás la encuesta con la palabra clave.',
              'En unos minutos te llega el certificado en PDF a este mail.',
              'La encuesta queda abierta hasta el ' + fechaDia_(cierre) + '.']
    }
  });
}

function mailCertificado_(nombre, ev) {
  return plantilla_({
    etiqueta: 'CERTIFICADO DE PARTICIPACIÓN',
    titulo: 'Acá está tu certificado',
    saludo: 'Hola ' + nombre + ',',
    antes: ['Te adjuntamos en PDF tu certificado de participación en el Eduvie "' + ev.tema + '". Lo podés descargar, imprimir o compartir.'],
    despues: ['Gracias por tus comentarios en la encuesta, nos ayudan a armar los próximos Eduvies.'],
    cierre: 'Te esperamos en el próximo.'
  });
}

function mailClaveIncorrecta_(nombre, ev, link) {
  return plantilla_({
    etiqueta: 'REVISÁ TU ENCUESTA',
    titulo: 'La palabra clave no coincide',
    saludo: 'Hola ' + nombre + ',',
    antes: ['Recibimos tu encuesta del Eduvie "' + ev.tema + '", pero la palabra clave no coincide con la que compartimos durante la capacitación. Por eso todavía no pudimos emitir tu certificado.'],
    boton: { url: link, texto: 'Completar de nuevo' },
    despues: ['Si participaste del Eduvie, volvé a completarla con la palabra correcta y te llega el certificado en unos minutos.',
              'Si no pudiste conectarte, te esperamos en el próximo.']
  });
}

/** Aviso interno "formulario listo" para Naty y Cinthia. Devuelve [texto plano, html]. */
function mailFormularioListo_(ev, ini, linkInsc, linkEnc, clave, linkInscriptos, hayZoom) {
  const cuando = fechaDia_(ini) + ' · ' + horaTexto_(ini) + ' h';
  const plano = [
    'FORMULARIO LISTO · Eduvie ' + ev.edicion, ev.tema, cuando + (ev.disertante ? ' · ' + ev.disertante : ''), '',
    'Link de inscripción (para el newsletter)', linkInsc, '',
    'Palabra clave (Naty la dice durante el Eduvie)', clave, '',
    'Encuesta del final', linkEnc, '',
    'Planilla de inscriptos', linkInscriptos, '',
    hayZoom ? 'Link de Zoom cargado. Las invitaciones de calendario salen solas.'
            : 'FALTA EL LINK DE ZOOM en la Hoja. Hasta que se cargue, los inscriptos reciben la confirmación pero no la invitación al calendario.',
    '', 'Todo quedó también en la Hoja "Calendario EDUVIES".'
  ].join('\n');

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const boton = (url, txt) => '<a href="' + url + '" style="display:inline-block;background:' + CFG.COLOR + ';color:#fff;text-decoration:none;padding:10px 18px;border-radius:6px;font-weight:bold;font-size:14px">' + txt + '</a>';
  const bloque = (titulo, contenido, ayuda) =>
    '<tr><td style="padding:16px 24px;border-top:1px solid #e3e6ee">' +
    '<div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">' + titulo + '</div>' +
    contenido + (ayuda ? '<div style="font-size:12px;color:#6b7280;margin-top:6px">' + ayuda + '</div>' : '') + '</td></tr>';
  const linkCopiable = url => '<div style="font-size:13px;margin-top:8px"><a href="' + url + '" style="color:' + CFG.COLOR2 + '">' + esc(url) + '</a></div>';
  const zoomBox = hayZoom
    ? '<div style="background:#ecfdf3;color:#05603a;padding:10px 14px;border-radius:6px;font-size:14px">&#10003; Link de Zoom cargado. Las invitaciones de calendario salen solas.</div>'
    : '<div style="background:#fef3f2;color:#b42318;padding:10px 14px;border-radius:6px;font-size:14px"><b>Falta el link de Zoom</b> en la Hoja. Hasta que se cargue, los inscriptos reciben la confirmación pero no la invitación al calendario.</div>';

  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#1f2937">' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e3e6ee;border-radius:8px;border-collapse:separate;overflow:hidden">' +
    '<tr><td style="background:' + CFG.COLOR + ';padding:20px 24px;color:#fff">' +
    '<div style="font-size:12px;letter-spacing:1px;opacity:.85">EDUVIE · FORMULARIO LISTO</div>' +
    '<div style="font-size:22px;font-weight:bold;margin-top:6px">' + esc(ev.tema) + '</div>' +
    '<div style="font-size:14px;margin-top:6px;opacity:.9">Eduvie ' + esc(ev.edicion) + ' · ' + esc(cuando) + (ev.disertante ? ' · ' + esc(ev.disertante) : '') + '</div>' +
    '</td></tr>' +
    bloque('Link de inscripción · para el newsletter', boton(linkInsc, 'Abrir formulario') + linkCopiable(linkInsc), 'Este es el link que va en la pieza de difusión.') +
    bloque('Palabra clave', '<div style="display:inline-block;font-size:26px;font-weight:bold;letter-spacing:3px;color:' + CFG.COLOR + ';background:#eef4ff;padding:8px 18px;border-radius:6px">' + esc(clave) + '</div>', 'Naty la dice durante el Eduvie. Sin ella no se emite el certificado.') +
    bloque('Encuesta del final', boton(linkEnc, 'Abrir encuesta') + linkCopiable(linkEnc), 'Sale sola por mail al terminar. Se puede pegar también en el chat del Zoom.') +
    bloque('Planilla de inscriptos', boton(linkInscriptos, 'Ver inscriptos'), '') +
    bloque('Zoom', zoomBox, '') +
    '<tr><td style="padding:14px 24px;background:#f8fafc;font-size:12px;color:#6b7280;border-top:1px solid #e3e6ee">Todo quedó también en la Hoja "Calendario EDUVIES".</td></tr>' +
    '</table></div>';
  return [plano, html];
}

/* ============================== ENVÍO ============================== */

function esPruebaModo_() {
  return PropertiesService.getScriptProperties().getProperty('MODO') !== 'PRODUCCION';
}

function esPrueba_(ev) {
  return /PRUEBA/i.test(ev.edicion);
}

function mailsPrueba_() {
  const extra = (PropertiesService.getScriptProperties().getProperty('PRUEBA_MAILS') || '').split(',');
  return CFG.PRUEBA_MAILS.concat(extra).map(m => m.trim().toLowerCase()).filter(String);
}

function puedeEnviar_(mail) {
  return !esPruebaModo_() || mailsPrueba_().indexOf(String(mail).toLowerCase()) >= 0;
}

/** Manda un mail desde eduvie@. Devuelve el texto de estado para la planilla. interno=true saltea el control de modo prueba. */
function enviar_(to, asunto, plano, html, adjuntos, interno) {
  if (!to) return 'Sin mail';
  if (!interno && !puedeEnviar_(to)) return 'Bloqueado (modo prueba)';
  const opt = { from: CFG.FROM, name: CFG.FROM_NAME, replyTo: CFG.FROM };
  if (html) {
    opt.htmlBody = html;
    const logo = html.indexOf('cid:logo') >= 0 ? logoBlob_() : null; // solo si el mail usa el logo
    if (logo) opt.inlineImages = { logo: logo };
  }
  if (adjuntos) opt.attachments = adjuntos;
  GmailApp.sendEmail(to, asunto, plano, opt);
  return 'Enviado ' + ahora_();
}

let LOGO_CACHE;
function logoBlob_() {
  if (LOGO_CACHE !== undefined) return LOGO_CACHE;
  try { LOGO_CACHE = DriveApp.getFileById(CFG.LOGO_ID).getBlob(); } catch (e) { LOGO_CACHE = null; }
  return LOGO_CACHE;
}
function logoDisponible_() { return !!logoBlob_(); }

function avisarError_(donde, e) {
  console.error(donde, e);
  const cache = CacheService.getScriptCache();
  const k = 'err' + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, donde + String(e && e.message || e)));
  if (cache.get(k)) return; // mismo error ya avisado en las últimas 6 h
  cache.put(k, '1', 21600);
  try {
    GmailApp.sendEmail(CFG.AVISO_ERRORES, 'EDUVIE · error en ' + donde, String(e && e.stack || e), { from: CFG.FROM, name: CFG.FROM_NAME });
  } catch (x) { console.error(x); }
}

/* ============================== UTILIDADES ============================== */

function tiempos_(ev) { return esPrueba_(ev) ? CFG.TIEMPOS_PRUEBA : CFG.TIEMPOS; }

function inicio_(ev) {
  const f = ev.fecha.match(/(\d{1,2})\s*\/\s*(\d{1,2})/);
  const h = ev.hora.match(/(\d{1,2})\s*[:.hH]\s*(\d{2})?/);
  if (!f || !h) return null;
  return new Date(ev.anio, parseInt(f[2], 10) - 1, parseInt(f[1], 10), parseInt(h[1], 10), parseInt(h[2] || '0', 10), 0);
}

function claveEvento_(tab, ev) { return 'EDU|' + tab + '|' + ev.edicion + '|' + ev.fecha; }
function leerEstado_(k) { const v = PropertiesService.getScriptProperties().getProperty(k); return v ? JSON.parse(v) : null; }
function guardarEstado_(k, st) { PropertiesService.getScriptProperties().setProperty(k, JSON.stringify(st)); }

function escribir_(sh, fila, col, valor) { sh.getRange(fila, CFG.COL[col]).setValue(valor); }

function respuestas_(resp) {
  const d = {};
  resp.getItemResponses().forEach(ir => { d[ir.getItem().getTitle()] = ir.getResponse(); });
  return d;
}

function acortar_(form, url) {
  try { return form.shortenFormUrl(url); } catch (e) { return url; }
}

function nombrePropio_(s) {
  return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ')
    .replace(/(^|[\s'-])([a-záéíóúñü])/g, (m, a, b) => a + b.toUpperCase());
}

function normalizar_(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

function textoCertificadoPorDefecto_(tema) {
  // "PROVEEDOR - Tema - DISERTANTE" queda como "Tema". Naty lo puede corregir en la columna "Texto certificado".
  let partes = String(tema).replace(/\s+/g, ' ').replace(/\s*-\s*$/, '').trim().split(' - ').map(x => x.trim()).filter(String);
  if (partes.length > 1 && partes[0].length < 40) partes = partes.slice(1);
  if (partes.length > 1 && partes[partes.length - 1] === partes[partes.length - 1].toUpperCase()) partes = partes.slice(0, -1);
  return '"' + partes.join(' - ').replace(/^["“]+|["”]+$/g, '').trim() + '"';
}

/** "N° 1079" a partir de la columna Edición; vacío si no tiene número (por ejemplo "VIETUR te cuenta"). */
function numEduvie_(edicion) {
  const m = String(edicion || '').match(/\d+/);
  return m ? 'N° ' + m[0] : '';
}

function nombreCorto_(ev) { return (ev.edicion + ' ' + ev.tema).replace(/[\\/:*?"<>|]/g, '').slice(0, 80); }

function fechaLarga_(d) {
  return Utilities.formatDate(d, CFG.TZ, 'd') + ' de ' + MESES[parseInt(Utilities.formatDate(d, CFG.TZ, 'M'), 10) - 1] + ' del ' + Utilities.formatDate(d, CFG.TZ, 'yyyy');
}

function fechaDia_(d) {
  const dia = DIAS[parseInt(Utilities.formatDate(d, CFG.TZ, 'u'), 10) % 7];
  return dia + ' ' + Utilities.formatDate(d, CFG.TZ, 'd') + ' de ' + MESES[parseInt(Utilities.formatDate(d, CFG.TZ, 'M'), 10) - 1].toLowerCase();
}

function horaTexto_(d) { return Utilities.formatDate(d, CFG.TZ, 'HH:mm'); }
function ahora_() { return Utilities.formatDate(new Date(), CFG.TZ, 'dd/MM HH:mm'); }
function textoMinutos_(m) { return m >= 60 ? (m === 60 ? 'una hora' : (m / 60) + ' horas') : m + ' minutos'; }

/** Resumen interno de cada Eduvie a Agustín, al cerrar la encuesta (decisiones/2026-12-09_1830_orq.md). */
function enviarResumenEduvie_(st, ev, ss, ini) {
  const seg = ss.getSheetByName('Seguimiento'), cer = ss.getSheetByName('Certificados');
  const filas = seg.getLastRow() > 1 ? seg.getRange(2, 1, seg.getLastRow() - 1, SEG_HEAD.length).getValues() : [];
  const insc = filas.filter(r => r[8] !== 'Duplicado' && r[4]);
  const agencias = new Set(insc.map(r => String(r[6]).trim().toLowerCase()).filter(String)).size;
  const ciudades = {};
  insc.forEach(r => { const c = String(r[7]).trim(); if (c) ciudades[c] = (ciudades[c] || 0) + 1; });
  const topCiudades = Object.keys(ciudades).sort((a, b) => ciudades[b] - ciudades[a]).slice(0, 5).map(c => c + ' (' + ciudades[c] + ')');
  const certs = cer.getLastRow() > 1 ? cer.getRange(2, 1, cer.getLastRow() - 1, CERT_HEAD.length).getValues() : [];
  const emitidos = certs.filter(r => /^Enviado/.test(r[6])).length;
  const claveMal = certs.filter(r => r[5] === 'No').length;
  const respuestas = FormApp.openById(st.fEnc).getResponses().map(respuestas_);
  const puntajes = respuestas.map(d => Number(d[P_ENC.PUNTAJE])).filter(n => n > 0);
  const promedio = puntajes.length ? (puntajes.reduce((a, b) => a + b, 0) / puntajes.length).toFixed(1).replace('.', ',') : 's/d';
  const textos = k => respuestas.map(d => String(d[k] || '').trim()).filter(String);
  const conversion = insc.length ? Math.round(emitidos * 100 / insc.length) + '%' : 's/d';

  const datos = [
    ['Inscriptos', insc.length + ' (' + agencias + ' agencias)'],
    ['Asistentes con certificado', emitidos + ' · ' + conversion + ' de los inscriptos'],
    ['Encuestas recibidas', respuestas.length + (claveMal ? ' · ' + claveMal + ' con palabra clave incorrecta' : '')],
    ['Puntaje promedio', promedio + ' sobre 5 (' + puntajes.length + ' respuestas)'],
    ['Ciudades con más inscriptos', topCiudades.join(', ') || 's/d']
  ];
  const listas = [['Temas pedidos para el próximo', textos(P_ENC.PROXIMO)], ['Lo más útil, según las agencias', textos(P_ENC.UTIL)]];

  const plano = ['Resumen Eduvie ' + ev.edicion + ' · ' + ev.tema, fechaDia_(ini), ''].concat(datos.map(d => d[0] + ' ' + d[1]), [''],
    listas.map(l => l[0] + '\n' + (l[1].length ? l[1].map(x => '- ' + x).join('\n') : '- sin respuestas')), ['', 'Planilla de inscriptos ' + ss.getUrl()]).join('\n');
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;color:#1f2937;font-size:14px">' +
    '<div style="background:' + CFG.COLOR + ';color:#fff;padding:18px 22px;border-radius:8px 8px 0 0"><div style="font-size:12px;letter-spacing:1px;opacity:.85">EDUVIE · RESUMEN</div>' +
    '<div style="font-size:20px;font-weight:bold;margin-top:4px">' + esc(ev.tema) + '</div><div style="font-size:13px;opacity:.9;margin-top:4px">Eduvie ' + esc(ev.edicion) + ' · ' + esc(fechaDia_(ini)) + (ev.disertante ? ' · ' + esc(ev.disertante) : '') + '</div></div>' +
    '<div style="border:1px solid #e3e6ee;border-top:0;padding:18px 22px;border-radius:0 0 8px 8px"><table style="border-collapse:collapse;width:100%">' +
    datos.map(d => '<tr><td style="padding:6px 10px 6px 0;color:#6b7280;white-space:nowrap;vertical-align:top">' + esc(d[0]) + '</td><td style="padding:6px 0;font-weight:bold">' + esc(d[1]) + '</td></tr>').join('') + '</table>' +
    listas.map(l => '<div style="margin-top:16px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.5px">' + esc(l[0]) + '</div><ul style="margin:6px 0 0;padding-left:18px">' +
      (l[1].length ? l[1].map(x => '<li style="margin-bottom:4px">' + esc(x) + '</li>').join('') : '<li>sin respuestas</li>') + '</ul>').join('') +
    '<p style="margin-top:18px"><a href="' + ss.getUrl() + '" style="color:' + CFG.COLOR2 + '">Ver planilla de inscriptos</a></p></div></div>';
  enviar_(CFG.AVISO_ERRORES, 'Resumen Eduvie ' + ev.edicion + ' · ' + ev.tema, plano, html, null, true);
}

function resumen_(ss) {
  const seg = ss.getSheetByName('Seguimiento'), cer = ss.getSheetByName('Certificados');
  const insc = Math.max(seg.getLastRow() - 1, 0);
  const certs = cer.getLastRow() > 1 ? cer.getRange(2, 7, cer.getLastRow() - 1, 1).getValues().filter(r => /^Enviado/.test(r[0])).length : 0;
  return insc + (insc === 1 ? ' inscripto · ' : ' inscriptos · ') + certs + (certs === 1 ? ' certificado' : ' certificados');
}
