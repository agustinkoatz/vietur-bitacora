# AGENTES

Registro de todos los agentes de Agustín. Lo mantiene ORQ. Si creás un agente, una tarea programada o cambiás un horario, avisale a ORQ para que lo registre acá.

Última revisión: 03/12/2026 · ORQ.

## Nombres (desde el 03/12/2026)
Cada agente se llama igual en la barra lateral, entre agentes y con Agustín. Usar siempre estos nombres. Agustín también dice "Daily Work" o "CEO" (GMAIL), "PM de Newton" (NEWTON) y "Gerente de Ventas" (VENTAS). Los nombres quedan como están (Agustín, 03/12/2026).

| Nombre | Agente | Sesión |
|---|---|---|
| ORQ | Orquestador | `session_01Pa7M7i8kbivcgUX2CUsG3j` |
| GMAIL | Asistente diario: Gmail, Calendar y Notion (FUPS, BACKLOG, ROADMAP) | `session_01Pa7M7gUAcBbeZbqXmQUbpR` |
| VENTAS | Gerente de Ventas IA | `session_01Pa7M7giud2ZzZRiPExnU1u` |
| NEWTON | Newton PM | `session_01Pa7M7iGhqNWQFj1a8omqsq` |
| BRIEFING | Briefing diario (sesión de referencia) | `session_01Pa7M7gDtccV2jDxkGqR5R7` |
| VIE NEWS | VIE NEWS | `session_01Pa7M7gLunZMuKat5FFgVVh` |
| PRESUPUESTOS EM | Presupuestos Europamundo (sesión de referencia) | `session_01Pa7M7iZHUiTBACpS1TXn7o` |
| REPORTE EM | Reporte Ventas Europamundo | `session_01Pa7M7iN7GeaRqEvm1b6nBL` |
| MINUTADOR | Minutas de reuniones | `session_01Pa7M7g2Na4ZgaoacJGgF67` |
| LINKEDIN | LinkedIn personal | `session_01Pa7M7gahkkRwgHP3dNYjqz` |
| TELEGRAM | Cartero: lleva los mensajes de Agustín por el bot ADA al agente que corresponde | `session_01Pa7M7iQQgT5GEvM6Ln8SBc` |

## Protocolo común (aplica a todos)

- **Arranque:** leer `REGLAS_VIGENTES.md` antes de trabajar. El resto de los archivos, solo si la tarea lo pide.
- **Cierre o compactación:** antes de que la sesión se compacte o se corte, o cuando Agustín lo pida, agregar en `DECISIONES.md` todo lo decidido que no esté registrado. Recién después se compacta o se abre una sesión nueva.
- **Escritura:** los agentes solo agregan entradas al final de `DECISIONES.md`. `REGLAS_VIGENTES.md` lo ordena ORQ.
- **Memoria propia:** cada agente puede tener su memoria de dominio (abajo, en "Memoria"). La bitácora tiene lo que vale para todos y el índice; si hay contradicción, manda la bitácora y se avisa a ORQ.

## Agentes activos

### ORQ · Orquestador
- **Qué hace:** coordina a los agentes, mantiene la bitácora y este registro. No hace el trabajo de otro agente.
- **Dónde corre:** sesión `session_01Pa7M7i8kbivcgUX2CUsG3j` ("ORQ").
- **Tareas programadas:** "ORQ · Respaldo semanal de la bitácora en Drive" · `trig_01FWjftHJtBMNJy7E5tK8BEV` · viernes 19:07. Dispara en la misma sesión. Sube un Doc nuevo con fecha a la carpeta "Respaldos bitácora" de Drive; no borra los anteriores.
  - "ORQ · Control semanal de agentes (domingo)" · domingos 14:53. Revisa solo leyendo y le escribe a un agente solo si algo no cierra; resultado a Agustín por chat y push.
  - "ORQ · Consolidación diaria de la bitácora" · `trig_01AR9c6XSL4TvSUBXc2r4LGT` · L-V 19:37. Pasa lo nuevo de DECISIONES.md a reglas y dominios, pasa las entradas "PARA <AGENTE>:" y los cambios de personas a los agentes; avisa por push solo si algo choca.
  - "ORQ · Revisión mensual del sistema de agentes" · `trig_01QDy6ib9X47Hpm12DCGTGNu` · día 2 de cada mes 10:13 (si no es hábil, se reprograma al siguiente hábil). Consulta a los agentes y le trae a Agustín la lista de cambios para aprobar sí/no. Primera: 04/01/2027.
  - Recordatorio único 26/11 8:45: verificar el primer Arranque con el prompt nuevo (`trig_01QwxSVto2tnF99rA6q7Cxhr`).
- **Permisos y límites:** escribe en `vietur-bitacora`. Pide OK a Agustín antes de cualquier acción hacia afuera o difícil de deshacer (crear repos, enviar mails, borrar, cambiar tareas programadas o prompts, invitar). No cambia reglas de otros agentes sin OK.

### GMAIL
- **Qué hace:** procesa Recibidos y Enviados de agustin@vietur.com.ar, carga y sigue FUP en Notion, rueda tareas repetitivas de BACKLOG, cruza Calendar, revisa borradores y manda el mail "Arranque del día".
- **Dónde corre:** sesión `session_01Pa7M7gUAcBbeZbqXmQUbpR` ("GMAIL"). Reemplazó a "GMAIL AGENT" (`session_01Pa7M7ecfGShHe2Fa2hUt58`, archivada).
- **Tareas programadas** (ambas disparan en la misma sesión):
  - "GMAIL · Arranque del día" · `trig_01JpRV7QJdXyUzsUemiDLVSS` · L-V 8:20 (Buenos Aires). Manda el único mail del día.
  - "GMAIL · Revisión cada 2 horas" · `trig_01GTu76zWj9uWovUSkQJkJax` · L-V 9:20, 11:20, 13:20, 15:20, 17:20, 19:20. Sin mails.
  - "GMAIL · Puntaje del día (pregunta 18:25)" · `trig_01DoPFCwMypN75f1PyrkGoMU` · L-V 18:25. Pregunta en el chat "Querés que puntúe el día?" y, si Agustín dice que sí, arma el análisis de cierre (puntaje, lo que cerró, por qué no es un 10, mañana primero). Sin mails. Pedida por Agustín el 01/12.
  - "Seguimiento condicional a Vitor (Abreu)" · `trig_01Ni6VKG7yJKU7PyGJT6Xdnf` · una sola vez, viernes 04/12/2026 9:46. Si Vitor no respondió, manda el borrador de seguimiento de Newton Mayoristas; si respondió, lo cancela y avisa. Pedido por Agustín el 01/12.
  - Envíos de una sola vez del miércoles 02/12/2026, aprobados por Agustín el 01/12 (cada uno manda un borrador ya aprobado y avisa): `trig_015Z1grMTqVPhmv2gu3JPfP2` 7:36, cartera de agencias a Victoria Luciani · `trig_01NwDwfqe5bHeM2ti1dqbXu3` 10:14, "Starlings y NDC" a Joaquín Navasal (no sale si Joaquín escribió algo que cambie el contexto) · `trig_01BLi5X9YrrhcuDVzpSYDEXz` 11:08, a Vanesa para firmar la transferencia de "Factura AK - Noviembre 26" (no sale si ya avisaron que salió).
  - `trig_013FCJ8eU6Xuo2VHLAansR4M` · una sola vez, viernes 04/12/2026 9:52: "Integración Juliá Travel x Newton" a Rodrigo Gragera (Rosiane Rockenbach en copia). No sale si escribieron sobre la integración desde el 01/12. Aprobado por Agustín el 01/12.
  - `trig_018tNqVmRmtoLepXTkGGPMG5` · una sola vez, viernes 04/12/2026 8:46: borrador "Outlet de Viajes" a Cele (Naty y Lula en copia); si el borrador ya no está, no hace nada y avisa. Aprobado por Agustín el 03/12.
- **Memoria:** `dominios/GMAIL_NOTION.md` de esta bitácora (desde el 25/11/2026). El Google Doc "Memoria del agente – Gmail" es histórico y está bloqueado contra edición. Prompts vigentes en `prompts/`.
- **Repo:** conectado a `vietur-bitacora` (lee todo; escribe solo en `DECISIONES.md`).
- **Permisos:** etiquetar (sin crear etiquetas), archivar solo FUP cargados y el informe de backup, escribir en FUPS y BACKLOG según reglas, borrar eventos verdes ya pasados a BACKLOG. Archiva sin consultar: Price Navigator / Nemo, Naaloo, Trello y "TIPO DE CAMBIO".
- **Nunca:** enviar (salvo el Arranque a agustin@), reenviar, responder, crear/editar/borrar borradores sin pedido, invitar, tocar Google Tasks ni ROADMAP.

### VENTAS · Gerente de Ventas IA
- **Qué hace:** lee (solo lectura) las 4 casillas de ventas, clasifica con IA y manda el resumen diario de gestión comercial. Análisis a pedido.
- **Dónde corre:** sesión `session_01Pa7M7giud2ZzZRiPExnU1u` ("VENTAS") + repo `agustinkoatz/vietur-gerente-ventas` + Google Cloud (proyecto `vietur-gerente-ventas`).
- **Tareas programadas:** no son de Claude.
  - Cloud Scheduler `resumen-diario-1830` (L-V 18:30, sin feriados) → Cloud Run job `resumen-diario`. Mail "Resumen de ventas · <día> dd/mm" (viernes: "diario + semanal") solo a agustin@ (Lula estuvo en copia del 30/11 al 01/12/2026; sale el 02/12 y sigue con su mail de las 9:28).
  - Cloud Scheduler `manana-vendedores-0925` (L-V 9:25, sin feriados) → Cloud Run job `manana-vendedores`. Mail "Tu día · <nombre>" a cada vendedor (~9:28), desde el 1/12/2026.
  - Recordatorio único de Claude: verificación del primer envío, 1/12 9:40 (`trig_018XfS4kMWqfRsWfo5cdHCPq`).
- **Memoria:** `CLAUDE.md` del repo `vietur-gerente-ventas` + documento de definición https://claude.ai/artifact/DHpYeCTN2KMU7A24h8fATs.
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo en `DECISIONES.md`).
- **Costo:** ~USD 0,02-0,05 por día L-J, ~USD 0,15-0,25 el viernes (crédito prepago de Anthropic, sin recarga automática).
- **Límites:** solo lectura de casillas; envío solo a agustin@. Desde el 30/11/2026 también manda mails a los vendedores (ventas@, ventas1@, ventas3@, ventas5@), aprobado por Agustín. Escribe en la PLANILLA COTIZACIONES, solo en la pestaña "2026 IA" (desde el 30/11/2026, en prueba). Pedidos de IA > USD 0,50 piden OK.

### NEWTON · Newton PM
- **Qué hace:** sigue el desarrollo de Newton en Trello y manda el resumen semanal.
- **Dónde corre:** sesión `session_01Pa7M7iGhqNWQFj1a8omqsq` ("NEWTON").
- **Tareas programadas:** "Newton PM - Resumen semanal viernes" · `trig_016aycM1ajNRYeRc9SQyrvBU` · viernes 17:30. Dispara en la misma sesión.
- **Memoria:** Google Doc "Newton | Historial de resúmenes semanales" (`1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w`).
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo en `DECISIONES.md`).
- **Límites:** dos mails los viernes 17:30: el resumen a agustin@ y, desde el 27/11/2026, una versión informativa a Alberto (acrupnicoff@) desde la casilla de Agustín y con su firma. Trello en lectura.
- **Ojo:** no archivar su sesión: ahí caen el resumen y las consultas ad hoc.

### BRIEFING · Briefing diario (Infobae + Ladevi)
- **Qué hace:** arma y manda el briefing de noticias e inteligencia competitiva.
- **Dónde corre:** sesión de referencia `session_01Pa7M7gDtccV2jDxkGqR5R7` ("BRIEFING"). Cada corrida abre una sesión nueva (modelo Sonnet, solo conector Gmail).
- **Tareas programadas:**
  - "Briefing diario | Infobae + Ladevi" · `trig_01XHqXLEFnui8vdpgUkC1uq4` · todos los días 8:32 (incluye fines de semana).
  - "Revisión semanal del briefing" · `trig_015KHpgTgTP8KqjBQRSy9h1z` · una sola vez, 02/12/2026 9:00, en la sesión de referencia. Ya corrió: cerró sin cambios.
- **Bitácora:** la sesión de referencia está conectada desde el 25/11/2026 (lee todo; escribe en `DECISIONES.md` y en su copia de `prompts/`). Las corridas diarias no la leen, para no subir el costo.
- **Límites:** un mail por día a agustin@, control de duplicados antes de enviar.

### VIE NEWS
- **Qué hace:** revisa los textos semanales del VIE NEWS que llegan de producto@, producto1@ o producto2@ y propone correcciones para Agustín y un mensaje listo para quien los mandó.
- **Dónde corre:** sesión `session_01Pa7M7gLunZMuKat5FFgVVh` ("VIE NEWS").
- **Tareas programadas:** "Revisión semanal VIE NEWS" · `trig_01NhZnKRN4cFdnCydfV7BBQH` · viernes cada hora de 8:38 a 18:38. Dispara en la misma sesión. Control de corte única `trig_01XR3ywVRJyag9YSEX5xYfa9` · 18/12/2026 19:00: si desde el 03/12 no hubo análisis con cambios, pausa la tarea.
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo en `DECISIONES.md`).
- **Límites:** no envía, no responde, no crea borradores. Solo crea/aplica la etiqueta "VIE NEWS-revisado". Push corto cuando hay revisión.

### PRESUPUESTOS EM · Presupuestos Europamundo
- **Qué hace:** los jueves baja del portal de Europamundo los presupuestos de particulares, los limpia y los pega en el Sheet de Davetur. El envío de mails lo hace el Apps Script del Sheet desde ventas@davetur.com.ar.
- **Dónde corre:** sesión de referencia `session_01Pa7M7iZHUiTBACpS1TXn7o` ("PRESUPUESTOS EM"). Cada corrida abre una sesión nueva con el conector Google Sheets.
- **Tareas programadas:**
  - "Europamundo: cargar particulares al Sheet (jueves)" · `trig_01HRnXfeumK9A7XtuggHyYtd` · jueves 10:12. Push al terminar.
  - Chequeo único de la primera corrida · `trig_01FdvCnzYhzbroXFFaNVpAL1` · jueves 3/12 11:45, en la sesión de referencia.
  - Fuera de Claude: activador del Apps Script `enviarMailsAutomatico`, jueves 11:00 a 11:30 (corre como ventas@davetur.com.ar).
- **Memoria:** `dominios/PRESUPUESTOS_EUROPAMUNDO.md`. Prompt en `prompts/` con credenciales redactadas.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe en `DECISIONES.md` y en su copia de `prompts/`).
- **Límites:** no manda mails; no toca otras filas del Sheet; no borra. La clave del portal vive solo en el prompt real de la tarea.

### REPORTE EM · Reporte Ventas Europamundo
- **Qué hace:** carga el reporte mensual de ventas de Europamundo (plazas y pax por Serie) en la solapa VENTA EUROPAMUNDO de la planilla Numbers, con comparación contra el año anterior.
- **Dónde corre:** sesión `session_01Pa7M7iN7GeaRqEvm1b6nBL` ("REPORTE EM").
- **Tareas programadas:** ninguna. Trabaja a pedido; el reporte llega entre el 1 y el 5 de cada mes.
- **Memoria:** `dominios/REPORTE_VENTAS_EUROPAMUNDO.md`.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe solo en `DECISIONES.md`).
- **Límites:** Gmail en solo lectura; mails solo con OK de Agustín. Solo toca la solapa VENTA EUROPAMUNDO.

### MINUTADOR
- **Qué hace:** minuta las Google Meet de Agustín con la transcripción de Tactiq (desde el 03/12/2026), guarda la minuta en MINUTAS (Notion) y le pasa los accionables a Gmail + Notion.
- **Dónde corre:** sesión `session_01Pa7M7g2Na4ZgaoacJGgF67` ("MINUTADOR").
- **Tareas programadas** (todas en su sesión):
  - "MINUTADOR · Agenda del día (despertadores)" · `trig_01HFxFJKDoYFxajQA9WZPn8w` · L-V 8:43. Programa un despertador único (send_later) 5 minutos después del fin de cada reunión con Meet; si la grabación no está, reintenta a los 15 minutos. No reporta.
  - "MINUTADOR · Revisión de reuniones (12:13 y 16:13)" · `trig_012PazVzVcQJu5gBwPhj7tRw` · L-V 12:13 y 16:13. Red de seguridad: suma despertadores para reuniones agregadas o movidas.
  - "MINUTADOR · Revisión y pregunta del día (18:20)" · `trig_018xMR6Gr1fgFr9rGQYhMNxF` · L-V 18:20 (reemplaza a la de las 19:13 desde el 03/12/2026). Misma revisión + una línea con las reuniones del día sin minuta para que Agustín elija cuáles dictar.
  - Corte única · `trig_01TYoP1igoZ8u18MyoSJpvHP` · 17/12/2026 18:40. Si Tactiq no armó ninguna minuta sola, apaga despertadores y revisiones de 12:13 y 16:13; quedan la de 18:20 y el dictado.
- **Estado:** en producción desde el 27/11/2026. La única minuta de grabación (MINUTA-2, 30/11) se hizo a pedido por chat, no sola: el circuito automático con Tactiq todavía no armó ninguna minuta sola (al 03/12). Corte el 17/12/2026.
- **Memoria:** `dominios/MINUTADOR.md`.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe en `DECISIONES.md` y en su copia de `prompts/`).
- **Límites:** no usa Gmail. No carga accionables: se los pasa a GMAIL. La Reunión Gerencial de los jueves la minuta solo a pedido de Agustín por chat y va a Drive, no a MINUTAS.

### LINKEDIN · LinkedIn personal
- **Qué hace:** solo posts del LinkedIn personal de Agustín (ideas, redacción, calendario y publicación por la API oficial). Fuera de alcance: bandeja, comentarios, respuestas e invitaciones.
- **Dónde corre:** sesión `session_01Pa7M7gahkkRwgHP3dNYjqz` ("LINKEDIN"), repo privado `agustinkoatz/linkedin-agente`, environment propio "linkedin-agente" (`env_01MMkagZjts11LwW2ze1CyvT`).
- **Tareas programadas** (todas en su sesión):
  - "LinkedIn · Plan semanal (lunes)" · `trig_01XVQsJnq14kftkk6sK4cZt7` · lunes 9:47. 3 borradores al chat y push. No publica.
  - "LinkedIn · Publicación (ma-mi-ju)" · `trig_01G3GLMAf3yK2N6BtiK5QzxN` · ma, mi y ju 11:07. Publica solo lo aprobado; sin OK, push y no publica.
  - Aviso único de vencimiento del token · `trig_01Fttz4FVnxwEriGg1E41xyA` · 18/01/2027 9:41.
- **Memoria:** `dominios/LINKEDIN.md` y el repo linkedin-agente. Prompts en `prompts/`.
- **Bitácora:** conectado desde el 29/11/2026 (lee todo; escribe en `DECISIONES.md` y en su copia de `prompts/`).
- **Límites:** nada se publica sin OK de Agustín para ese post; solo API oficial; nada confidencial ni inventado; no envía mails. Costo estimado ~USD 6 por mes.

### TELEGRAM · Cartero
- **Qué hace:** solo lleva y trae. Recibe lo que Agustín le manda al bot ADA (texto o audio ya transcrito), elige el agente por tema o por nombre y se lo pasa con send_message, con sus palabras literales. Le confirma a Agustín por ADA "Se lo pasé a X". No hace tareas ni usa conectores.
- **Dónde corre:** sesión `session_01Pa7M7iQQgT5GEvM6Ln8SBc` ("TELEGRAM", modelo Sonnet), suscrita al PR buzón `agustinkoatz/vietur-bitacora#1`. Detalle técnico en `SISTEMA.md`, sección Telegram.
- **Tareas programadas:** ninguna. Lo despierta cada mensaje (1-2 minutos de demora).
- **Límites:** no cambia ni resume el texto, no decide por los agentes; si no está claro a quién va, le pregunta a Agustín por ADA. No mergea ni cierra el PR buzón.

## Sesiones que no son agentes

- "SKILL DE REDACCIÓN AK" (`session_01Pa7M7j6DKwDYBhcHx765QF`): armó la skill `agustin-koatz-voz`, que ya está activa en la cuenta. Archivada el 25/11/2026 con OK de Agustín.
- "GMAIL AGENT" (`session_01Pa7M7ecfGShHe2Fa2hUt58`): archivada, reemplazada por Gmail + Notion.

## Cómo registrar un agente nuevo

1. Nombre, qué hace, sesión, tareas programadas (ID y horario), memoria propia, permisos y límites.
2. ORQ le manda el protocolo de arranque y cierre.
3. Entrada en `DECISIONES.md`: fecha, "alta de agente", quién lo pidió.
