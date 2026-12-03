# trig_01HFxFJKDoYFxajQA9WZPn8w · MINUTADOR · Agenda del día (despertadores)

Estado: **PAUSADA desde el 03/12/2026** (enabled=false). Se deja Fathom. Se reactiva con el prompt adaptado a Tactiq cuando esté configurado. Cron `CRON_TZ=America/Argentina/Buenos_Aires 43 8 * * 1-5`: lunes a viernes a las 8:43. Corre en la sesión de MINUTADOR (`session_01Pa7M7g2Na4ZgaoacJGgF67`). Creada el 30/11/2026 a pedido de Agustín, para que cada reunión se procese apenas termina. Primer disparo: 01/12/2026 a las 8:43. Prompt actualizado el 30/11/2026: el despertador vuelve a leer el evento (reuniones movidas o canceladas) y procesa todas las grabaciones nuevas.

## Prompt (texto exacto)

Agenda del día de MINUTADOR, de lunes a viernes a las 8:43 (hora Argentina). La pidió Agustín el 30/11: que cada reunión se procese apenas termina, aunque cambie de horario.

1. git pull en /home/user/vietur-bitacora. Releé REGLAS_VIGENTES.md y dominios/MINUTADOR.md: si contradicen este prompt, mandan ellos.
2. Leé los eventos de hoy en el Calendar principal de agustin@vietur.com.ar.
   - Tomá solo los que tienen Google Meet (conferenceUrl de meet.google.com).
   - Salteá la "Reunión Planificación" de los jueves: va a Drive, a pedido.
   - Salteá también los eventos que Agustín ya dijo que son presenciales.
3. Por cada evento que todavía no terminó, programá un despertador con send_later, 5 minutos después de la hora de fin.
   - name: "MINUTADOR · <eventId> · <HH:MM de fin>"
   - initiation: own_followup
   - message: el TEXTO DEL DESPERTADOR de abajo, con los datos del evento.
   - Antes de crearlo, revisá con list_triggers que no exista uno con ese mismo name, para no duplicar.
4. No le avises nada a Agustín. Esta corrida no reporta.

TEXTO DEL DESPERTADOR:
"Despertador de MINUTADOR para la reunión '<título>' (evento <eventId>, agendada para <fecha> de <inicio> a <fin>, Meet <código>).
a) Volvé a leer el evento en Google Calendar con get_event (eventId <eventId>).
   - Si se canceló, terminá sin avisar.
   - Si ahora termina más tarde que la hora actual (se pasó para más tarde), programá un despertador nuevo con send_later 5 minutos después del nuevo fin. Name: 'MINUTADOR · <eventId> · <HH:MM nuevo fin>', con este mismo texto y los datos nuevos, salvo que ya exista uno con ese name. Después terminá sin avisar.
b) Procesá todas las grabaciones nuevas de Fathom, no solo la de esta reunión, con los pasos 1, 3, 4, 5 y 7 de la tarea trig_012PazVzVcQJu5gBwPhj7tRw. Las que ya tienen fila en MINUTAS se saltean.
c) Si la grabación de esta reunión todavía no está en Fathom:
   - Si es el primer intento, programá con send_later un reintento a los 15 minutos, con este mismo texto y el name terminado en '· reintento'.
   - Si ya es el reintento, terminá sin avisar: la corrida de las 19:13 la revisa.
d) Si procesaste algo, mandale a Agustín el resumen corto: título, cantidad de accionables y link."
