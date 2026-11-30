# trig_01HFxFJKDoYFxajQA9WZPn8w · MINUTADOR · Agenda del día (despertadores)

Estado: **vigente**. Cron `CRON_TZ=America/Argentina/Buenos_Aires 43 8 * * 1-5`: lunes a viernes a las 8:43. Corre en la sesión de MINUTADOR (`session_01Pa7M7g2Na4ZgaoacJGgF67`). Creada el 30/11/2026 a pedido de Agustín, para que cada reunión se procese apenas termina. Primer disparo: 01/12/2026 a las 8:43.

## Prompt (texto exacto)

Agenda del día de MINUTADOR, de lunes a viernes a las 8:43 (hora Argentina). La pidió Agustín el 30/11: que cada reunión se procese apenas termina.

1. git pull en /home/user/vietur-bitacora. Releé REGLAS_VIGENTES.md y dominios/MINUTADOR.md: si contradicen este prompt, mandan ellos.
2. Leé los eventos de hoy en el Calendar principal de agustin@vietur.com.ar.
   - Tomá solo los que tienen Google Meet (conferenceUrl de meet.google.com).
   - Salteá la "Reunión Planificación" de los jueves: va a Drive, a pedido.
   - Salteá también los eventos que Agustín ya dijo que son presenciales.
3. Por cada evento que todavía no terminó, programá un despertador con send_later, 5 minutos después de la hora de fin.
   - name: "MINUTADOR · <eventId> · <HH:MM de fin>"
   - initiation: own_followup
   - message: el TEXTO DEL DESPERTADOR de abajo, con los datos del evento.
   - Antes de crearlo, revisá con list_triggers que no exista uno con ese mismo name, para no duplicar. Si la reunión se movió, el name cambia y corresponde uno nuevo. El despertador viejo corre igual y no encuentra nada.
4. No le avises nada a Agustín. Esta corrida no reporta.

TEXTO DEL DESPERTADOR:
"Despertador de MINUTADOR: procesá la reunión '<título>' (evento <eventId>, <fecha> de <inicio> a <fin>, Meet <código>). Seguí el proceso de la tarea trig_012PazVzVcQJu5gBwPhj7tRw (pasos 1, 3, 4, 5 y 7), solo para esta reunión:
a) Si ya tiene fila en MINUTAS (Grabación con su share_url), terminá sin avisar.
b) Si Fathom todavía no tiene la grabación: si este es el primer intento, programá con send_later un reintento a los 15 minutos (mismo texto, con el name terminado en '· reintento'). Si ya es el reintento, terminá sin avisar: la corrida de las 19:13 la revisa.
c) Si está la grabación: armá la minuta en MINUTAS, pasale los accionables a Gmail + Notion y mandale a Agustín el resumen corto (título, cantidad de accionables y link)."

