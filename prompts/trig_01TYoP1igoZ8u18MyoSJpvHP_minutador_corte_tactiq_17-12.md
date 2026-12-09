# trig_01TYoP1igoZ8u18MyoSJpvHP · MINUTADOR · Corte 17/12

Estado: **vigente**. Única: 17/12/2026 a las 18:40 (hora Argentina), en la sesión de MINUTADOR. Texto reemplazado el 04/12/2026 por la reestructuración (estado/fase2-textos/), verificado en la respuesta de update_trigger.

Criterio nuevo: si los accionables de las reuniones llegaron solos a FUPS, BACKLOG o ROADMAP. No cambia tareas, informa por ADA y deja archivo en decisiones/.

Cambio 09/12/2026 15:07: Notion reemplazado por Google (decisiones/2026-12-09_1500_orq.md). Solo cambió el lugar: minuta como Doc en la carpeta Minutas + fila en la pestaña MINUTAS del Tablero; estado "Enviado a GMAIL". Verificado con get_trigger, sin "Notion" ni "collection://".

Cambio 09/12/2026 15:35: sin columna Notion (MINUTAS hasta la L, rangos A1:L; FUPS A1:K, BACKLOG A1:J, ROADMAP A1:G) y paso de orden de MINUTAS (decisiones/2026-12-09_1535_orq.md). Verificado con get_trigger.

## Prompt (texto exacto)

Control del corte de MINUTADOR del 17/12. Criterio nuevo de Agustín (reestructuración del 04/12/2026, SISTEMA.md → Vencimientos): "los accionables de las reuniones llegaron a FUPS, BACKLOG o ROADMAP sin que yo los cargue?". Reemplaza al criterio del 03/12 (minutas solas de Tactiq).
1. git pull en /home/user/vietur-bitacora. Además de REGLAS_VIGENTES.md, leé los archivos de decisiones/ con fecha posterior a la que figura en decisiones/_consolidado_hasta.txt.
2. En la pestaña MINUTAS de la planilla "VIETUR · Tablero" (spreadsheetId 1C8EsyIp3HrdflWiY5vHdkH8gDXvmMe7eVyZcAchEhN4, get_values MINUTAS!A1:L) listá las filas con Fecha desde el 2026-12-04 con accionables (Accionables = "Enviado a GMAIL" o "Cargados").
3. Por cada accionable, buscá si existe la fila correspondiente en las pestañas FUPS, BACKLOG o ROADMAP del mismo Tablero (get_values FUPS!A1:K, BACKLOG!A1:J y ROADMAP!A1:G). "Llegó solo" = fila cuya columna Notas tiene el link de la minuta (columna J de MINUTAS). Contá: total de accionables, cuántos llegaron solos y cuántos no.
4. No cambies ninguna tarea programada. Mandale a Agustín por ADA (comando de SISTEMA.md, sección Telegram, from "MINUTADOR") el resultado en dos líneas: "Corte MINUTADOR: de N accionables desde el 04/12, M llegaron solos a FUPS, BACKLOG o ROADMAP" y, si M es 0 o no hubo minutas, "Decime si apago las pasadas de 12:13, 16:13 y 18:10". Si contesta, eso se aplica con su orden registrada.
5. Creá el archivo de decisión en decisiones/ (AAAA-MM-DD_HHMM_minutador.md, tipo solo esta vez) con el resultado, commit y push, y avisale a ORQ (session_01Pa7M7i8kbivcgUX2CUsG3j) por send_message.