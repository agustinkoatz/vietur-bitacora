# Control de corte VIE NEWS 18/12

- id: trig_01XR3ywVRJyag9YSEX5xYfa9
- agente: VIE NEWS
- sesión: session_01Pa7M7gLunZMuKat5FFgVVh
- horario: una vez: 2026-12-18T22:00:00Z
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2026-12-18T22:00:00Z
- última corrida:  
- actualizada: 2026-12-03T22:45:51.742234Z

## Texto completo de instrucciones (credenciales redactadas)

```
[Control de corte VIE NEWS · 18/12 19:00 ART] Cambio 5 aprobado por Agustín (DECISIONES.md, entrada "2026-12-03 · ORQ · Respuestas de Agustín a los 24 cambios de la revisión"): si al 18/12 la revisión no aportó nada, se pausa; si aportó, sigue. Pasos: 1) git pull en /home/user/vietur-bitacora (clonala desde https://github.com/agustinkoatz/vietur-bitacora si no existe). 2) Fijate si desde el 03/12 hubo al menos una entrega con análisis y cambios recomendados ("VIE NEWS – edición ..." en esta sesión, o mensajes de producto@, producto1@ o producto2@ con la etiqueta "VIE NEWS-revisado" que traían textos). 3a) Si NO hubo: desactivá trig_01NhZnKRN4cFdnCydfV7BBQH (update_trigger enabled=false), verificá con get_trigger y avisale a Agustín por el bot ADA de Telegram (comando en SISTEMA.md, sección Telegram, from "VIE NEWS") y además, siempre, con una push corta de respaldo (salvo que DECISIONES.md diga que las push ya se apagaron). Si no llegaron textos, el texto es "VIE NEWS en pausa: no hubo textos para revisar desde el 03/12". Si llegaron pero salieron todos "OK, sin cambios", decilo así. Agregá al final de DECISIONES.md "2026-12-18 · VIE NEWS · Tarea pausada por el corte del 18/12 ... · revisión del sistema · Agustín", actualizá el Estado en prompts/trig_01NhZnKRN4cFdnCydfV7BBQH_vie_news.md, commit y push, y avisale a ORQ (session_01Pa7M7i8kbivcgUX2CUsG3j). 3b) Si hubo al menos una: no toques la tarea, agregá la entrada "2026-12-18 · VIE NEWS · Corte del 18/12: sigue activa, aportó en ..." en DECISIONES.md, commit y push.
```
