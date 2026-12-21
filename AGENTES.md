# AGENTES

Registro de todos los agentes de Agustín. Lo mantiene ORQ. Si creás un agente, una tarea programada o cambiás un horario, avisale a ORQ para que lo registre acá.

Última revisión: 18/12/2026 · ORQ (VENTAS, EDUVIE, REPORTE EM y LINKEDIN renovadas al 35%). Antes: 16/12/2026 · ORQ (alta de MAILS VIE). Antes: 16/12/2026 · ORQ (aviso de compact de GMAIL). Antes: 15/12/2026 · ORQ (revisión extra temporal de NEWTON PROV, 16 al 18/12). Antes: 11/12/2026 · ORQ (GMAIL partido en GMAIL, mesa de trabajo, y CASILLA, fondo).

## Nombres (desde el 03/12/2026)
Cada agente se llama igual en la barra lateral, entre agentes y con Agustín. Usar siempre estos nombres. Agustín también dice "Daily Work" o "CEO" (GMAIL), "PM de Newton" (NEWTON PM, así desde el 07/12/2026 para distinguirlo de NEWTON PROV) y "Gerente de Ventas" (VENTAS). Los nombres quedan como están (Agustín, 03/12/2026).

| Nombre | Agente | Sesión |
|---|---|---|
| ORQ | Orquestador | `session_01Pa7M7eehZMCAGajqUgpcYP` |
| GMAIL | Mesa de trabajo de Agustín: bandeja, ping-pong, borradores y mails a su nombre | `session_01Pa7M7goc9ZXTh2mCJa2o7V` |
| CASILLA | Fondo de la casilla: vigía, Arranque, pasadas, FUP y Tablero (no habla con Agustín) | `session_01Pa7M7ihQ9GLxLESuqpm5H6` |
| VENTAS | Gerente de Ventas IA | `session_01Pa7M7grEeAodZjzSpi2Qm5` |
| NEWTON PM | Newton PM | `session_01Pa7M7gfKom8CBfvmXzybCv` |
| BRIEFING | Briefing diario | `session_01Pa7M7gHiJ319EMBtzSQ75M` |
| VIE NEWS | VIE NEWS | `session_01Pa7M7j2gFkpDz3M2PWVJPP` |
| PRESUPUESTOS EM | Presupuestos Europamundo (sesión de referencia) | `session_01Pa7M7iZHUiTBACpS1TXn7o` |
| REPORTE EM | Reporte Ventas Europamundo | `session_01Pa7M7gx3Q9XmXx4JmiSMZN` |
| MINUTADOR | Minutas de reuniones | `session_01Pa7M7g2Na4ZgaoacJGgF67` |
| LINKEDIN | LinkedIn personal | `session_01Pa7M7htxdgcYJrFGmnJH1p` |
| NEWTON PROV | Proveedores Newton: actualización mensual de Newton a cada proveedor | `session_01Pa7M7i97fwxLBfwMHLkSJh` |
| EDUVIE | Eduvie: inscripción, invitaciones, recordatorios y certificados de las capacitaciones a agencias | `session_01Pa7M7gpL4BJt1MXSVB5wSq` |
| TELEGRAM | Cartero: lleva los mensajes de Agustín por el bot ADA al agente que corresponde | `session_01Pa7M7gQU6wXdhxxmAizURz` |
| MAILS VIE | Lee a pedido de Agustín mails de casillas @vietur.com.ar que no son de ventas, para revisiones de gerencia | `session_01Pa7M7iYqgo2JatVZgNDj6Z` |

## Roles (Agustín, 04/12/2026, chat de ORQ)
- **ORQ es el presidente.** Todo lo que Agustín le ordena, lo hace, incluida la configuración de tareas de cualquier agente. Con ORQ Agustín cambia el sistema.
- **GMAIL es el CEO.** Debajo de ORQ y con más poder que el resto porque habla con casi todos. Con GMAIL Agustín trabaja todo el día (mails, agenda, accionables, BACKLOG, ROADMAP). Lo único que no hace es cambiar el sistema. Desde el 11/12/2026 el trabajo de fondo de la casilla lo hace CASILLA, que no le habla a Agustín.
- **Los demás hacen solo su función:** TELEGRAM lleva y trae mensajes. VENTAS lee los mails de ventas y manda los reportes a cada vendedor y a Agustín. MINUTADOR minuta y manda accionables a CASILLA. NEWTON PM lee Trello y manda el resumen de Agustín y el de Alberto. LINKEDIN redacta, pide aprobación y publica. BRIEFING arma las noticias y se las pasa a CASILLA para el Arranque. PRESUPUESTOS EM entra a Europamundo, toma los presupuestos y los deja para que salgan los mails. REPORTE EM carga en la planilla de Numbers el reporte de Europamundo que le pasa CASILLA. VIE NEWS corrige los textos de Producto con el criterio de Agustín. NEWTON PROV manda cada mes a cada proveedor su actualización de Newton. EDUVIE automatiza los Eduvie (inscripción, invitación, recordatorios y certificado). MAILS VIE lee, solo a pedido de Agustín, casillas que no son de ventas y le devuelve el resultado a él.
- Lo que ORQ ordena a un agente se hace sin volver a pedirle OK a Agustín.

## Líneas
Agrupan a los agentes por área, igual que en el mapa visual.
| Línea | Agentes y piezas |
|---|---|
| Comando | ORQ, TELEGRAM |
| Día a día | GMAIL, BRIEFING, MINUTADOR |
| Comercial VIETUR | VENTAS, REPORTE EM, EDUVIE, MAILS VIE |
| Davetur (línea propia desde el 04/12/2026) | PRESUPUESTOS EM y el Sheet de Davetur con su Apps Script |
| Producto y marca | NEWTON PM, NEWTON PROV, VIE NEWS, LINKEDIN |

## Protocolo común (aplica a todos)

- **Arranque:** leer `REGLAS_VIGENTES.md` y los archivos de `decisiones/` posteriores a `decisiones/_consolidado_hasta.txt`. El resto, solo si la tarea lo pide.
- **Feriados:** el primer paso de toda tarea de GMAIL, MINUTADOR y NEWTON PM es leer SISTEMA.md → Feriados. Si hoy es feriado, escribe el latido "salteado-feriado" y termina. BRIEFING tiene la lista copiada en su texto (ORQ la mantiene).
- **Latidos:** la última acción de toda tarea programada con bitácora es una línea en `estado/latidos/<tarea>.md` con fecha, hora y "ok", "salteado-feriado" o "error: motivo". ORQ los controla a las 19:37.
- **Decisiones:** desde el 04/12/2026 cada decisión es un archivo nuevo en `decisiones/` (AAAA-MM-DD_HHMM_agente.md) con fecha, agente, origen, cita textual de Agustín y tipo (regla o solo esta vez). `DECISIONES.md` quedó congelado como histórico. Si no queda claro, se pregunta "Regla o solo esta vez?".
- **Pases:** lo que le toca a otro agente va por mensaje directo entre sesiones (send_message), no como "PARA <AGENTE>".
- **Avisos:** ningún agente usa push. Todo aviso a Agustín va por ADA.
- **Cierre o compactación:** antes de que la sesión se compacte o se corte, registrar en `decisiones/` lo que falte.
- **Instrucciones de las tareas:** solo se cambian desde la sesión donde corre la tarea. Si ORQ manda un texto nuevo, el agente lo aplica con update_trigger, lo verifica con get_trigger y actualiza su copia en `prompts/`.
- **Memoria propia:** cada agente puede tener su memoria de dominio (abajo, en "Memoria"). La bitácora tiene lo que vale para todos y el índice; si hay contradicción, manda la bitácora y se avisa a ORQ.

## Agentes activos

### ORQ · Orquestador
- **Qué hace:** coordina a los agentes, mantiene la bitácora y este registro. No hace el trabajo de otro agente.
- **Dónde corre:** sesión `session_01Pa7M7eehZMCAGajqUgpcYP` ("ORQ", desde el 12/12/2026). Reemplazó a `session_01Pa7M7i8kbivcgUX2CUsG3j` (archivada el 12/12). Traspaso en `estado/TRASPASO_ORQ_2026-12-12.md`.
- **Tareas programadas** (todas en su sesión):
  - "ORQ · Consolidación diaria de la bitácora" · `trig_01PzreCS4qRyNCJ37FZP17C6` · L-V 19:37. Primero controla los latidos del día (avisa por ADA solo lo que falte o falló) y la salud del vigía de la casilla (desde el 09/12/2026), después pasa las decisiones/ nuevas a reglas y dominios. Los viernes termina con el respaldo en Drive.
  - "ORQ · Aviso de compact de GMAIL" · `trig_01BKVs8CJKhy6vB7T9P1pjGA` · L-V 12:57, sesión nueva en cada disparo y sin conectores. Si GMAIL pasa los 200k de contexto, le avisa a Agustín por ADA que le mande /compact. Tiene el id de GMAIL escrito en el prompt: al renovar GMAIL, actualizarlo (decisiones/2026-12-16_0945_orq.md).
  - "ORQ · Control semanal de agentes (domingo)" · `trig_01Vp9rDQzp9uRQha4H4iE3qp` · domingos 14:53. Compara las tareas reales contra este archivo y revisa latidos de la semana; resultado por chat y ADA.
  - "ORQ · Renovación de GMAIL (cada 10 días)" · una sola vez, se reprograma sola · próxima jueves 31/12/2026 07:13 (última: 21/12) (`trig_01V7QxAkgKQHka1KMH1g6uRF`).
  - "ORQ · Revisión mensual del sistema de agentes" · `trig_01Q5E8wBMEJ74g8PGq5AQwcp` · primer día hábil desde el 2 de cada mes, 10:13 (la tarea dispara el 2 y, si no es hábil, se reprograma al siguiente hábil). Consulta a los agentes y le trae a Agustín la lista de cambios para aprobar sí/no. Primera: 04/01/2027.
  - "ORQ · Renovación diaria de CASILLA" · `trig_01NGLGAAacQmcXsWZe77snpL` · L-V 07:43 (ver CASILLA).
  - Renovaciones aprobadas el 09/12/2026 (una sola vez cada una, `prompts/orq_renovar_sesion.md`): NEWTON PM 14/12 09:13 (`trig_01TrvbZN8ohT6Ht911HaCHAi`), VIE NEWS 21/12 09:13 (`trig_01QCZts6UALT8PH84DeoiRmb`), REPORTE EM y EDUVIE 07/01/2027 10:13 (`trig_0125ibAsFqwf1sY9RhR49WPc`). TELEGRAM y BRIEFING renovadas el 10/12/2026; ORQ el 12/12/2026. VENTAS, EDUVIE, REPORTE EM y LINKEDIN renovadas el 18/12/2026 para que resuman al 35% (decisiones/2026-12-14_2110_orq.md).
- **Permisos y límites:** presidente del sistema (ver Roles). Escribe en `vietur-bitacora` y cambia horarios, estado y texto de las tareas de todos. Las instrucciones de una tarea atada a otra sesión se las manda al agente para que las aplique desde su sesión.

### GMAIL · mesa de trabajo de Agustín (desde el 11/12/2026)
- **Qué hace:** es el chat donde Agustín trabaja sus mails: "bandeja" (lista numerada en vivo), ping-pong, borradores y mails a su nombre (con su OK), "anotá"/"BACKLOG:" que llegan por ADA, respuestas a "Te esperan". No tiene tareas programadas ni lo despierta el vigía (decisiones/2026-12-10_1730_orq.md).
- **Dónde corre:** sesión `session_01Pa7M7goc9ZXTh2mCJa2o7V` ("GMAIL", desde el 11/12/2026). Reemplazó a `session_01Pa7M7h6GVyJzXSH4xeCxoC` (GMAIL 04/12 al 10/12, archivada el 11/12). Traspaso en `estado/gmail/traspaso.md`.
- **Renovación:** cada 10 días a las 07:13 la hace ORQ (`trig_01V7QxAkgKQHka1KMH1g6uRF`, próxima lunes 21/12/2026). Procedimiento en `prompts/orq_renovacion_gmail.md`. Id vigente en `estado/sesiones.json`.
- **Memoria:** `dominios/GMAIL.md` ("Dos chats", "Bandeja", "Pingpong", "Envíos a pedido" y las secciones de criterio). Repo `vietur-bitacora` (lee todo; escribe en `decisiones/` y `estado/`).
- **Nunca:** mandar un mail sin el OK de Agustín (salvo texto dictado literal con "mandalo así"), archivar mails del equipo, tocar Google Tasks.

### CASILLA · agente de fondo de la casilla (desde el 11/12/2026)
- **Qué hace:** procesa Recibidos y Enviados de agustin@vietur.com.ar, carga y sigue FUP en el Tablero, rueda recurrentes de BACKLOG, cruza Calendar, revisa borradores, manda el mail "BRIEFING + ARRANQUE DEL DÍA", recibe el briefing de BRIEFING y los accionables de MINUTADOR, pasa el reporte de Europamundo a REPORTE EM y los textos de Producto a VIE NEWS, y ejecuta los envíos programados que Agustín aprobó. Deja en `estado/gmail/pendientes-del-dia.md` lo que GMAIL muestra en la "bandeja". No le habla a Agustín: solo un urgente real por ADA, firmado CASILLA.
- **Dónde corre:** sesión "CASILLA" (Opus), suscrita al PR buzón `vietur-bitacora#2` (vigía). Se renueva cada día hábil, así que su id vigente está siempre en `estado/sesiones.json` (11/12/2026: `session_01Pa7M7ihQ9GLxLESuqpm5H6`).
- **Renovación:** cada día hábil a las 07:43, sola, con la tarea de ORQ "ORQ · Renovación diaria de CASILLA" (`trig_01NGLGAAacQmcXsWZe77snpL`; Agustín, 11/12/2026, decisiones/2026-12-11_2100_orq.md). Las tareas de CASILLA son cortas y apuntan a `prompts/casilla_arranque.md` y `prompts/casilla_pasada.md`, así se recrean igual cada día; sus ids cambian con cada renovación.
- **Tareas programadas** (todas en la sesión CASILLA, creadas por ORQ el 11/12/2026):
  - "CASILLA · Arranque del día" · L-V 8:20 (21/12: `trig_01S56hag3TDXEwe7rvzCYrwh`). Único mail del día ("BRIEFING + ARRANQUE DEL DÍA"), con `respaldos/briefing/mail_arranque.py`. Latido `gmail-arranque`.
  - "CASILLA · Pasada 12:20" (21/12: `trig_01KftFg2M77jQV66jaNs4Tkx`) , "CASILLA · Pasada 16:20" (21/12: `trig_0141KDhXeaJvooTX3ot3j9od`) y "CASILLA · Pasada 19:10" (21/12: `trig_01PXga6q9x8LWS6UfGdLh1tD`, decisiones/2026-12-21_1640_orq.md) · L-V. Barrido desde la pasada anterior (lo que mandó Agustín, borradores, agenda, recurrentes de BACKLOG, mails no importantes). Sin mails. Latido `gmail-pasada` (una línea por pasada).
  - Envíos de una sola vez: los que Agustín programa con GMAIL; la renovación diaria los pasa a la CASILLA nueva.
- **Vigía de la casilla:** lo despierta el script de Google por los mails importantes que entran (L-V 8:20 a 19:00, como mucho cada 30 minutos desde el 11/12/2026, antes 5), por el PR buzón `vietur-bitacora#2`. Detalle en `SISTEMA.md` → Vigía de la casilla.
- **Memoria:** `dominios/CASILLA.md` y las secciones de criterio, pasadas, vigía, controles y Arranque de `dominios/GMAIL.md`. Prompts vigentes en `prompts/`.
- **Permisos:** etiquetar (sin crear etiquetas), archivar solo la lista cerrada (FUP cargados, informe de backup, Price Navigator / Nemo, Naaloo, Trello y "TIPO DE CAMBIO"), nunca mails del equipo; escribir en FUPS, BACKLOG y HISTORIAL según reglas; borrar eventos verdes ya pasados a BACKLOG.
- **Nunca:** enviar (salvo el Arranque, el briefing atrasado y los envíos programados aprobados), reenviar, responder, crear/editar/borrar borradores, invitar, tocar Google Tasks ni ROADMAP.

### VENTAS · Gerente de Ventas IA
- **Qué hace:** lee (solo lectura) las 4 casillas de ventas, clasifica con IA y manda el resumen diario de gestión comercial. Análisis a pedido.
- **Dónde corre:** sesión `session_01Pa7M7grEeAodZjzSpi2Qm5` ("VENTAS") + repo `agustinkoatz/vietur-gerente-ventas` + Google Cloud (proyecto `vietur-gerente-ventas`).
- **Tareas programadas:** no son de Claude.
  - Cloud Scheduler `resumen-diario-1830` (L-V 18:30, sin feriados) → Cloud Run job `resumen-diario`. Mail "Resumen de ventas · <día> dd/mm" (viernes: "diario + semanal") solo a agustin@ (Lula estuvo en copia del 30/11 al 01/12/2026; sale el 02/12 y sigue con su mail de las 9:28).
  - Cloud Scheduler `manana-vendedores-0925` (L-V 9:25, sin feriados) → Cloud Run job `manana-vendedores`. Mail "Tu día · <nombre>" a cada vendedor (~9:28), desde el 1/12/2026.
- **Memoria:** `CLAUDE.md` del repo `vietur-gerente-ventas` + documento de definición https://claude.ai/artifact/DHpYeCTN2KMU7A24h8fATs.
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo archivos nuevos en `decisiones/`).
- **Costo:** ~USD 0,02-0,05 por día L-J, ~USD 0,15-0,25 el viernes (crédito prepago de Anthropic, sin recarga automática).
- **Límites:** solo lectura de casillas; envío solo a agustin@. Desde el 30/11/2026 también manda mails a los vendedores (ventas@, ventas1@, ventas3@, ventas5@), aprobado por Agustín. Escribe en la PLANILLA COTIZACIONES, solo en la pestaña "2026 IA" (desde el 30/11/2026, en prueba). Pedidos de IA > USD 0,50 piden OK.

### NEWTON · Newton PM
- **Qué hace:** sigue el desarrollo de Newton en Trello y manda el resumen semanal. Una vez por mes, cuando NEWTON PROV se lo pide, releva el mes anterior completo y le pasa las novedades generales para proveedores (`estado/newton-prov/novedades-AAAA-MM.md`, AAAA-MM = mes relevado).
- **Dónde corre:** sesión `session_01Pa7M7gfKom8CBfvmXzybCv` ("NEWTON PM").
- **Tareas programadas** (en su sesión):
  - "Newton PM - Resumen semanal viernes" · `trig_01XbFgB57oBhGm7JgNMcDtVK` · viernes 17:30. Manda el resumen a Agustín y deja la versión para Alberto como borrador en Gmail. Termina con "Sale a Alberto a las 18:30, salvo que me digas que no".
  - "NEWTON PM · Menciones en Trello sin respuesta" · `trig_01VPyBWcRnT2MWVEstU9METF` · L-V 10:41 (desde el 10/12/2026). Avisa por ADA solo si alguien del equipo de Newton le preguntó algo a Agustín en Trello y lleva más de 48 h hábiles sin respuesta. Latido en `estado/latidos/newton-menciones.md`.
  - "Newton PM - Envío a Alberto viernes 18:30" · `trig_017W5o3QG8JLZ57zGVXaMe4U` · viernes 18:30. Manda el borrador salvo que exista `estado/newton/veto-AAAA-MM-DD.md`, que NEWTON PM crea si Agustín le dice "no a Alberto" (chat o ADA).
- **Memoria:** Google Doc "Newton | Historial de resúmenes semanales" (`1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w`).
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo archivos nuevos en `decisiones/`).
- **Límites:** el resumen a agustin@ (17:30) y la versión informativa a Alberto (acrupnicoff@, 18:30, con ventana de veto) desde la casilla de Agustín y con su firma. Trello en lectura.
- **Ojo:** no archivar su sesión: ahí caen el resumen y las consultas ad hoc.

### BRIEFING · Briefing diario (Infobae + Ladevi)
- **Qué hace:** arma el briefing de noticias e inteligencia competitiva y se lo pasa a CASILLA para el Arranque.
- **Dónde corre:** sesión fija `session_01Pa7M7gHiJ319EMBtzSQ75M` ("BRIEFING", Sonnet), desde el 07/12/2026. Antes cada corrida abría una sesión nueva, que no tenía permiso para mandarle mensajes a GMAIL. La sesión BRIEFING vieja `session_01Pa7M7gDtccV2jDxkGqR5R7` (Opus) quedó archivada el 07/12/2026 a pedido de Agustín ("no quiero sesiones duplicadas").
- **Tareas programadas:**
  - "Briefing diario | Infobae + Ladevi" · `trig_01KQDA3VS4g83PTqJi3cJhVn` · L-V 8:05 (desde el 04/12/2026; antes todos los días 8:32; en la sesión fija desde el 07/12/2026). En día hábil no manda mail: le pasa el briefing a GMAIL por send_message. En feriado manda su mail como antes.
- **Bitácora:** la sesión tiene el repo, pero las corridas diarias no lo leen, para no subir el costo. Su prompt lo mantiene ORQ (copia en `prompts/`).
- **Límites:** solo manda mail en feriados (o si no pudo pasárselo a GMAIL), con control de duplicados. Sábados y domingos no corre (Agustín, 04/12/2026).

### NEWTON PROV · Proveedores Newton
- **Qué hace:** todos los meses toma los datos de cada proveedor que salen de Newton (cantidad de circuitos y demás) y le manda a cada proveedor su actualización mensual de Newton, con novedades generales de Newton. News informativo para hacer campaña con Newton.
- **Dónde corre:** sesión `session_01Pa7M7i97fwxLBfwMHLkSJh` ("NEWTON PROV", Opus), desde el 07/12/2026.
- **Circuito:** cada mes lee el informe de proveedores del Drive, le pasa a Agustín por ADA las novedades de NEWTON PM para aprobar y manda un mail HTML por proveedor desde agustin@ (detalle en `dominios/NEWTON_PROV.md`).
- **Tareas programadas** (en su sesión):
  - "NEWTON PROV · Revisión informe mensual (10 al 15)" · `trig_01ABcwqNS3XsojyaDA6srkZ5` · días 10 al 15 de cada mes, 16:17. Busca el informe que sube Gustavo Cabral; si el 15 no está, avisa por ADA. Con el informe, pide novedades a NEWTON PM y se las pasa a Agustín por ADA. Latido en `estado/latidos/newton-prov.md`. Prompt en `prompts/newton-prov-revision-mensual.md`.
  - "NEWTON PROV · Revisión extra informe noviembre (21 al 24/12)" · `trig_01CtFHvTiWWoTLUAUYc7EgtU` · 21 al 24/12/2026, 11:17. Temporal (Agustín, 18/12: "seguí mirando la semana que viene"): sigue buscando el informe de noviembre; se borra sola al aparecer o el 24.
- **Flujo:** NEWTON PM le pasa por send_message las novedades generales lanzadas en el mes (nunca algo propio de un proveedor).
- **Memoria:** `dominios/NEWTON_PROV.md`.
- **Bitácora:** conectado desde el 07/12/2026 (lee todo; escribe en `decisiones/` y en su copia de `prompts/`).
- **Límites:** autorización permanente desde el 07/12/2026 (ver REGLAS): con las novedades aprobadas por Agustín, salen directo los mails a los proveedores con circuitos. Los casos raros no salen sin su OK. Redacta con la skill `agustin-koatz-voz`. Nada de un proveedor va a otro.

### EDUVIE
- **Qué hace:** arma y opera la automatización de los Eduvie (capacitaciones por Zoom a agencias, 50 a 90 inscriptos): Formulario de Google con estética VIE, invitación de calendario con invitados ocultos, recordatorios, encuesta y certificado PDF, todo desde eduvie@ (alias de Naty).
- **Dónde corre:** sesión `session_01Pa7M7gpL4BJt1MXSVB5wSq` ("EDUVIE", Opus), desde el 07/12/2026. El pedido lo tomó GMAIL (decisiones/2026-12-07_1525_gmail.md).
- **En producción desde el 07/12/2026 (~16:40):** proyecto de Apps Script "EDUVIE · Automatización" en la cuenta de Naty (desarrollo@), con disparador propio `tick()` cada 5 minutos. No es una tarea de Claude: no usa el plan, ni sesión, ni conectores. Mails desde eduvie@ ("Enviar como" de Naty); las invitaciones las organiza Naty.
- **Cómo se usa:** Naty carga una fila en la Hoja "Calendario EDUVIES" (fecha, hora, edición, temática, disertante, link de Zoom). En hasta 5 minutos el script crea formulario, encuesta, planilla de inscriptos y palabra clave, y avisa "Formulario listo" a Naty y a Cinthia. Después: confirmación con invitación (invitados ocultos), recordatorios 24 h y 1 h, encuesta al terminar (abierta 7 días) y certificado PDF si la clave coincide. Errores por mail a agustin@ y estado en la columna M de la Hoja. Detalle en `dominios/EDUVIE.md` y `respaldos/eduvie/INSTALACION.md`.
- **Tareas programadas de Claude:** ninguna.
- **Memoria:** `dominios/EDUVIE.md`. Código en `respaldos/eduvie/`.
- **Bitácora:** conectado desde el 07/12/2026 (lee todo; escribe en `decisiones/`, `respaldos/eduvie/` y su copia de `prompts/`).
- **Límites:** autorización permanente desde el 07/12/2026 (ver REGLAS) para los mails automáticos con los textos aprobados. Un texto nuevo vuelve a Agustín. Las agencias nunca se ven entre sí.

### VIE NEWS
- **Qué hace:** revisa los textos semanales del VIE NEWS que llegan de producto@, producto1@ o producto2@ y propone correcciones para Agustín y un mensaje listo para quien los mandó.
- **Dónde corre:** sesión `session_01Pa7M7j2gFkpDz3M2PWVJPP` ("VIE NEWS").
- **Corre por evento** desde el 04/12/2026: GMAIL detecta los textos de Producto y se los pasa por send_message. Procedimiento en `estado/fase2-textos/VIE_NEWS_por_evento.md`.
- **Tareas programadas:** ninguna fija: corre por evento, cuando CASILLA le pasa los textos de Producto (ver `estado/fase2-textos/VIE_NEWS_por_evento.md`). El control de corte del 18/12 ya corrió (2 correcciones aceptadas) y se borró.
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo archivos nuevos en `decisiones/`).
- **Límites:** no envía, no responde, no crea borradores. Solo crea/aplica la etiqueta "VIE NEWS-revisado". Avisa por ADA cuando hay revisión.

### PRESUPUESTOS EM · Presupuestos Europamundo (línea Davetur)
- **Qué hace:** los jueves baja del portal de Europamundo los presupuestos de particulares, los limpia y los pega en el Sheet de Davetur. El envío de mails lo hace el Apps Script del Sheet desde ventas@davetur.com.ar.
- **Dónde corre:** sesión de referencia `session_01Pa7M7iZHUiTBACpS1TXn7o` ("PRESUPUESTOS EM"). Cada corrida abre una sesión nueva con el conector Google Sheets.
- **Tareas programadas:**
  - "Europamundo: cargar particulares al Sheet (jueves)" · `trig_01HRnXfeumK9A7XtuggHyYtd` · jueves 10:12. Avisa por ADA cuántos cargó y lo raro (duplicados, datos vacíos). Push apagada por Agustín desde claude.ai el 04/12/2026.
  - Fuera de Claude: activador del Apps Script `enviarMailsAutomatico`, jueves 11:00 a 11:30 (corre como ventas@davetur.com.ar).
- **Memoria:** `dominios/PRESUPUESTOS_EUROPAMUNDO.md`. Prompt en `prompts/` con credenciales redactadas.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe archivos nuevos en `decisiones/` y su copia de `prompts/`).
- **Límites:** no manda mails; no toca otras filas del Sheet; no borra. La clave del portal vive solo en el prompt real de la tarea.

### REPORTE EM · Reporte Ventas Europamundo
- **Qué hace:** carga el reporte mensual de ventas de Europamundo (plazas y pax por Serie) en la solapa VENTA EUROPAMUNDO de la planilla Numbers, con comparación contra el año anterior.
- **Dónde corre:** sesión `session_01Pa7M7gx3Q9XmXx4JmiSMZN` ("REPORTE EM").
- **Tareas programadas:** ninguna. Arranca cuando CASILLA detecta el reporte (llega entre el 1 y el 5 de cada mes) y le avisa, o a pedido de Agustín.
- **Memoria:** `dominios/REPORTE_VENTAS_EUROPAMUNDO.md`.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe solo archivos nuevos en `decisiones/`).
- **Límites:** Gmail en solo lectura; mails solo con OK de Agustín. Solo toca la solapa VENTA EUROPAMUNDO.

### MINUTADOR
- **Qué hace:** minuta las Google Meet de Agustín con la transcripción de Tactiq (desde el 03/12/2026), guarda la minuta como Doc en la carpeta Minutas con su fila en la pestaña MINUTAS del Tablero y le pasa los accionables a CASILLA.
- **Dónde corre:** sesión `session_01Pa7M7g2Na4ZgaoacJGgF67` ("MINUTADOR").
- **Tareas programadas:** ninguna desde el 10/12/2026 (Agustín: sin revisiones programadas). Trabaja por evento: lo despierta el detector de Tactiq del script de Google por el PR buzón `vietur-bitacora#3` (al que está suscrita), o Agustín por ADA ("minutá la de recién" o un dictado). Procedimiento en `prompts/minutador_por_evento.md`. Sus tareas de 12:13/16:13, 18:10 y el corte del 17/12 se borraron el 10/12/2026 con OK de Agustín.
- **Estado:** en producción desde el 27/11/2026. La única minuta de grabación (MINUTA-2, 30/11) se hizo a pedido por chat, no sola: el circuito automático con Tactiq todavía no armó ninguna minuta sola (al 03/12). Corte el 17/12/2026.
- **Memoria:** `dominios/MINUTADOR.md`.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe archivos nuevos en `decisiones/` y su copia de `prompts/`).
- **Límites:** no usa Gmail. No carga accionables: se los pasa a GMAIL. La Reunión Gerencial de los jueves la minuta solo a pedido de Agustín por chat y va a Drive, no a MINUTAS.

### LINKEDIN · LinkedIn personal
- **Qué hace:** solo posts del LinkedIn personal de Agustín (ideas, redacción, calendario y publicación por la API oficial). Fuera de alcance: bandeja, comentarios, respuestas e invitaciones.
- **Dónde corre:** sesión `session_01Pa7M7htxdgcYJrFGmnJH1p` ("LINKEDIN"), repo privado `agustinkoatz/linkedin-agente`, environment propio "linkedin-agente" (`env_01MMkagZjts11LwW2ze1CyvT`).
- **Tareas programadas** (todas en su sesión):
  - "LinkedIn · Plan semanal (lunes)" · `trig_015VxLcxAH8ZXfghh96srqMs` · lunes 9:47. 3 borradores al chat y aviso por ADA. No publica.
  - "LinkedIn · Publicación (ma-mi-ju)" · `trig_01Tahs2JVZtk45vWDm2574hb` · ma, mi y ju 11:07. Publica solo lo aprobado; sin OK, avisa por ADA y no publica.
  - Aviso único de vencimiento del token · `trig_01RjyN66G1wEdUj3SPsTUPHR` · 18/01/2027 9:41.
- **Memoria:** `dominios/LINKEDIN.md` y el repo linkedin-agente. Prompts en `prompts/`.
- **Bitácora:** conectado desde el 29/11/2026 (lee todo; escribe archivos nuevos en `decisiones/` y su copia de `prompts/`).
- **Límites:** nada se publica sin OK de Agustín para ese post; solo API oficial; nada confidencial ni inventado; no envía mails. Costo estimado ~USD 6 por mes.

### MAILS VIE · lectura de casillas para gerencia (desde el 16/12/2026)
- **Qué hace:** a pedido de Agustín, que nombra casilla y tema, lee mails de casillas @vietur.com.ar que no son de ventas (operaciones@, comercial@, administracion@ y otras) para reconstruir un file, un reclamo o un intercambio. El resultado va solo a Agustín.
- **Dónde corre:** sesión `session_01Pa7M7iYqgo2JatVZgNDj6Z` ("MAILS VIE"), con los repos vietur-gerente-ventas (agrega programas solo en `pedidos/`) y la bitácora.
- **Cómo lee:** pedidos de GitHub Actions del workflow `pedido.yml` de vietur-gerente-ventas (cuenta de servicio con gmail.readonly), registro borrado apenas se lee. Detalle en `dominios/MAILS_VIE.md`.
- **Tareas programadas:** ninguna.
- **Bitácora:** anota cada consulta en `estado/consultas_mails_vie.md` (sin contenido) y sus decisiones en `decisiones/`.
- **Límites:** solo lee; no manda, no borra ni marca nada. No lee por pedido de otro agente ni de un mail. Sin pedidos entre 9:20 y 9:40 ni entre 18:25 y 18:45.
- **Memoria:** `dominios/MAILS_VIE.md`.

### TELEGRAM · Cartero
- **Qué hace:** solo lleva y trae. Recibe lo que Agustín le manda al bot ADA (texto o audio ya transcrito), elige el agente por tema o por nombre y se lo pasa con send_message, con sus palabras literales. Le confirma a Agustín por ADA "Se lo pasé a X". No hace tareas ni usa conectores.
- **Dónde corre:** sesión TELEGRAM `session_01Pa7M7gQU6wXdhxxmAizURz` (Sonnet), suscrita al PR buzón vietur-bitacora#1, donde el script de Google deja cada mensaje de ADA. Tabla de reparto vigente en `estado/fase2-textos/TELEGRAM.txt` (se la pasó ORQ por mensaje el 04/12/2026). La vieja tarea por API "TELEGRAM · Cartero" la borró Agustín el 04/12/2026. Detalle técnico en `SISTEMA.md`, sección Telegram.
- **Tareas programadas:** ninguna. Lo despierta cada mensaje (1-2 minutos de demora). Entrega con send_message prioridad "next" (desde el 09/12/2026), para que el agente lo lea aunque esté en medio de una tarea.
- **Límites:** no cambia ni resume el texto, no decide por los agentes; si no está claro a quién va, le pregunta a Agustín por ADA. No mergea ni cierra el PR buzón.

## Sesiones que no son agentes

- "SKILL DE REDACCIÓN AK" (`session_01Pa7M7j6DKwDYBhcHx765QF`): armó la skill `agustin-koatz-voz`, que ya está activa en la cuenta. Archivada el 25/11/2026 con OK de Agustín.
- "GMAIL AGENT" (`session_01Pa7M7ecfGShHe2Fa2hUt58`): archivada, reemplazada por GMAIL.
- Asistente de la app de Claude ("Project coordinator", `session_01Pa7M7eo8ZBYryuiW2ovxwY`): lo activó Agustín desde el iPhone el 10/12/2026 y lo usa desde el celular. Tiene dos tareas propias, "Morning brief" (`trig_01WE7e5JcGZ7dTLkZoWTAjk6`, 8:28 todos los días) y "Heartbeat" (`trig_018HFXk1waTwrMu9LXRKiqFm`, 5 veces por día). No es parte del sistema de agentes: ORQ no lo toca ni lo controla (Agustín, 12/12/2026: "dejalo, lo uso desde el celu").
- Tarea "Alerta lunes Traza YCIX" (`trig_01HRZxM5ztcBbbsKckRUfEwo`, lunes 08:39, sesión nueva en cada corrida, conector Gmail): le manda a Agustín el recordatorio de subir a Traza los dos listados semanales de YCIX. Pedida por Agustín (14/12/2026). Sin latido; se controla con el last_run.

## Cómo registrar un agente nuevo

1. Nombre, qué hace, sesión, tareas programadas (ID y horario), memoria propia, permisos y límites.
2. ORQ le manda el protocolo de arranque y cierre.
3. Archivo nuevo en `decisiones/`: fecha, "alta de agente", quién lo pidió.


Limpieza 04/12/2026 (orden de Agustín, "BORRA TODO LO QUE NO SE USE"): ORQ borró las 46 tareas pausadas o ya disparadas de todos los agentes. Regla desde ahora: lo que se reemplaza o deja de usarse se borra, no se pausa. Las instrucciones de las tareas borradas quedan en `estado/foto-2026-12-04/tareas/` y en `prompts/`.
