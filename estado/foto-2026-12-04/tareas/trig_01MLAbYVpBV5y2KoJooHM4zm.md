# MINUTADOR · dae3klv0q7ppg1tbd23k56hn7s · 16:45

- id: trig_01MLAbYVpBV5y2KoJooHM4zm
- agente: MINUTADOR
- sesión: session_01Pa7M7g2Na4ZgaoacJGgF67
- horario: una vez: 2026-12-04T19:50:00Z
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2026-12-04T19:50:00Z
- última corrida:  
- actualizada: 2026-12-04T11:44:23.494348Z

## Texto completo de instrucciones (credenciales redactadas)

```
Despertador de MINUTADOR para la reunión 'Dpto de Producto y Marketing (Nicolas Rad)' (evento dae3klv0q7ppg1tbd23k56hn7s, agendada para 04/12/2026 de 16:30 a 16:45, Meet rpw-mwvq-ngz).
a) Volvé a leer el evento en Google Calendar con get_event (eventId dae3klv0q7ppg1tbd23k56hn7s).
   - Si se canceló, terminá sin avisar.
   - Si ahora termina más tarde que la hora actual (se pasó para más tarde), programá un despertador nuevo con send_later 5 minutos después del nuevo fin. Name: 'MINUTADOR · dae3klv0q7ppg1tbd23k56hn7s · <HH:MM nuevo fin>', con este mismo texto y los datos nuevos, salvo que ya exista uno con ese name. Después terminá sin avisar.
b) Procesá todas las transcripciones nuevas de Tactiq, no solo la de esta reunión, igual que la tarea de revisión (trig_012PazVzVcQJu5gBwPhj7tRw): bitácora al día, transcripciones de Drive, saltear lo que ya está en MINUTAS, armar la minuta, pasar accionables a GMAIL y avisar a Agustín. No hagas su paso de despertadores ni la pregunta del día.
c) Si la transcripción de esta reunión todavía no está en Drive:
   - Si es el primer intento, programá con send_later un reintento a los 15 minutos, con este mismo texto y el name terminado en '· reintento'.
   - Si ya es el reintento, terminá sin avisar: la corrida de las 18:20 la revisa.
d) Si procesaste algo, mandale a Agustín el resumen corto (título, cantidad de accionables y link) por ADA (Telegram, comando de SISTEMA.md sección Telegram, "from":"MINUTADOR") y también en este chat.
```
