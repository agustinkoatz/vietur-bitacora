/**
 * TELEGRAM · puente entre el bot ADA (@ada_adola_bot) y los agentes de Agustín.
 * Corre en Google Apps Script con la cuenta agustin@vietur.com.ar.
 *
 * Ida (Agustín -> agentes): cada 1 minuto lee los mensajes nuevos del bot. Si es audio, lo transcribe
 * con Gemini. Deja el mensaje como comentario de revisión en el PR buzón de GitHub (vietur-bitacora #1), que
 * despierta a la sesión TELEGRAM.
 * Vuelta (agentes -> Agustín): doPost recibe {"from":"AGENTE","text":"..."} y lo manda al chat de Agustín.
 *
 * Propiedades del script (Configuración del proyecto > Propiedades del script). Las carga Agustín:
 *   TELEGRAM_TOKEN  clave del bot (BotFather)
 *   GEMINI_KEY      clave de Gemini (aistudio.google.com)
 *   GITHUB_TOKEN    token de GitHub con permiso solo sobre vietur-bitacora
 * Se completan solas:
 *   ALLOWED_CHAT_ID chat de Agustín (se fija con el primer mensaje)
 *   LAST_UPDATE_ID  último mensaje procesado
 *   PENDIENTES      mensajes que fallaron y se reintentan cada minuto (hasta 5 veces)
 */

const REPO = 'agustinkoatz/vietur-bitacora';
const PR_BUZON = 1;
// Modelos de respaldo si no se puede leer la lista de Gemini. Si uno está saturado o no existe, prueba el siguiente.
const GEMINI_RESPALDO = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-pro-latest'];
const MAX_INTENTOS = 5; // corridas (1 por minuto) que reintenta un mensaje que falló

function props_() { return PropertiesService.getScriptProperties(); }

// ---------- Instalación: correr UNA vez a mano ----------
function instalar() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('revisar').timeBased().everyMinutes(1).create();
  // Por si el bot tenía un webhook viejo, que no tape getUpdates.
  tg_('deleteWebhook', {});
  Logger.log('Listo: revisa el bot cada 1 minuto.');
}

// ---------- Ida: Telegram -> GitHub ----------
function revisar() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const p = props_();
    const inicio = Date.now();
    // 1) Los mensajes nuevos se anotan en la cola ANTES de procesarlos: si algo se corta, no se pierden.
    let cola = JSON.parse(p.getProperty('PENDIENTES') || '[]');
    const last = Number(p.getProperty('LAST_UPDATE_ID') || 0);
    const res = tg_('getUpdates', { offset: last + 1, timeout: 0, allowed_updates: ['message'] });
    (res.result || []).forEach(u => { if (u.message) cola.push({ m: u.message, n: 0 }); });
    if (res.result && res.result.length) {
      p.setProperty('PENDIENTES', JSON.stringify(cola));
      p.setProperty('LAST_UPDATE_ID', String(res.result[res.result.length - 1].update_id));
    }
    // 2) Procesa la cola en orden, con tope de tiempo (el resto queda para el minuto siguiente).
    while (cola.length && Date.now() - inicio < 200000) {
      const x = cola[0];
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
  } finally {
    lock.releaseLock();
  }
}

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

  const fecha = Utilities.formatDate(new Date(m.date * 1000), 'America/Argentina/Buenos_Aires', 'dd/MM/yyyy HH:mm');
  let cuerpo = 'ORIGEN: telegram-agustin\nTIPO: ' + tipo + '\nFECHA: ' + fecha + '\n';
  if (m.reply_to_message && m.reply_to_message.text) {
    cuerpo += 'EN RESPUESTA A: ' + m.reply_to_message.text.slice(0, 1500) + '\n';
  }
  cuerpo += 'MENSAJE:\n' + texto;

  // Comentario de revisión (los comentarios comunes no despiertan a la sesión; probado 03/12/2026).
  const r = UrlFetchApp.fetch('https://api.github.com/repos/' + REPO + '/pulls/' + PR_BUZON + '/reviews', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + p.getProperty('GITHUB_TOKEN'), Accept: 'application/vnd.github+json' },
    payload: JSON.stringify({ body: cuerpo, event: 'COMMENT' }),
    muteHttpExceptions: true
  });
  if (r.getResponseCode() >= 300) throw new Error('GitHub ' + r.getResponseCode());
  if (audio) tg_('sendMessage', { chat_id: permitido, text: 'TELEGRAM: entendí esto\n«' + texto + '»' });
}

function transcribir_(fileId, mime) {
  const f = tg_('getFile', { file_id: fileId });
  const url = 'https://api.telegram.org/file/bot' + props_().getProperty('TELEGRAM_TOKEN') + '/' + f.result.file_path;
  const blob = UrlFetchApp.fetch(url).getBlob();
  const body = {
    contents: [{ parts: [
      { text: 'Transcribí este audio en español rioplatense, palabra por palabra, sin resumir ni agregar nada. Devolvé solo el texto.' },
      { inline_data: { mime_type: mime.split(';')[0], data: Utilities.base64Encode(blob.getBytes()) } }
    ] }]
  };
  let ultimo = '';
  const modelos = modelos_();
  const inicio = Date.now();
  for (let i = 0; i < modelos.length; i++) {
    if (Date.now() - inicio > 120000) { ultimo += ', Gemini muy lento'; break; } // máx. 2 minutos por intento
    const modelo = modelos[i];
    const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modelo + ':generateContent', {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-goog-api-key': props_().getProperty('GEMINI_KEY') },
      payload: JSON.stringify(body),
      muteHttpExceptions: true
    });
    const code = r.getResponseCode();
    if (code < 300) {
      const j = JSON.parse(r.getContentText());
      const t = ((j.candidates && j.candidates[0].content && j.candidates[0].content.parts) || []).map(x => x.text || '').join('').trim();
      if (t) return t;
      ultimo = modelo + ' sin texto';
    } else {
      ultimo = modelo + ' ' + code;
      if (code === 400 || code === 401 || code === 403) break; // clave o pedido mal: no sirve seguir
    }
    Utilities.sleep(2000);
  }
  throw new Error('Gemini ' + ultimo);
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
  Logger.log(modelos_().join(', '));
}

// ---------- Vuelta: agentes -> Agustín ----------
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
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
