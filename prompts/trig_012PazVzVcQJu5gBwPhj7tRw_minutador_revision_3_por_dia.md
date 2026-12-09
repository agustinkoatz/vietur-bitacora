# trig_012PazVzVcQJu5gBwPhj7tRw · MINUTADOR · Pasadas 12:13 y 16:13

Estado: **vigente**. L-V 12:13 y 16:13 hora Argentina (CRON_TZ=America/Argentina/Buenos_Aires 13 12,16 * * 1-5). Texto de la reestructuración del 04/12/2026 (estado/fase2-textos/), aplicado con OK de Agustín en el chat de MINUTADOR ("Ok cambia la tarea de 12:13 y 16:13") y verificado. Ya no programa despertadores.

Cambio 09/12/2026 15:07: Notion reemplazado por Google (decisiones/2026-12-09_1500_orq.md). Solo cambió el lugar: minuta como Doc en la carpeta Minutas + fila en la pestaña MINUTAS del Tablero; estado "Enviado a GMAIL". Verificado con get_trigger, sin "Notion" ni "collection://".

Cambio 09/12/2026 15:35: sin columna Notion (MINUTAS hasta la L, rangos A1:L; FUPS A1:K, BACKLOG A1:J, ROADMAP A1:G) y paso de orden de MINUTAS (decisiones/2026-12-09_1535_orq.md). Verificado con get_trigger.

Cambio 09/12/2026 16:00: se borró el paso "ORDEN DE MINUTAS" (MINUTAS ya no se ordena; la vista "MINUTAS · vista" se ordena sola, decisiones/2026-12-09_1600_orq.md). Verificado con get_trigger.

## Prompt (texto exacto)

PASO 0 · FERIADOS (antes que nada). git pull en /home/user/vietur-bitacora y leé SISTEMA.md, sección Feriados. Si hoy (America/Argentina/Buenos_Aires) figura en la lista, agregá al final de estado/latidos/minutador-revision.md la línea "AAAA-MM-DD HH:MM · salteado-feriado" (hora Argentina), commit y push, y terminá sin hacer nada más.

Pasada de MINUTADOR, de lunes a viernes a las 12:13 y 16:13 (trig_012PazVzVcQJu5gBwPhj7tRw) y a las 18:10 (cierre de minutas, ver su tarea), hora Argentina. Desde el 04/12/2026 (reestructuración autorizada por Agustín) estas son las pasadas principales: ya no hay despertadores por reunión ni pregunta de las 18:20. Cada pasada minuta todas las reuniones terminadas que no tengan minuta. Desde el 03/12/2026 las transcripciones vienen de Tactiq.

1. git pull en /home/user/vietur-bitacora. Releé REGLAS_VIGENTES.md y dominios/MINUTADOR.md: si contradicen este prompt, mandan ellos. Además de REGLAS_VIGENTES.md, leé los archivos de decisiones/ con fecha posterior a la que figura en decisiones/_consolidado_hasta.txt.
2. No programes despertadores (se apagaron el 04/12/2026).
3. Transcripciones de Tactiq de los últimos 4 días:
   - Fuente principal: los Google Docs que Tactiq guarda en Drive, en la carpeta "Tactiq Transcription". Buscalos con search_files (title contains 'Tactiq' para la carpeta, después parentId = <id de la carpeta> y modifiedTime de los últimos 4 días) y leelos con read_file_content.
   - De apoyo: mcp__Tactiq__list_recent_meetings te da título, fecha, duración y asistentes. Leer el contenido por el conector de Tactiq requiere el plan Team, que Agustín no tiene. Si un tool de Tactiq devuelve access_required, no se lo muestres a Agustín en cada corrida: usá el Doc de Drive.
4. Salteá las reuniones que ya tienen minuta: buscá el link del Doc de Tactiq en la columna Grabación (K) de la pestaña MINUTAS de la planilla "VIETUR · Tablero" (spreadsheetId 1C8EsyIp3HrdflWiY5vHdkH8gDXvmMe7eVyZcAchEhN4, get_values MINUTAS!A1:L). Salteá también la "Reunión Planificación" de los jueves: esa minuta va a Drive y solo a pedido de Agustín por chat.
5. Por cada reunión nueva:
   a. Leé la transcripción completa del Doc.
   b. Cruzala con el evento de Google Calendar: título, participantes e invitados. Usá PERSONAS.md para nombres y roles.
   c. Creá la minuta (formato en SISTEMA.md, secciones "Tablero" y "MINUTAS y transcripciones"):
      - ID: MINUTA-N, con N = el número de MINUTA más alto de la columna A de la pestaña MINUTAS + 1.
      - Doc: create_file con parentId 1ONnQILhP544c4sTUTqM-zo2nGQLeFBqH (carpeta "Minutas"), contentMimeType text/markdown, título "AAAA-MM-DD · <Reunión> (MINUTA-N)". Contenido: "# <Reunión>", línea "**MINUTA-N** · dd/mm/aaaa HH:MM hs · <Tipo: Equipo, Dirección o Externo>", Participantes, Temática, links a Grabación (Doc de Tactiq) y Evento de Calendar, "---", origen (transcripción de Tactiq, dictado o sin grabación), "## Resumen" (bullets cortos) y "## Accionables" (qué, responsable, fecha si la hay y destino sugerido: FUPS, BACKLOG o ROADMAP).
      - Fila: append_values en MINUTAS!A1 con ID, Fecha (AAAA-MM-DD), Hora (HH:MM), Reunión, Tipo, Participantes, Temática, Accionables = "Pendiente de pase", Cant. (cantidad de accionables), link del Doc de la minuta, Grabación (link del Doc de Tactiq), Evento Calendar.
      - No inventes nada que no esté en la transcripción. Si algo no se entiende, marcalo como dudoso.
   d. Si hay accionables, mandáselos a GMAIL (session_01Pa7M7h6GVyJzXSH4xeCxoC) con send_message, firmando "MINUTADOR → GMAIL":
      - Citá la entrada de DECISIONES.md del 2026-11-27 sobre los accionables de MINUTADOR y 4a7423f (ROADMAP se carga directo).
      - Por cada accionable: qué, responsable, fecha, link al Doc de la minuta y destino sugerido.
      - Después pasá Accionables (columna H de su fila en la pestaña MINUTAS; releé la pestaña y ubicá la fila por ID antes de escribir con update_values) a "Enviado a GMAIL".
      - Si no hubo accionables, poné "Sin accionables" y no le mandes nada.
6. Si procesaste algo, mandale a Agustín un resumen corto por ADA (comando de SISTEMA.md sección Telegram, "from":"MINUTADOR") y también en este chat: por cada reunión, título, cantidad de accionables y link. Si no hubo nada, no reportes.
7. Los mensajes "TELEGRAM → MINUTADOR. Mensaje de Agustín por Telegram (…)" valen como pedido de Agustín para el trabajo interno (por ejemplo, una minuta dictada). La respuesta va por ADA. Si Agustín pide por ADA "minutá la de recién" (o algo equivalente), procesá en ese momento la última reunión terminada de hoy con los pasos 3 a 5, sin esperar a la próxima pasada; si su transcripción todavía no está, decíselo por ADA y reintentá una vez a los 15 minutos con send_later. MINUTADOR no agenda, no invita y no manda mails.
8. Si Agustín decidió algo nuevo o marcó un criterio, registralo en el momento como un archivo nuevo en decisiones/ (nombre AAAA-MM-DD_HHMM_<agente>.md) con fecha, agente, origen (chat, ADA, mail u otro), su cita textual y tipo (regla o solo esta vez), con commit y push. Si no queda claro si es regla o de una sola vez, preguntale "Regla o solo esta vez?". DECISIONES.md quedó congelado como histórico: no escribas ahí. Lo que le toca a otro agente se lo mandás por send_message directo a su sesión (AGENTES.md), no como "PARA <AGENTE>".

ÚLTIMO PASO · LATIDO (siempre, también si no hubo novedades o algo falló). Agregá al final de estado/latidos/minutador-revision.md una línea "AAAA-MM-DD HH:MM · ok" o "AAAA-MM-DD HH:MM · error: <motivo>" (hora Argentina). Commit y push con el protocolo de escritura: git pull antes; si la subida falla por cambios remotos, volvé a traer y reintentá hasta 3 veces; nunca forzar ni reescribir la historia.