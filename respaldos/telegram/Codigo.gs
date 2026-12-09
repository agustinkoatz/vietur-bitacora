/**
 * TELEGRAM · puente entre el bot ADA (@ada_adola_bot) y los agentes de Agustín, y vigía de la casilla para GMAIL.
 * Corre en Google Apps Script con la cuenta agustin@vietur.com.ar.
 *
 * Ida (Agustín -> agentes): desde el 09/12/2026 Telegram le avisa al script al instante (webhook a doPost, con
 * una clave en la URL). Si el aviso instantáneo se traba, el script vuelve solo a leer el bot cada 1 minuto.
 * Por cada mensaje: si es audio, lo transcribe
 * con Gemini. Deja el mensaje como comentario de revisión en el PR buzón de GitHub (vietur-bitacora #1), que
 * despierta a la sesión TELEGRAM. A los textos les contesta "Recibido." apenas los deja en el buzón.
 * Vuelta (agentes -> Agustín): doPost recibe {"from":"AGENTE","text":"..."} y lo manda al chat de Agustín.
 * Vigía (casilla -> GMAIL): de lunes a viernes de 8:20 a 19:00 mira la casilla cada 2 minutos (solo lectura).
 * Si entró un mail importante o Agustín mandó algo (desde el 10/12/2026), deja los ID de los hilos (sin asunto
 * ni contenido) en el PR buzón #2, que despierta a la sesión GMAIL. Como mucho un aviso cada 5 minutos y 60 por día.
 * Lista de ignorados: la descripción del PR #2, debajo de "IGNORAR:", una línea "- texto" por regla (la edita ORQ).
 *
 * Permisos (appsscript.json -> oauthScopes): script.external_request, script.scriptapp, gmail.readonly.
 * Servicio avanzado: Gmail API (identificador "Gmail"), agregado desde Editor > Servicios.
 *
 * Propiedades del script (Configuración del proyecto > Propiedades del script). Las carga Agustín:
 *   TELEGRAM_TOKEN  clave del bot (BotFather)
 *   GEMINI_KEY      clave de Gemini (aistudio.google.com)
 *   GITHUB_TOKEN    token de GitHub con permiso solo sobre vietur-bitacora
 *   VIGIA_VIP       (opcional) direcciones o dominios separados por coma que siempre despiertan a GMAIL
 *   WEB_URL         URL de la implementación web (termina en /exec); la usa activarWebhook
 * Se completan solas:
 *   ALLOWED_CHAT_ID chat de Agustín (se fija con el primer mensaje)
 *   LAST_UPDATE_ID  último mensaje procesado
 *   PENDIENTES      mensajes por procesar y los que fallaron (se reintentan cada minuto, hasta 5 veces)
 *   WEBHOOK_KEY     clave del aviso instantáneo (si existe, Telegram avisa; si no, se lee el bot cada minuto)
 *   U_<número>      mensaje recién llegado por el aviso instantáneo, antes de entrar a la cola
 *   VIGIA_*         estado del vigía (desde cuándo miró, mails ya vistos, avisos del día)
 */

const REPO = 'agustinkoatz/vietur-bitacora';
const PR_BUZON = 1;       // despierta a TELEGRAM
const PR_VIGIA = 2;       // despierta a GMAIL
const TZ = 'America/Argentina/Buenos_Aires';
// Modelos de respaldo si no se puede leer la lista de Gemini. Si uno está saturado o no existe, prueba el siguiente.
const GEMINI_RESPALDO = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-pro-latest'];
const GEMINI_TOPE_MS = 60000; // tope total por intento de transcripción
const MAX_INTENTOS = 5; // corridas (1 por minuto) que reintenta un mensaje que falló
const WEBHOOK_TARDE_S = 150; // si con el aviso instantáneo un mensaje llega con más atraso, se vuelve a leer cada minuto

// Vigía
const VIGIA_CADA_MIN = 2;           // mira la casilla cada 2 minutos
const VIGIA_ENTRE_AVISOS_MIN = 5;   // como mucho un despertar a GMAIL cada 5 minutos (junta lo que entre)
const VIGIA_MAX_DIA = 60;           // tope de despertares por día; lo que siga queda para la pasada siguiente
const VIGIA_DESDE_HHMM = 820;       // lunes a viernes, hora de Argentina
const VIGIA_HASTA_HHMM = 1900;
const VIGIA_SOLAPE_MS = 600000;     // vuelve a mirar 10 minutos para atrás (Gmail indexa con atraso); los ya vistos se saltean
const VIGIA_EXCLUIR = /no-?reply|mailer-daemon|postmaster|notificaci|notification|newsletter/i;
const YO = 'agustin@vietur.com.ar';

function props_() { return PropertiesService.getScriptProperties(); }

// ---------- Instalación: correr UNA vez a mano (y de nuevo si cambian los permisos) ----------
function instalar() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('revisar').timeBased().everyMinutes(1).create();
  // Arranca leyendo el bot cada minuto. El aviso instantáneo se prende aparte con activarWebhook.
  tg_('deleteWebhook', {});
  props_().deleteProperty('WEBHOOK_KEY');
  // Prueba de lectura de la casilla (solo cuenta, no lee contenido).
  const n = gmailLista_('in:inbox newer_than:1d').length;
  Logger.log('Listo: revisa el bot cada 1 minuto y la casilla cada 2 en horario hábil. Mails de hoy en la bandeja: ' + n);
}

// ---------- Aviso instantáneo de Telegram (webhook) ----------
// Correr a mano UNA vez, después de publicar la versión nueva de la implementación web.
function activarWebhook() {
  const p = props_();
  const url = String(p.getProperty('WEB_URL') || '').trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) {
    throw new Error('Falta la propiedad WEB_URL (la URL de la implementación web, termina en /exec).');
  }
  revisar(); // trae lo que haya quedado por el camino de cada minuto
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const clave = Utilities.getUuid().replace(/-/g, '');
    p.setProperty('WEBHOOK_KEY', clave);
    tg_('setWebhook', { url: url + '?k=' + clave, allowed_updates: ['message'], max_connections: 5 });
  } finally {
    lock.releaseLock();
  }
  Logger.log('Listo: Telegram avisa al instante. Mandá un mensaje de prueba y después corré estadoWebhook.');
}

// Para revisar a mano si el aviso instantáneo anda bien (Ejecutar > estadoWebhook, mirar el registro).
function estadoWebhook() {
  const r = tg_('getWebhookInfo', {}).result;
  const error = r.last_error_message
    ? r.last_error_message + ' (' + Utilities.formatDate(new Date(r.last_error_date * 1000), TZ, 'dd/MM HH:mm:ss') + ')'
    : 'ninguno';
  Logger.log('Aviso instantáneo: ' + (r.url ? 'prendido' : 'apagado') + ' · pendientes en Telegram: ' + r.pending_update_count + ' · último error: ' + error);
}

// Para volver a mano al método de cada minuto.
function volverACadaMinuto() {
  apagarWebhook_(props_(), 'apagaste el aviso instantáneo');
}

function apagarWebhook_(p, motivo) {
  p.deleteProperty('WEBHOOK_KEY');
  tg_('deleteWebhook', {}); // lo que Telegram no llegó a entregar queda para el método de cada minuto
  avisar_('TELEGRAM: ' + motivo + '. Volví a revisar el bot cada minuto. Avisale a ORQ.');
}

// Cada 5 minutos confirma que Telegram sigue apuntando al script.
function controlarWebhook_(p) {
  const ahora = Date.now();
  if (ahora - Number(p.getProperty('WEBHOOK_CONTROL') || 0) < 5 * 60000) return;
  p.setProperty('WEBHOOK_CONTROL', String(ahora));
  const r = tg_('getWebhookInfo', {}).result;
  if (!r.url) apagarWebhook_(p, 'el aviso instantáneo se desactivó');
}

// Mensaje que llega por el aviso instantáneo.
function recibirTelegram_(e, u) {
  // HtmlService responde 200 directo; ContentService responde con una redirección que Telegram toma como error y reintenta.
  const listo = HtmlService.createHtmlOutput('ok');
  const p = props_();
  const clave = p.getProperty('WEBHOOK_KEY');
  if (!clave || !e.parameter || e.parameter.k !== clave) return listo; // sin la clave, se ignora
  if (!u.message || u.update_id <= Number(p.getProperty('LAST_UPDATE_ID') || 0)) return listo; // repetido
  p.setProperty('U_' + u.update_id, JSON.stringify(recortar_(u.message)));
  const lock = LockService.getScriptLock();
  if (lock.tryLock(2000)) { // si está ocupado, lo toma la corrida de cada minuto
    try {
      procesarCola_(p, juntar_(p, JSON.parse(p.getProperty('PENDIENTES') || '[]')), Date.now());
    } finally {
      lock.releaseLock();
    }
  }
  return listo;
}

// Solo lo que hace falta del mensaje (cada propiedad del script admite hasta 9 KB).
function recortar_(m) {
  const a = (x) => x ? { file_id: x.file_id, mime_type: x.mime_type } : undefined;
  return {
    chat: { id: m.chat.id }, date: m.date, text: m.text, caption: m.caption, voice: a(m.voice), audio: a(m.audio),
    reply_to_message: m.reply_to_message && m.reply_to_message.text ? { text: m.reply_to_message.text.slice(0, 1500) } : undefined
  };
}

// Pasa a la cola los mensajes recién llegados (U_<número>), en orden y sin repetidos.
function juntar_(p, cola) {
  const todas = p.getProperties();
  const ids = Object.keys(todas).filter(k => k.indexOf('U_') === 0).map(k => Number(k.slice(2))).sort((a, b) => a - b);
  if (!ids.length) return cola;
  let last = Number(todas.LAST_UPDATE_ID || 0);
  ids.forEach(id => {
    if (id > last) { cola.push({ m: JSON.parse(todas['U_' + id]), n: 0 }); last = id; }
  });
  p.setProperty('PENDIENTES', JSON.stringify(cola));
  p.setProperty('LAST_UPDATE_ID', String(last));
  ids.forEach(id => p.deleteProperty('U_' + id));
  return cola;
}

// ---------- Cada minuto ----------
function revisar() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const p = props_();
    const inicio = Date.now();
    // 1) Los mensajes nuevos se anotan en la cola ANTES de procesarlos: si algo se corta, no se pierden.
    let cola = juntar_(p, JSON.parse(p.getProperty('PENDIENTES') || '[]'));
    if (p.getProperty('WEBHOOK_KEY')) {
      try { controlarWebhook_(p); } catch (e) {}
    }
    if (!p.getProperty('WEBHOOK_KEY')) { // método de cada minuto
      const last = Number(p.getProperty('LAST_UPDATE_ID') || 0);
      const res = tg_('getUpdates', { offset: last + 1, timeout: 0, allowed_updates: ['message'] });
      (res.result || []).forEach(u => { if (u.message && u.update_id > last) cola.push({ m: u.message, n: 0 }); });
      if (res.result && res.result.length) {
        p.setProperty('PENDIENTES', JSON.stringify(cola));
        p.setProperty('LAST_UPDATE_ID', String(Math.max(last, res.result[res.result.length - 1].update_id)));
      }
    }
    // 2) Procesa la cola.
    procesarCola_(p, cola, inicio);
    // 3) Vigía de la casilla. Si falla, no toca lo de Telegram.
    try {
      vigiar_();
      p.deleteProperty('VIGIA_ERRORES');
    } catch (e) {
      const n = Number(p.getProperty('VIGIA_ERRORES') || 0) + 1;
      p.setProperty('VIGIA_ERRORES', String(n));
      if (n === 3) avisar_('VIGÍA: no puedo mirar la casilla (' + e.message + '). Las pasadas de GMAIL siguen igual. Avisale a ORQ.');
    }
  } finally {
    lock.releaseLock();
  }
}

// Procesa la cola en orden, con tope de tiempo (el resto queda para el minuto siguiente).
function procesarCola_(p, cola, inicio) {
  while (cola.length && Date.now() - inicio < 200000) {
    const x = cola[0];
    // Con el aviso instantáneo, un mensaje nuevo que llega muy tarde quiere decir que Telegram se trabó.
    if (x.n === 0 && p.getProperty('WEBHOOK_KEY') && Date.now() / 1000 - x.m.date > WEBHOOK_TARDE_S) {
      apagarWebhook_(p, 'el aviso instantáneo trajo tu mensaje ' + Math.round(Date.now() / 1000 - x.m.date) + ' segundos tarde');
    }
    try {
      procesar_(x.m);
      cola.shift();
    } catch (e) {
      x.n++;
      cola.shift();
      if (x.n < MAX_INTENTOS) {
        cola.push(x);
        if (x.n === 1) avisar_('TELEGRAM: no pude procesar tu mensaje (' + e.message + '). Lo reintento solo cada minuto, no hace falta que lo mandes de nuevo.');
      } else {
        avisar_('TELEGRAM: después de ' + x.n + ' intentos no pude procesar tu mensaje (' + e.message + '). Mandalo de nuevo o escribilo.');
      }
      p.setProperty('PENDIENTES', JSON.stringify(cola));
      break; // si falló, no insiste en esta corrida
    }
    p.setProperty('PENDIENTES', JSON.stringify(cola));
  }
}

// ---------- Ida: Telegram -> GitHub ----------
function procesar_(m) {
  if (!m) return;
  const p = props_();
  let permitido = p.getProperty('ALLOWED_CHAT_ID');
  if (!permitido) { // el primer mensaje fija el chat de Agustín
    permitido = String(m.chat.id);
    p.setProperty('ALLOWED_CHAT_ID', permitido);
    tg_('sendMessage', { chat_id: permitido, text: 'TELEGRAM: listo, este chat quedó como el tuyo. Solo leo mensajes de acá.' });
  }
  if (String(m.chat.id) !== permitido) return; // cualquier otro chat se ignora

  let tipo = 'texto';
  let texto = m.text || m.caption || '';
  const audio = m.voice || m.audio;
  if (audio) {
    tipo = 'audio transcrito';
    texto = transcribir_(audio.file_id, audio.mime_type || 'audio/ogg');
  }
  if (!texto) {
    tg_('sendMessage', { chat_id: permitido, text: 'TELEGRAM: por ahora solo llevo texto y audios.' });
    return;
  }

  const fecha = Utilities.formatDate(new Date(m.date * 1000), TZ, 'dd/MM/yyyy HH:mm');
  let cuerpo = 'ORIGEN: telegram-agustin\nTIPO: ' + tipo + '\nFECHA: ' + fecha + '\n';
  if (m.reply_to_message && m.reply_to_message.text) {
    cuerpo += 'EN RESPUESTA A: ' + m.reply_to_message.text.slice(0, 1500) + '\n';
  }
  cuerpo += 'MENSAJE:\n' + texto;

  revision_(PR_BUZON, cuerpo);
  // Acuse inmediato: Agustín sabe que llegó antes de que lo reparta TELEGRAM.
  tg_('sendMessage', { chat_id: permitido, text: audio ? 'TELEGRAM: recibido, entendí esto\n«' + texto + '»' : 'TELEGRAM: recibido.' });
}

// Comentario de revisión en un PR buzón (los comentarios comunes no despiertan a la sesión; probado 03/12/2026).
function revision_(pr, cuerpo) {
  const r = UrlFetchApp.fetch('https://api.github.com/repos/' + REPO + '/pulls/' + pr + '/reviews', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + props_().getProperty('GITHUB_TOKEN'), Accept: 'application/vnd.github+json' },
    payload: JSON.stringify({ body: cuerpo, event: 'COMMENT' }),
    muteHttpExceptions: true
  });
  if (r.getResponseCode() >= 300) throw new Error('GitHub ' + r.getResponseCode());
}

function transcribir_(fileId, mime) {
  const f = tg_('getFile', { file_id: fileId });
  const url = 'https://api.telegram.org/file/bot' + props_().getProperty('TELEGRAM_TOKEN') + '/' + f.result.file_path;
  const blob = UrlFetchApp.fetch(url).getBlob();
  const base = {
    contents: [{ parts: [
      { text: 'Transcribí este audio en español rioplatense, palabra por palabra, sin resumir ni agregar nada. Devolvé solo el texto.' },
      { inline_data: { mime_type: mime.split(';')[0], data: Utilities.base64Encode(blob.getBytes()) } }
    ] }]
  };
  // Modelos que no aceptan apagar el razonamiento (se recuerda 6 horas).
  const cache = CacheService.getScriptCache();
  const conRazonamiento = JSON.parse(cache.get('CON_RAZONAMIENTO') || '[]');
  let ultimo = '';
  const modelos = modelos_();
  const inicio = Date.now();
  for (let i = 0; i < modelos.length; i++) {
    if (Date.now() - inicio > GEMINI_TOPE_MS) { ultimo += ', Gemini muy lento'; break; }
    const modelo = modelos[i];
    const apagar = conRazonamiento.indexOf(modelo) < 0;
    let r = gemini_(modelo, base, apagar);
    if (apagar && r.getResponseCode() === 400) { // no acepta apagar el razonamiento: se prueba igual, sin esa opción
      conRazonamiento.push(modelo);
      cache.put('CON_RAZONAMIENTO', JSON.stringify(conRazonamiento), 21600);
      r = gemini_(modelo, base, false);
    }
    const code = r.getResponseCode();
    if (code < 300) {
      const j = JSON.parse(r.getContentText());
      const t = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map(x => x.text || '').join('').trim();
      if (t) return t;
      ultimo = modelo + ' sin texto';
    } else {
      ultimo = modelo + ' ' + code;
      if (code === 400 || code === 401 || code === 403) break; // clave o pedido mal: no sirve seguir
    }
    // Sin espera: si un modelo está saturado, pasa directo al siguiente.
  }
  throw new Error('Gemini ' + ultimo);
}

// Transcribir no necesita razonar: apagarlo baja varios segundos por audio.
function gemini_(modelo, base, apagarRazonamiento) {
  const body = apagarRazonamiento ? Object.assign({}, base, { generationConfig: { thinkingConfig: { thinkingBudget: 0 } } }) : base;
  return UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modelo + ':generateContent', {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': props_().getProperty('GEMINI_KEY') },
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });
}

// Modelos "flash" que hoy existen en la cuenta de Gemini (lista guardada 6 horas).
function modelos_() {
  const cache = CacheService.getScriptCache();
  const guardado = cache.get('MODELOS');
  if (guardado) return JSON.parse(guardado);
  let lista = [];
  try {
    const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000', {
      headers: { 'x-goog-api-key': props_().getProperty('GEMINI_KEY') },
      muteHttpExceptions: true
    });
    if (r.getResponseCode() < 300) {
      lista = (JSON.parse(r.getContentText()).models || [])
        .filter(x => (x.supportedGenerationMethods || []).indexOf('generateContent') >= 0)
        .map(x => x.name.replace('models/', ''))
        .filter(n => /flash/.test(n) && !/image|tts|live|audio|embed|exp|preview|thinking/.test(n));
      lista.sort((a, b) => (/lite/.test(a) - /lite/.test(b)) || (/-latest$/.test(b) - /-latest$/.test(a)) || b.localeCompare(a));
      lista = lista.slice(0, 4);
    }
  } catch (e) {}
  GEMINI_RESPALDO.forEach(x => { if (lista.indexOf(x) < 0) lista.push(x); });
  cache.put('MODELOS', JSON.stringify(lista), 21600);
  return lista;
}

// Para revisar a mano qué modelos usa (Ejecutar > probarGemini, mirar el registro).
function probarGemini() {
  CacheService.getScriptCache().remove('MODELOS');
  CacheService.getScriptCache().remove('CON_RAZONAMIENTO');
  Logger.log(modelos_().join(', '));
}

// ---------- Vigía: casilla de Agustín -> GMAIL ----------
function vigiar_() {
  const p = props_();
  const ahora = Date.now();
  const d = new Date(ahora);
  const dia = Number(Utilities.formatDate(d, TZ, 'u')); // 1 lunes ... 7 domingo
  const hhmm = Number(Utilities.formatDate(d, TZ, 'HHmm'));
  const hoy = Utilities.formatDate(d, TZ, 'yyyyMMdd');
  if (dia > 5 || hhmm < VIGIA_DESDE_HHMM || hhmm >= VIGIA_HASTA_HHMM) {
    // Fuera de horario no mira: lo de la noche lo cubre el Arranque de las 8:20.
    p.setProperty('VIGIA_DESDE', String(ahora));
    p.deleteProperty('VIGIA_PEND');
    return;
  }
  if (ahora - Number(p.getProperty('VIGIA_ULTIMA') || 0) < VIGIA_CADA_MIN * 60000 - 5000) return;
  p.setProperty('VIGIA_ULTIMA', String(ahora));

  const desde = Number(p.getProperty('VIGIA_DESDE') || ahora);
  const despues = ' after:' + Math.floor((desde - VIGIA_SOLAPE_MS) / 1000);
  const vistos = JSON.parse(p.getProperty('VIGIA_VISTOS') || '[]');
  const pend = JSON.parse(p.getProperty('VIGIA_PEND') || '{"n":[],"r":[]}');

  const ignorar = ignorados_();
  // Mails entrados que importan: marcados importantes o destacados por Gmail, o de un remitente VIP; nunca los ignorados.
  gmailLista_('in:inbox -from:me -category:promotions -category:social -category:updates -category:forums' + despues).forEach(m => {
    if (vistos.indexOf(m.id) >= 0) return;
    vistos.push(m.id);
    const meta = Gmail.Users.Messages.get('me', m.id, { format: 'metadata', metadataHeaders: ['From', 'Subject'] });
    const de = cabecera_(meta, 'From');
    if (coincide_(ignorar, de + ' | ' + cabecera_(meta, 'Subject'))) return;
    const etiquetas = meta.labelIds || [];
    const vip = vip_(de);
    if (!vip && VIGIA_EXCLUIR.test(de)) return;
    if (!vip && etiquetas.indexOf('IMPORTANT') < 0 && etiquetas.indexOf('STARRED') < 0) return;
    if (pend.n.indexOf(m.threadId) < 0) pend.n.push(m.threadId);
  });
  // Lo que Agustín mandó o delegó: también despierta a GMAIL (desde el 10/12/2026), salvo mails a sí mismo y los ignorados.
  gmailLista_('in:sent' + despues).forEach(m => {
    if (vistos.indexOf(m.id) >= 0) return;
    vistos.push(m.id);
    const meta = Gmail.Users.Messages.get('me', m.id, { format: 'metadata', metadataHeaders: ['To', 'Cc', 'Subject'] });
    const para = (cabecera_(meta, 'To') + ',' + cabecera_(meta, 'Cc')).toLowerCase();
    const otros = para.split(',').map(x => x.trim()).filter(x => x && x.indexOf(YO) < 0);
    if (!otros.length) return; // mail a sí mismo (por ejemplo, el Arranque)
    if (coincide_(ignorar, para + ' | ' + cabecera_(meta, 'Subject'))) return;
    if (pend.r.indexOf(m.threadId) < 0) pend.r.push(m.threadId);
  });
  pend.n = pend.n.slice(-100);
  pend.r = pend.r.slice(-100);
  p.setProperty('VIGIA_VISTOS', JSON.stringify(vistos.slice(-250)));
  p.setProperty('VIGIA_DESDE', String(ahora));

  const avisosHoy = p.getProperty('VIGIA_DIA') === hoy ? Number(p.getProperty('VIGIA_AVISOS') || 0) : 0;
  const espera = ahora - Number(p.getProperty('VIGIA_ULTIMO_AVISO') || 0) < VIGIA_ENTRE_AVISOS_MIN * 60000;
  if ((!pend.n.length && !pend.r.length) || espera || avisosHoy >= VIGIA_MAX_DIA) {
    p.setProperty('VIGIA_PEND', JSON.stringify(pend));
    return;
  }
  let cuerpo = 'ORIGEN: vigia-gmail\nFECHA: ' + Utilities.formatDate(d, TZ, 'dd/MM/yyyy HH:mm') + '\n' +
    'NUEVOS (ID de hilos con mail importante entrado): ' + (pend.n.join(', ') || 'ninguno') + '\n' +
    'ENVIADOS POR AGUSTÍN (ID de hilos donde respondió o delegó): ' + (pend.r.join(', ') || 'ninguno');
  if (avisosHoy + 1 === VIGIA_MAX_DIA) cuerpo += '\nTOPE DEL DÍA: es el último aviso de hoy; lo que siga entra en la pasada siguiente.';
  revision_(PR_VIGIA, cuerpo);
  p.setProperty('VIGIA_ULTIMO_AVISO', String(ahora));
  p.setProperty('VIGIA_DIA', hoy);
  p.setProperty('VIGIA_AVISOS', String(avisosHoy + 1));
  p.deleteProperty('VIGIA_PEND');
}

// Usa el servicio avanzado "Gmail" (Editor > Servicios > Gmail API), en solo lectura.
function gmailLista_(q) {
  return Gmail.Users.Messages.list('me', { q: q, maxResults: 50 }).messages || [];
}

// Lista de ignorados: descripción del PR #2, debajo de "IGNORAR:", una línea "- texto" por regla (guardada 15 minutos).
function ignorados_() {
  const cache = CacheService.getScriptCache();
  const guardado = cache.get('IGNORAR');
  if (guardado) return JSON.parse(guardado);
  let lista = JSON.parse(props_().getProperty('VIGIA_IGNORAR') || '[]'); // última lista buena, por si GitHub falla
  try {
    const r = UrlFetchApp.fetch('https://api.github.com/repos/' + REPO + '/pulls/' + PR_VIGIA, {
      headers: { Authorization: 'Bearer ' + props_().getProperty('GITHUB_TOKEN'), Accept: 'application/vnd.github+json' },
      muteHttpExceptions: true
    });
    if (r.getResponseCode() < 300) {
      const cuerpo = String(JSON.parse(r.getContentText()).body || '');
      const i = cuerpo.indexOf('IGNORAR:');
      lista = i < 0 ? [] : cuerpo.slice(i + 8).split('\n').map(x => x.trim())
        .filter(x => x.indexOf('- ') === 0).map(x => x.slice(2).trim().toLowerCase()).filter(String);
      props_().setProperty('VIGIA_IGNORAR', JSON.stringify(lista));
    }
  } catch (e) {}
  cache.put('IGNORAR', JSON.stringify(lista), 900);
  return lista;
}

function coincide_(lista, texto) {
  const x = String(texto).toLowerCase();
  return lista.some(v => x.indexOf(v) >= 0);
}

function cabecera_(meta, nombre) {
  const h = ((meta.payload && meta.payload.headers) || []).filter(x => x.name.toLowerCase() === nombre.toLowerCase())[0];
  return h ? h.value : '';
}

function vip_(de) {
  const x = String(de).toLowerCase();
  return (props_().getProperty('VIGIA_VIP') || '').toLowerCase().split(',').map(s => s.trim()).filter(String)
    .some(v => x.indexOf(v) >= 0);
}

// ---------- Vuelta: agentes -> Agustín ----------
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d && d.update_id !== undefined) return recibirTelegram_(e, d); // aviso instantáneo de Telegram
    const de = String(d.from || '').toUpperCase().slice(0, 30);
    const texto = String(d.text || '').slice(0, 3900);
    if (!de || !texto) return salida_({ ok: false, error: 'faltan from o text' });
    avisar_(de + ': ' + texto);
    return salida_({ ok: true });
  } catch (err) {
    return salida_({ ok: false, error: String(err) });
  }
}

function avisar_(texto) {
  const chat = props_().getProperty('ALLOWED_CHAT_ID');
  if (!chat) throw new Error('todavía no hay chat de Agustín');
  tg_('sendMessage', { chat_id: chat, text: texto });
}

function salida_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function tg_(metodo, datos) {
  const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + props_().getProperty('TELEGRAM_TOKEN') + '/' + metodo, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(datos),
    muteHttpExceptions: true
  });
  const j = JSON.parse(r.getContentText());
  if (!j.ok) throw new Error('Telegram ' + metodo + ': ' + j.description);
  return j;
}
