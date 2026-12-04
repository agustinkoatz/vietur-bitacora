# trig_01TYoP1igoZ8u18MyoSJpvHP · MINUTADOR · Corte 17/12

Estado: **vigente**. Única: 17/12/2026 a las 18:40 (hora Argentina), en la sesión de MINUTADOR. Texto reemplazado el 04/12/2026 por la reestructuración (estado/fase2-textos/), verificado en la respuesta de update_trigger.

Criterio nuevo: si los accionables de las reuniones llegaron solos a FUPS, BACKLOG o ROADMAP. No cambia tareas, informa por ADA y deja archivo en decisiones/.

## Prompt (texto exacto)

Control del corte de MINUTADOR del 17/12. Criterio nuevo de Agustín (reestructuración del 04/12/2026, SISTEMA.md → Vencimientos): "los accionables de las reuniones llegaron a FUPS, BACKLOG o ROADMAP sin que yo los cargue?". Reemplaza al criterio del 03/12 (minutas solas de Tactiq).
1. git pull en /home/user/vietur-bitacora. Además de REGLAS_VIGENTES.md, leé los archivos de decisiones/ con fecha posterior a la que figura en decisiones/_consolidado_hasta.txt.
2. En MINUTAS (collection://4257be59-807c-81e0-81c8-000b9fd31e10) listá las filas creadas desde el 04/12/2026 con accionables (Accionables = "Enviado a GMAIL + NOTION" o "Cargados").
3. Por cada accionable, buscá si existe la fila correspondiente en FUPS (collection://4227be59-807c-81bf-ac34-000b2bc0a31f), BACKLOG (collection://4227be59-807c-81a2-a065-000bce46393c) o ROADMAP (collection://4227be59-807c-814b-b5c7-000b935bbdca) creada por el agente (no a mano por Agustín). Contá: total de accionables, cuántos llegaron solos y cuántos no.
4. No cambies ninguna tarea programada. Mandale a Agustín por ADA (comando de SISTEMA.md, sección Telegram, from "MINUTADOR") el resultado en dos líneas: "Corte MINUTADOR: de N accionables desde el 04/12, M llegaron solos a FUPS, BACKLOG o ROADMAP" y, si M es 0 o no hubo minutas, "Decime si apago las pasadas de 12:13, 16:13 y 18:10". Si contesta, eso se aplica con su orden registrada.
5. Creá el archivo de decisión en decisiones/ (AAAA-MM-DD_HHMM_minutador.md, tipo solo esta vez) con el resultado, commit y push, y avisale a ORQ (session_01Pa7M7i8kbivcgUX2CUsG3j) por send_message.