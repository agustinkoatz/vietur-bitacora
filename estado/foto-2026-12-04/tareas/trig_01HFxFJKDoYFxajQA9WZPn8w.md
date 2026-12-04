# MINUTADOR · Agenda del día (despertadores)

- id: trig_01HFxFJKDoYFxajQA9WZPn8w
- agente: MINUTADOR
- sesión: session_01Pa7M7g2Na4ZgaoacJGgF67
- horario: CRON_TZ=America/Argentina/Buenos_Aires 43 8 * * 1-5
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2026-12-07T11:43:00Z
- última corrida: ROUTINE_RUN_STATUS_SUCCEEDED 2026-12-04T11:43:21.165197Z
- actualizada: 2026-12-03T22:00:10.863276Z

## Texto completo de instrucciones (credenciales redactadas)

```
Agenda del día de MINUTADOR, de lunes a viernes a las 8:43 (hora Argentina). La pidió Agustín el 30/11: que cada reunión se procese apenas termina, aunque cambie de horario. Desde el 03/12/2026 las transcripciones vienen de Tactiq (Google Docs en la carpeta "Tactiq Transcription" de Drive).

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
b) Procesá todas las transcripciones nuevas de Tactiq, no solo la de esta reunión, igual que la tarea de revisión (trig_012PazVzVcQJu5gBwPhj7tRw): bitácora al día, transcripciones de Drive, saltear lo que ya está en MINUTAS, armar la minuta, pasar accionables a GMAIL y avisar a Agustín. No hagas su paso de despertadores ni la pregunta del día.
c) Si la transcripción de esta reunión todavía no está en Drive:
   - Si es el primer intento, programá con send_later un reintento a los 15 minutos, con este mismo texto y el name terminado en '· reintento'.
   - Si ya es el reintento, terminá sin avisar: la corrida de las 18:20 la revisa.
d) Si procesaste algo, mandale a Agustín el resumen corto (título, cantidad de accionables y link) por ADA (Telegram, comando de SISTEMA.md sección Telegram, "from":"MINUTADOR") y también en este chat."
```
