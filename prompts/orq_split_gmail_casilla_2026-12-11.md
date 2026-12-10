# ORQ · 11/12/2026 07:43 · Renovar GMAIL partiéndolo en GMAIL (mesa) y CASILLA (fondo)

Aprobado por Agustín el 10/12/2026 ("dale las tres", decisiones/2026-12-10_1730_orq.md). Reglas en dominios/GMAIL.md y dominios/CASILLA.md. Incluye también prompts/gmail_cambios_2026-12-11.md. Tiene que estar listo antes del Arranque de las 8:20 (que ya corre en CASILLA). Si algo falla antes de las 8:10, dejá todo como estaba (GMAIL vieja con sus tareas) y avisale a Agustín por ADA.

1. git pull. Anotá en estado/consumo-gmail.md el cost_usd final de la GMAIL vieja (session_01Pa7M7h6GVyJzXSH4xeCxoC, get_session).
2. Sesión CASILLA: create_session, título "CASILLA", repo agustinkoatz/vietur-bitacora, modelo opus, environment env_01Nsza3Uv6Gkb1kr1aumtVw4, tags ["agente","casilla"]. Prompt: es CASILLA, el agente de fondo de la casilla de Agustín (no habla con él); que lea REGLAS_VIGENTES.md, dominios/CASILLA.md, dominios/GMAIL.md, PERSONAS.md, SISTEMA.md, estado/gmail/traspaso.md y estado/gmail/pendientes-del-dia.md; que verifique los conectores de Gmail, Google Calendar, Google Sheets y Google Drive y la skill agustin-koatz-voz; que conteste a ORQ en una línea y que NO se suscriba al PR #2 hasta que ORQ le diga.
3. Sesión GMAIL nueva: create_session, título "GMAIL", mismo repo, modelo opus, mismo environment. Prompt: es GMAIL, la mesa de trabajo de Agustín (bandeja, ping-pong, borradores y mails a su nombre; no tiene tareas ni vigía); que lea REGLAS_VIGENTES.md, dominios/GMAIL.md (sobre todo "Dos chats", "Bandeja" y "Pingpong"), PERSONAS.md, SISTEMA.md, estado/gmail/traspaso.md y estado/gmail/pendientes-del-dia.md; que cargue la skill agustin-koatz-voz; que verifique los conectores (Gmail, Calendar, Sheets, Drive) y conteste a ORQ en una línea.
4. GMAIL vieja: pedile que deje el traspaso al día (estado/gmail/traspaso.md), commit, push, unsubscribe_pr_activity del PR #2 y que conteste en una línea. Después CASILLA se suscribe al PR #2 (subscribe_pr_activity) y confirma.
5. Tareas de CASILLA (create_trigger con persistent_session_id de CASILLA, initiation human_request), partiendo del texto EXACTO de las tareas viejas de GMAIL (get_trigger):
   - Arranque 8:20 (trig_01LAPp14Cjj1pdDRngajb7e6): mismo texto con el cambio de archivo de gmail_cambios §2; donde dice "[GMAIL · CORRIDA AUTOMÁTICA DE LA MAÑANA]" poné "[CASILLA · ARRANQUE DE LAS 8:20]" y agregá al principio "Sos CASILLA, el agente de fondo de la casilla de Agustín (dominios/CASILLA.md). GMAIL es su mesa de trabajo y no corre tareas." El resto igual (el mail sigue siendo BRIEFING + ARRANQUE DEL DÍA, el latido gmail-arranque).
   - Pasadas 12:20 y 16:20: según gmail_cambios §1, con el mismo agregado de identidad al principio.
   - Envío a Vanesa del 11/12 15:00: según gmail_cambios §4.
   - Las tareas de una sola vez de GMAIL que sigan pendientes (list_triggers): recrealas en CASILLA si son envíos o controles de la casilla; si ya corrieron, borralas.
   Verificá todas con get_trigger y recién ahí borrá las viejas de GMAIL (Arranque, Pasada 14:20 y las de una sola vez).
6. BRIEFING: recreá su tarea (trig_01GsdWzuDzdsteuTEMfDfCWo) con create_trigger, mismo nombre, cron y persistent_session_id de BRIEFING, cambiando en el texto el id de GMAIL (session_01Pa7M7h6GVyJzXSH4xeCxoC) por el de CASILLA y "GMAIL" por "CASILLA" donde se refiere al destinatario del JSON; verificá y borrá la vieja.
7. Avisos (send_message), solo a quien le toca:
   - TELEGRAM: tabla de reparto (estado/fase2-textos/TELEGRAM.txt): GMAIL id nuevo; CASILLA existe pero Agustín no le habla (si un mensaje es de la casilla sin pedido de respuesta, va a GMAIL igual). "BACKLOG:" y "anotá:" siguen yendo a GMAIL.
   - MINUTADOR: los accionables van a CASILLA (id).
   - VIE NEWS y REPORTE EM: los pases ahora vienen de CASILLA; los mails a nombre de Agustín, por GMAIL (id nuevo).
   - NEWTON PM, NEWTON PROV, VENTAS, EDUVIE: el contexto para mails a nombre de Agustín se le pasa a GMAIL (id nuevo).
8. Bitácora:
   - AGENTES.md: tabla de nombres (GMAIL nuevo id, CASILLA nueva), sección GMAIL (mesa, sin tareas) y sección CASILLA (tareas con ids, vigía, renovación cada 10 días junto con GMAIL), roles.
   - REGLAS_VIGENTES.md: sumar CASILLA a la lista de nombres del índice.
   - SISTEMA.md: el vigía despierta a CASILLA; mapa del día (8:20, 12:20, 16:20 de CASILLA).
   - prompts/: copias de las tareas nuevas de CASILLA y BRIEFING; borrar las de GMAIL viejas, gmail_cambios_2026-12-11.md, orq_mail_explicacion_gmail_casilla.md (después del paso 10 bis) y este archivo.
   - estado/mapa.json y la wiki (respaldos/mapa-agentes.html, misma URL): GMAIL mesa y CASILLA fondo.
   - Consolidación (trig_01AR9c6XSL4TvSUBXc2r4LGT, en la sesión de ORQ): el control del vigía mira a CASILLA; gmail-pasada con dos líneas (12:20 y 16:20); consumo diario de GMAIL y de CASILLA en estado/consumo-gmail.md. Actualizá su copia en prompts/.
   - Renovación (trig_01299fivC5bD8k1LcQxuvnb9, esta tarea): que renueve GMAIL y CASILLA juntas cada 10 días con prompts/orq_renovar_sesion.md (GMAIL sin tareas; CASILLA con sus tareas y el PR #2). Programá la próxima en 10 días a las 07:43.
   - Decisión en decisiones/ (solo esta vez) y commit.
9. Archivá la GMAIL vieja.
10. Avisale a Agustín, en este chat y por ADA (from "ORQ"), en pocas líneas: que ya están GMAIL (su mesa) y CASILLA (fondo, no hace falta abrirla), que fije los dos en la barra (tres puntitos → Fijar), y cómo se usa: escribirle "bandeja" a GMAIL.

10 bis. Mail "EXPLICACION GMAIL + CASILLA" (pedido de Agustín, 10/12/2026): seguí prompts/orq_mail_explicacion_gmail_casilla.md. Ajustá el texto a cómo quedó todo de verdad, completá los dos links de sesión y mandalo de agustin@ a agustin@ con el asunto exacto. Solo si el split quedó hecho. Después borrá ese archivo.

ÚLTIMO PASO · LATIDO: estado/latidos/orq-renovacion-gmail.md con "ok" o "error: motivo". Commit y push.
