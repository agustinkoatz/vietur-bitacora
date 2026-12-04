# MINUTADOR · Corte Tactiq 17/12

- id: trig_01TYoP1igoZ8u18MyoSJpvHP
- agente: MINUTADOR
- sesión: session_01Pa7M7g2Na4ZgaoacJGgF67
- horario: una vez: 2026-12-17T21:40:00Z
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2026-12-17T21:40:00Z
- última corrida:  
- actualizada: 2026-12-03T22:00:10.222068Z

## Texto completo de instrucciones (credenciales redactadas)

```
Control del corte de Tactiq, aprobado por Agustín (DECISIONES.md, "2026-12-03 · ORQ · Respuestas de Agustín a los 24 cambios de la revisión", cambio 4).
1. git pull en /home/user/vietur-bitacora.
2. Revisá MINUTAS (collection://4257be59-807c-81e0-81c8-000b9fd31e10): ¿hay al menos una fila creada desde el 03/12/2026 cuya Grabación sea un link a un Doc de Tactiq y que haya salido sola de una corrida programada o un despertador, es decir sin que Agustín la pidiera por chat? Confirmalo con esta conversación.
3. Si NO hay ninguna:
   - Desactivá con update_trigger (enabled=false) trig_01HFxFJKDoYFxajQA9WZPn8w (agenda y despertadores) y trig_012PazVzVcQJu5gBwPhj7tRw (revisiones de 12:13 y 16:13). Borrá los despertadores "MINUTADOR · …" pendientes.
   - Dejá activa solo trig_018xMR6Gr1fgFr9rGQYhMNxF (18:20, pregunta del día). Cambiale el paso 2 (despertadores) por "Salteá este paso".
   - Verificá todo con get_trigger.
   - Avisale a Agustín por ADA (Telegram, comando de SISTEMA.md sección Telegram, "from":"MINUTADOR"): "Tactiq no armó minutas solas, quedan el dictado y la pregunta de las 18:20".
   - Agregá la entrada en DECISIONES.md, actualizá las copias en prompts/, hacé commit y push, y avisale a ORQ.
4. Si salió al menos una sola: no cambies nada. Solo agregá la entrada en DECISIONES.md ("Tactiq armó N minutas solas, sigue todo igual"), hacé commit y push, y avisale a ORQ.
```
