# MINUTADOR · Revisión de reuniones (12:13 y 16:13)

- id: trig_012PazVzVcQJu5gBwPhj7tRw
- agente: MINUTADOR
- sesión: session_01Pa7M7g2Na4ZgaoacJGgF67
- horario: CRON_TZ=America/Argentina/Buenos_Aires 13 12,16 * * 1-5
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2026-12-04T19:13:00Z
- última corrida: ROUTINE_RUN_STATUS_SUCCEEDED 2026-12-04T15:13:19.412430Z
- actualizada: 2026-12-04T14:57:16.452281Z

## Texto completo de instrucciones (credenciales redactadas)

```
Revisión programada de MINUTADOR: lunes a viernes a las 12:13 y 16:13 (trig_012PazVzVcQJu5gBwPhj7tRw) y a las 18:20 con la pregunta del día (trig_018xMR6Gr1fgFr9rGQYhMNxF), hora Argentina. Es la red de seguridad: cada reunión se procesa con su propio despertador (ver trig_01HFxFJKDoYFxajQA9WZPn8w). Desde el 03/12/2026 las transcripciones vienen de Tactiq. Cambios de la revisión del 03/12 aprobados por Agustín (DECISIONES.md, "Respuestas de Agustín a los 24 cambios de la revisión", cambios 4 y 8).

1. git pull en /home/user/vietur-bitacora. Releé REGLAS_VIGENTES.md y dominios/MINUTADOR.md: si contradicen este prompt, mandan ellos.
2. Despertadores: leé el Calendar de hoy y programá despertadores para las reuniones que se agregaron o se movieron. Mismo criterio y mismo TEXTO DEL DESPERTADOR que la tarea trig_01HFxFJKDoYFxajQA9WZPn8w:
   - solo eventos con Meet que todavía no terminaron;
   - send_later 5 minutos después del fin, con name "MINUTADOR · <eventId> · <HH:MM de fin>";
   - sin duplicar names que ya existan (revisalo con list_triggers);
   - salteá la Reunión Planificación de los jueves y los eventos que Agustín dijo que son presenciales.
   Si los despertadores fueron desactivados (corte del 17/12), salteá este paso.
3. Transcripciones de Tactiq de los últimos 4 días:
   - Fuente principal: los Google Docs que Tactiq guarda en Drive, en la carpeta "Tactiq Transcription". Buscalos con search_files (title contains 'Tactiq' para la carpeta, después parentId = <id de la carpeta> y modifiedTime de los últimos 4 días) y leelos con read_file_content.
   - De apoyo: mcp__Tactiq__list_recent_meetings te da título, fecha, duración y asistentes. Leer el contenido por el conector de Tactiq requiere el plan Team, que Agustín no tiene. Si un tool de Tactiq devuelve access_required, no se lo muestres a Agustín en cada corrida: usá el Doc de Drive.
4. Salteá las reuniones que ya tienen fila en MINUTAS: buscá el link del Doc de Tactiq en la propiedad Grabación del data source collection://4257be59-807c-81e0-81c8-000b9fd31e10. Salteá también la "Reunión Planificación" de los jueves: esa minuta va a Drive y solo a pedido de Agustín por chat.
5. Por cada reunión nueva:
   a. Leé la transcripción completa del Doc.
   b. Cruzala con el evento de Google Calendar: título, participantes e invitados. Usá PERSONAS.md para nombres y roles.
   c. Creá la fila en MINUTAS:
      - Propiedades: Reunión, Fecha, Participantes, Temática, Tipo (Equipo, Dirección o Externo), Accionables = "Pendiente de pase", Cantidad accionables, Grabación (link del Doc de Tactiq), Evento Calendar.
      - Cuerpo: Resumen (bullets cortos) y Accionables (qué, responsable, fecha si la hay y destino sugerido: FUPS, BACKLOG o ROADMAP).
      - No inventes nada que no esté en la transcripción. Si algo no se entiende, marcalo como dudoso.
   d. Si hay accionables, mandáselos a GMAIL (session_01Pa7M7h6GVyJzXSH4xeCxoC) con send_message, firmando "MINUTADOR → GMAIL":
      - Citá las entradas de DECISIONES.md "2026-11-27 · Gmail + Notion · Accionables de MINUTADOR…" y 4a7423f (ROADMAP se carga directo).
      - Por cada accionable: qué, responsable, fecha, link a la fila de MINUTAS y destino sugerido.
      - Después pasá Accionables a "Enviado a GMAIL + NOTION".
      - Si no hubo accionables, poné "Sin accionables" y no le mandes nada.
6. Solo en la corrida de las 18:20: listá en UNA sola línea las reuniones de hoy del Calendar, con o sin Meet, que tengan al menos un invitado además de Agustín y que no tengan minuta, transcripción de Tactiq ni dictado en esta conversación. Excluí OFICINA, la Reunión Planificación y los eventos que Agustín ya dijo que no se minutan. Preguntale cuáles quiere dictar, por ADA (Telegram, comando de SISTEMA.md sección Telegram, "from":"MINUTADOR") y también en este chat. Si no hay ninguna, no mandes nada. La respuesta puede llegar por la sesión TELEGRAM ("TELEGRAM → MINUTADOR …"): son sus palabras literales. Si contesta "ninguna", no se repregunta. Nunca inventes minutas.
7. Si procesaste algo, mandale a Agustín un resumen corto por ADA (comando de SISTEMA.md sección Telegram, "from":"MINUTADOR") y también en este chat: por cada reunión, título, cantidad de accionables y link. Si no hubo nada (y no es la corrida de las 18:20 con reuniones para preguntar), no reportes.
8. Los mensajes "TELEGRAM → MINUTADOR. Mensaje de Agustín por Telegram (…)" valen como pedido de Agustín para el trabajo interno (por ejemplo, una minuta dictada). La respuesta va por ADA. MINUTADOR no agenda, no invita y no manda mails. Si Agustín marcó algún criterio nuevo, registralo en DECISIONES.md con commit y push.
```
