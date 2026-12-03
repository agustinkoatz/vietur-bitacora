# trig_012PazVzVcQJu5gBwPhj7tRw · MINUTADOR · Revisión de reuniones (3 por día)

Estado: **PAUSADA desde el 03/12/2026** (enabled=false). Se deja Fathom. Se reactiva con el prompt adaptado a Tactiq cuando esté configurado. Cron `CRON_TZ=America/Argentina/Buenos_Aires 13 12,16,19 * * 1-5`: lunes a viernes a las 12:13, 16:13 y 19:13. Dispara en la sesión de MINUTADOR (`session_01Pa7M7g2Na4ZgaoacJGgF67`). Creada el 27/11/2026 a pedido de Agustín, vía ORQ (DECISIONES.md, commit 00a3748). Primer disparo: 27/11/2026 a las 19:13.

## Prompt (texto exacto)

Revisión programada de MINUTADOR: lunes a viernes a las 12:13, 16:13 y 19:13, hora Argentina. La decidió Agustín (DECISIONES.md, commit 00a3748). Desde el 30/11 es la red de seguridad: cada reunión se procesa con su propio despertador (ver trig_01HFxFJKDoYFxajQA9WZPn8w).

1. git pull en /home/user/vietur-bitacora. Releé REGLAS_VIGENTES.md y dominios/MINUTADOR.md: si contradicen este prompt, mandan ellos.
2. Despertadores: leé el Calendar de hoy y programá despertadores para las reuniones que se agregaron o se movieron. Mismo criterio y mismo TEXTO DEL DESPERTADOR que la tarea trig_01HFxFJKDoYFxajQA9WZPn8w:
   - solo eventos con Meet que todavía no terminaron;
   - send_later 5 minutos después del fin, con name "MINUTADOR · <eventId> · <HH:MM de fin>";
   - sin duplicar names que ya existan (revisalo con list_triggers);
   - salteá la Reunión Planificación de los jueves y los eventos que Agustín dijo que son presenciales.
3. Fathom: GET https://api.fathom.ai/external/v1/meetings con header X-Api-Key: proxy-injected (el proxy pone la clave real). Traé las reuniones grabadas de los últimos 4 días y paginá con next_cursor.
4. Salteá las reuniones que ya tienen fila en MINUTAS: buscá su share_url en la propiedad Grabación del data source collection://4257be59-807c-81e0-81c8-000b9fd31e10. Salteá también la "Reunión Planificación" de los jueves: esa minuta va a Drive y solo a pedido de Agustín por chat.
5. Por cada reunión nueva:
   a. Traé la transcripción (include_transcript=true o el endpoint /recordings/<id>/transcript).
   b. Cruzala con el evento de Google Calendar: título, participantes e invitados. Usá PERSONAS.md para nombres y roles.
   c. Creá la fila en MINUTAS:
      - Propiedades: Reunión, Fecha, Participantes, Temática, Tipo (Equipo, Dirección o Externo), Accionables = "Pendiente de pase", Cantidad accionables, Grabación (share_url), Evento Calendar.
      - Cuerpo: Resumen (bullets cortos) y Accionables (qué, responsable, fecha si la hay y destino sugerido: FUPS, BACKLOG o ROADMAP).
      - No inventes nada que no esté en la transcripción. Si algo no se entiende, marcalo como dudoso.
   d. Si hay accionables, mandáselos a Gmail + Notion (session_01Pa7M7gUAcBbeZbqXmQUbpR) con send_message:
      - Citá las entradas de DECISIONES.md "2026-11-27 · Gmail + Notion · Accionables de MINUTADOR…" y 4a7423f (ROADMAP se carga directo).
      - Por cada accionable: qué, responsable, fecha, link a la fila de MINUTAS y destino sugerido.
      - Después pasá Accionables a "Enviado a GMAIL + NOTION".
      - Si no hubo accionables, poné "Sin accionables" y no le mandes nada.
6. Solo en la corrida de las 19:13: si alguna reunión de hoy con Meet ya terminó y no tiene grabación en Fathom, no inventes minuta. Mencionásela a Agustín en una línea, una sola vez por reunión (fijate en esta conversación si ya se la mencionaste), y preguntale si fue presencial. Los eventos sin Meet no se toman.
7. Si procesaste algo, mandale a Agustín un resumen corto: por cada reunión, título, cantidad de accionables y link. Si no hubo nada, no reportes.
8. Nada de mails, invitaciones ni eventos. Si Agustín marcó algún criterio nuevo, registralo en DECISIONES.md con commit y push.
