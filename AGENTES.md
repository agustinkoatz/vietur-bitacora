# AGENTES

Registro de todos los agentes de Agustín. Lo mantiene ORQ. Si creás un agente, una tarea programada o cambiás un horario, avisale a ORQ para que lo registre acá.

Última revisión: 10/12/2026 · ORQ (relevamiento aplicado: MINUTADOR por evento, TELEGRAM y BRIEFING renovadas, tarea nueva de NEWTON PM, renovaciones programadas).

## Nombres (desde el 03/12/2026)
Cada agente se llama igual en la barra lateral, entre agentes y con Agustín. Usar siempre estos nombres. Agustín también dice "Daily Work" o "CEO" (GMAIL), "PM de Newton" (NEWTON PM, así desde el 07/12/2026 para distinguirlo de NEWTON PROV) y "Gerente de Ventas" (VENTAS). Los nombres quedan como están (Agustín, 03/12/2026).

| Nombre | Agente | Sesión |
|---|---|---|
| ORQ | Orquestador | `session_01Pa7M7i8kbivcgUX2CUsG3j` |
| GMAIL | Asistente diario: Gmail, Calendar y el Tablero (FUPS, BACKLOG, ROADMAP) | `session_01Pa7M7h6GVyJzXSH4xeCxoC` |
| VENTAS | Gerente de Ventas IA | `session_01Pa7M7giud2ZzZRiPExnU1u` |
| NEWTON PM | Newton PM | `session_01Pa7M7iGhqNWQFj1a8omqsq` |
| BRIEFING | Briefing diario | `session_01Pa7M7gHiJ319EMBtzSQ75M` |
| VIE NEWS | VIE NEWS | `session_01Pa7M7gLunZMuKat5FFgVVh` |
| PRESUPUESTOS EM | Presupuestos Europamundo (sesión de referencia) | `session_01Pa7M7iZHUiTBACpS1TXn7o` |
| REPORTE EM | Reporte Ventas Europamundo | `session_01Pa7M7iN7GeaRqEvm1b6nBL` |
| MINUTADOR | Minutas de reuniones | `session_01Pa7M7g2Na4ZgaoacJGgF67` |
| LINKEDIN | LinkedIn personal | `session_01Pa7M7gahkkRwgHP3dNYjqz` |
| NEWTON PROV | Proveedores Newton: actualización mensual de Newton a cada proveedor | `session_01Pa7M7i97fwxLBfwMHLkSJh` |
| EDUVIE | Eduvie: inscripción, invitaciones, recordatorios y certificados de las capacitaciones a agencias | `session_01Pa7M7gxaPZPw6rF3DnVNtV` |
| TELEGRAM | Cartero: lleva los mensajes de Agustín por el bot ADA al agente que corresponde | `session_01Pa7M7gQU6wXdhxxmAizURz` |

## Roles (Agustín, 04/12/2026, chat de ORQ)
- **ORQ es el presidente.** Todo lo que Agustín le ordena, lo hace, incluida la configuración de tareas de cualquier agente. Con ORQ Agustín cambia el sistema.
- **GMAIL es el CEO.** Debajo de ORQ y con más poder que el resto porque habla con casi todos. Con GMAIL Agustín trabaja todo el día (mails, agenda, accionables, BACKLOG, ROADMAP). Lo único que no hace es cambiar el sistema.
- **Los demás hacen solo su función:** TELEGRAM lleva y trae mensajes. VENTAS lee los mails de ventas y manda los reportes a cada vendedor y a Agustín. MINUTADOR minuta y manda accionables a GMAIL. NEWTON PM lee Trello y manda el resumen de Agustín y el de Alberto. LINKEDIN redacta, pide aprobación y publica. BRIEFING arma las noticias y se las pasa a GMAIL para el Arranque. PRESUPUESTOS EM entra a Europamundo, toma los presupuestos y los deja para que salgan los mails. REPORTE EM busca el reporte de Europamundo y lo carga para GMAIL en la planilla de Numbers. VIE NEWS corrige los textos de Producto con el criterio de Agustín. NEWTON PROV manda cada mes a cada proveedor su actualización de Newton. EDUVIE automatiza los Eduvie (inscripción, invitación, recordatorios y certificado).
- Lo que ORQ ordena a un agente se hace sin volver a pedirle OK a Agustín.

## Líneas
Agrupan a los agentes por área, igual que en el mapa visual.
| Línea | Agentes y piezas |
|---|---|
| Comando | ORQ, TELEGRAM |
| Día a día | GMAIL, BRIEFING, MINUTADOR |
| Comercial VIETUR | VENTAS, REPORTE EM, EDUVIE |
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
- **Dónde corre:** sesión `session_01Pa7M7i8kbivcgUX2CUsG3j` ("ORQ").
- **Tareas programadas** (todas en su sesión):
  - "ORQ · Consolidación diaria de la bitácora" · `trig_01AR9c6XSL4TvSUBXc2r4LGT` · L-V 19:37. Primero controla los latidos del día (avisa por ADA solo lo que falte o falló) y la salud del vigía de la casilla (desde el 09/12/2026), después pasa las decisiones/ nuevas a reglas y dominios. Los viernes termina con el respaldo en Drive.
  - "ORQ · Control semanal de agentes (domingo)" · `trig_01HL5aAEiyJuVvLcQLPRUCNJ` · domingos 14:53. Compara las tareas reales contra este archivo y revisa latidos de la semana; resultado por chat y ADA.
  - "ORQ · Renovación de GMAIL (cada 20 días)" · una sola vez, se reprograma sola · próxima lunes 14/12/2026 07:43 (`trig_01299fivC5bD8k1LcQxuvnb9`).
  - "ORQ · Revisión mensual del sistema de agentes" · `trig_01QDy6ib9X47Hpm12DCGTGNu` · primer día hábil desde el 2 de cada mes, 10:13 (la tarea dispara el 2 y, si no es hábil, se reprograma al siguiente hábil). Consulta a los agentes y le trae a Agustín la lista de cambios para aprobar sí/no. Primera: 04/01/2027.
  - Seguimiento de la reestructuración (una sola vez): 11/12 20:15 viernes (`trig_0181ee18LTusFYV4JaLiLVge`).
  - Control de los ignorados del vigía (una sola vez): 10/12 11:07 (`trig_012f7bUj2LDtj2pv5NPiTbzj`). Se borra después de usarse.
  - Renovaciones aprobadas el 09/12/2026 (una sola vez cada una, `prompts/orq_renovar_sesion.md`): LINKEDIN 10/12 11:25 (`trig_01QDb7Dxzcuvi3BNyAsjWGJY`), ORQ 12/12 10:13 (`trig_01YMWPEnMcD3qFT6zYqPKNta`), NEWTON PM 14/12 09:13 (`trig_01J3p4rJYaPVkFa6FzTKJeGB`), VIE NEWS 21/12 09:13 (`trig_019kv8MbM7gJea91A2D7GPTc`), REPORTE EM y EDUVIE 07/01/2027 10:13 (`trig_01ATZ78hwq3tzkW7aufBevXt`). TELEGRAM y BRIEFING ya renovadas el 10/12/2026.
  - Revisión de la pasada de GMAIL de las 14:20 (una sola vez): 16/12 18:41 (`trig_01PNsmg19SbRhjvZyHGoVT5X`). Propone sacar o dejar la pasada de las 14:20. Se borra después de usarse.
- **Permisos y límites:** presidente del sistema (ver Roles). Escribe en `vietur-bitacora` y cambia horarios, estado y texto de las tareas de todos. Las instrucciones de una tarea atada a otra sesión se las manda al agente para que las aplique desde su sesión.

### GMAIL
- **Qué hace:** procesa Recibidos y Enviados de agustin@vietur.com.ar, carga y sigue FUP en el Tablero (Google Sheets), rueda tareas repetitivas de BACKLOG, cruza Calendar, revisa borradores y manda el mail "Arranque del día".
- **Dónde corre:** sesión `session_01Pa7M7h6GVyJzXSH4xeCxoC` ("GMAIL", desde el 04/12/2026). Reemplazó a `session_01Pa7M7gUAcBbeZbqXmQUbpR` ("GMAIL (vieja, no usar)", tareas apagadas, archivada el 04/12 a pedido de Agustín). Traspaso en `estado/TRASPASO_GMAIL_2026-12-04.md`.
- **Renovación:** cada 20 días, a las 07:43, la hace ORQ completa (sesión nueva, traspaso, tareas, bitácora y aviso a todos los agentes). Próxima: lunes 14/12/2026 (`trig_01299fivC5bD8k1LcQxuvnb9`; se adelantó del 24/12 a pedido de Agustín el 09/12). Procedimiento en `prompts/orq_renovacion_gmail_20_dias.md`. Pedido de Agustín el 04/12/2026.
- **Tareas programadas** (todas disparan en la misma sesión):
  - "GMAIL · Arranque del día" · `trig_01LAPp14Cjj1pdDRngajb7e6` · L-V 8:20 (Buenos Aires). Manda el único mail del día. Desde el 10/12/2026 se llama "BRIEFING + ARRANQUE DEL DÍA": primero el briefing que le pasa BRIEFING y después el arranque, todo con el HTML original del briefing (`respaldos/briefing/mail_arranque.py`) (lo guarda en `estado/briefing/AAAA-MM-DD.json`).
  - "GMAIL · Pasada 14:20" · `trig_01SbR5NhSRei6iNmReGSXpVo` · L-V 14:20 (desde el 10/12/2026; se sacaron 11:20 y 17:20 porque el vigía cubre lo importante). Barrido de lo que cambió desde las 8:20: borradores, agenda, recurrentes de BACKLOG y mails no importantes. Sin mails. El 16/12/2026 ORQ revisa con Agustín si se saca también. Respeta la tabla de dueños de SISTEMA.md y le pasa a VIE NEWS los textos de Producto.
  - El Cierre de las 18:25 se borró el 09/12/2026: las reuniones sin minuta y el puntaje del día van en el Arranque del día hábil siguiente.
  - Briefing atrasado: GMAIL lo manda apenas BRIEFING se lo pasa (desde el 09/12/2026).
  - Los envíos de una sola vez del 02/12 y 04/12 (Victoria, Joaquín, Vanesa, Juliá, Outlet) ya corrieron. El de Vitor se borró y el mail salió a mano el 03/12.
- **Vigía de la casilla (desde el 09/12/2026):** además de las tareas, lo despierta el script de Google cuando entra un mail importante (L-V 8:20 a 19:00, como mucho cada 5 minutos y 60 por día) y cuando Agustín manda o delega un mail, por el PR buzón `vietur-bitacora#2`, al que está suscrita la sesión. Detalle en `SISTEMA.md` → Vigía de la casilla.
- **Memoria:** `dominios/GMAIL.md` de esta bitácora (desde el 25/11/2026). El Google Doc "Memoria del agente – Gmail" es histórico y está bloqueado contra edición. Prompts vigentes en `prompts/`.
- **Repo:** conectado a `vietur-bitacora` (lee todo; escribe en `decisiones/`, `estado/` y su copia de `prompts/`).
- **Permisos:** etiquetar (sin crear etiquetas), archivar solo FUP cargados y el informe de backup, escribir en FUPS y BACKLOG según reglas, borrar eventos verdes ya pasados a BACKLOG. Archiva sin consultar: Price Navigator / Nemo, Naaloo, Trello y "TIPO DE CAMBIO".
- **Nunca:** enviar (salvo el Arranque a agustin@), reenviar, responder, crear/editar/borrar borradores sin pedido, invitar, tocar Google Tasks ni ROADMAP.

### VENTAS · Gerente de Ventas IA
- **Qué hace:** lee (solo lectura) las 4 casillas de ventas, clasifica con IA y manda el resumen diario de gestión comercial. Análisis a pedido.
- **Dónde corre:** sesión `session_01Pa7M7giud2ZzZRiPExnU1u` ("VENTAS") + repo `agustinkoatz/vietur-gerente-ventas` + Google Cloud (proyecto `vietur-gerente-ventas`).
- **Tareas programadas:** no son de Claude.
  - Cloud Scheduler `resumen-diario-1830` (L-V 18:30, sin feriados) → Cloud Run job `resumen-diario`. Mail "Resumen de ventas · <día> dd/mm" (viernes: "diario + semanal") solo a agustin@ (Lula estuvo en copia del 30/11 al 01/12/2026; sale el 02/12 y sigue con su mail de las 9:28).
  - Cloud Scheduler `manana-vendedores-0925` (L-V 9:25, sin feriados) → Cloud Run job `manana-vendedores`. Mail "Tu día · <nombre>" a cada vendedor (~9:28), desde el 1/12/2026.
- **Memoria:** `CLAUDE.md` del repo `vietur-gerente-ventas` + documento de definición https://claude.ai/artifact/DHpYeCTN2KMU7A24h8fATs.
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo archivos nuevos en `decisiones/`).
- **Costo:** ~USD 0,02-0,05 por día L-J, ~USD 0,15-0,25 el viernes (crédito prepago de Anthropic, sin recarga automática).
- **Límites:** solo lectura de casillas; envío solo a agustin@. Desde el 30/11/2026 también manda mails a los vendedores (ventas@, ventas1@, ventas3@, ventas5@), aprobado por Agustín. Escribe en la PLANILLA COTIZACIONES, solo en la pestaña "2026 IA" (desde el 30/11/2026, en prueba). Pedidos de IA > USD 0,50 piden OK.

### NEWTON · Newton PM
- **Qué hace:** sigue el desarrollo de Newton en Trello y manda el resumen semanal. Una vez por mes, cuando NEWTON PROV se lo pide, releva el mes anterior completo y le pasa las novedades generales para proveedores (`estado/newton-prov/novedades-AAAA-MM.md`, AAAA-MM = mes relevado).
- **Dónde corre:** sesión `session_01Pa7M7iGhqNWQFj1a8omqsq` ("NEWTON PM").
- **Tareas programadas** (en su sesión):
  - "Newton PM - Resumen semanal viernes" · `trig_016aycM1ajNRYeRc9SQyrvBU` · viernes 17:30. Manda el resumen a Agustín y deja la versión para Alberto como borrador en Gmail. Termina con "Sale a Alberto a las 18:30, salvo que me digas que no".
  - "NEWTON PM · Menciones en Trello sin respuesta" · `trig_01QnYAGCrY9zKW3Zhan6fAcJ` · L-V 10:41 (desde el 10/12/2026). Avisa por ADA solo si alguien del equipo de Newton le preguntó algo a Agustín en Trello y lleva más de 48 h hábiles sin respuesta. Latido en `estado/latidos/newton-menciones.md`.
  - "Newton PM - Envío a Alberto viernes 18:30" · `trig_01QgcieEgA7bALfzSVqeLh5e` · viernes 18:30. Manda el borrador salvo que exista `estado/newton/veto-AAAA-MM-DD.md`, que NEWTON PM crea si Agustín le dice "no a Alberto" (chat o ADA).
- **Memoria:** Google Doc "Newton | Historial de resúmenes semanales" (`1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w`).
- **Bitácora:** conectado desde el 25/11/2026 (lee todo; escribe solo archivos nuevos en `decisiones/`).
- **Límites:** el resumen a agustin@ (17:30) y la versión informativa a Alberto (acrupnicoff@, 18:30, con ventana de veto) desde la casilla de Agustín y con su firma. Trello en lectura.
- **Ojo:** no archivar su sesión: ahí caen el resumen y las consultas ad hoc.

### BRIEFING · Briefing diario (Infobae + Ladevi)
- **Qué hace:** arma el briefing de noticias e inteligencia competitiva y se lo pasa a GMAIL para el Arranque.
- **Dónde corre:** sesión fija `session_01Pa7M7gHiJ319EMBtzSQ75M` ("BRIEFING", Sonnet), desde el 07/12/2026. Antes cada corrida abría una sesión nueva, que no tenía permiso para mandarle mensajes a GMAIL. La sesión BRIEFING vieja `session_01Pa7M7gDtccV2jDxkGqR5R7` (Opus) quedó archivada el 07/12/2026 a pedido de Agustín ("no quiero sesiones duplicadas").
- **Tareas programadas:**
  - "Briefing diario | Infobae + Ladevi" · `trig_01GsdWzuDzdsteuTEMfDfCWo` · L-V 8:05 (desde el 04/12/2026; antes todos los días 8:32; en la sesión fija desde el 07/12/2026). En día hábil no manda mail: le pasa el briefing a GMAIL por send_message. En feriado manda su mail como antes.
- **Bitácora:** la sesión tiene el repo, pero las corridas diarias no lo leen, para no subir el costo. Su prompt lo mantiene ORQ (copia en `prompts/`).
- **Límites:** solo manda mail en feriados (o si no pudo pasárselo a GMAIL), con control de duplicados. Sábados y domingos no corre (Agustín, 04/12/2026).

### NEWTON PROV · Proveedores Newton
- **Qué hace:** todos los meses toma los datos de cada proveedor que salen de Newton (cantidad de circuitos y demás) y le manda a cada proveedor su actualización mensual de Newton, con novedades generales de Newton. News informativo para hacer campaña con Newton.
- **Dónde corre:** sesión `session_01Pa7M7i97fwxLBfwMHLkSJh` ("NEWTON PROV", Opus), desde el 07/12/2026.
- **Circuito:** cada mes lee el informe de proveedores del Drive, le pasa a Agustín por ADA las novedades de NEWTON PM para aprobar y manda un mail HTML por proveedor desde agustin@ (detalle en `dominios/NEWTON_PROV.md`).
- **Tareas programadas** (en su sesión):
  - "NEWTON PROV · Revisión informe mensual (10 al 15)" · `trig_01ABcwqNS3XsojyaDA6srkZ5` · días 10 al 15 de cada mes, 16:17. Busca el informe que sube Gustavo Cabral; si el 15 no está, avisa por ADA. Con el informe, pide novedades a NEWTON PM y se las pasa a Agustín por ADA. Latido en `estado/latidos/newton-prov.md`. Prompt en `prompts/newton-prov-revision-mensual.md`.
- **Flujo:** NEWTON PM le pasa por send_message las novedades generales lanzadas en el mes (nunca algo propio de un proveedor).
- **Memoria:** `dominios/NEWTON_PROV.md`.
- **Bitácora:** conectado desde el 07/12/2026 (lee todo; escribe en `decisiones/` y en su copia de `prompts/`).
- **Límites:** autorización permanente desde el 07/12/2026 (ver REGLAS): con las novedades aprobadas por Agustín, salen directo los mails a los proveedores con circuitos. Los casos raros no salen sin su OK. Redacta con la skill `agustin-koatz-voz`. Nada de un proveedor va a otro.

### EDUVIE
- **Qué hace:** arma y opera la automatización de los Eduvie (capacitaciones por Zoom a agencias, 50 a 90 inscriptos): Formulario de Google con estética VIE, invitación de calendario con invitados ocultos, recordatorios, encuesta y certificado PDF, todo desde eduvie@ (alias de Naty).
- **Dónde corre:** sesión `session_01Pa7M7gxaPZPw6rF3DnVNtV` ("EDUVIE", Opus), desde el 07/12/2026. El pedido lo tomó GMAIL (decisiones/2026-12-07_1525_gmail.md).
- **En producción desde el 07/12/2026 (~16:40):** proyecto de Apps Script "EDUVIE · Automatización" en la cuenta de Naty (desarrollo@), con disparador propio `tick()` cada 5 minutos. No es una tarea de Claude: no usa el plan, ni sesión, ni conectores. Mails desde eduvie@ ("Enviar como" de Naty); las invitaciones las organiza Naty.
- **Cómo se usa:** Naty carga una fila en la Hoja "Calendario EDUVIES" (fecha, hora, edición, temática, disertante, link de Zoom). En hasta 5 minutos el script crea formulario, encuesta, planilla de inscriptos y palabra clave, y avisa "Formulario listo" a Naty y a Cinthia. Después: confirmación con invitación (invitados ocultos), recordatorios 24 h y 1 h, encuesta al terminar (abierta 7 días) y certificado PDF si la clave coincide. Errores por mail a agustin@ y estado en la columna M de la Hoja. Detalle en `dominios/EDUVIE.md` y `respaldos/eduvie/INSTALACION.md`.
- **Tareas programadas de Claude:** ninguna.
- **Memoria:** `dominios/EDUVIE.md`. Código en `respaldos/eduvie/`.
- **Bitácora:** conectado desde el 07/12/2026 (lee todo; escribe en `decisiones/`, `respaldos/eduvie/` y su copia de `prompts/`).
- **Límites:** autorización permanente desde el 07/12/2026 (ver REGLAS) para los mails automáticos con los textos aprobados. Un texto nuevo vuelve a Agustín. Las agencias nunca se ven entre sí.

### VIE NEWS
- **Qué hace:** revisa los textos semanales del VIE NEWS que llegan de producto@, producto1@ o producto2@ y propone correcciones para Agustín y un mensaje listo para quien los mandó.
- **Dónde corre:** sesión `session_01Pa7M7gLunZMuKat5FFgVVh` ("VIE NEWS").
- **Corre por evento** desde el 04/12/2026: GMAIL detecta los textos de Producto y se los pasa por send_message. Procedimiento en `estado/fase2-textos/VIE_NEWS_por_evento.md`.
- **Tareas programadas:** ninguna fija: corre por evento, cuando GMAIL le pasa los textos de Producto (ver `estado/fase2-textos/VIE_NEWS_por_evento.md`). Control de corte única `trig_01XR3ywVRJyag9YSEX5xYfa9` · 18/12/2026 19:00: cuenta las correcciones que Producto aceptó.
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
- **Dónde corre:** sesión `session_01Pa7M7iN7GeaRqEvm1b6nBL` ("REPORTE EM").
- **Tareas programadas:** ninguna. Arranca cuando GMAIL detecta el reporte (llega entre el 1 y el 5 de cada mes) y le avisa, o a pedido de Agustín.
- **Memoria:** `dominios/REPORTE_VENTAS_EUROPAMUNDO.md`.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe solo archivos nuevos en `decisiones/`).
- **Límites:** Gmail en solo lectura; mails solo con OK de Agustín. Solo toca la solapa VENTA EUROPAMUNDO.

### MINUTADOR
- **Qué hace:** minuta las Google Meet de Agustín con la transcripción de Tactiq (desde el 03/12/2026), guarda la minuta como Doc en la carpeta Minutas con su fila en la pestaña MINUTAS del Tablero y le pasa los accionables a GMAIL.
- **Dónde corre:** sesión `session_01Pa7M7g2Na4ZgaoacJGgF67` ("MINUTADOR").
- **Tareas programadas:** ninguna desde el 10/12/2026 (Agustín: sin revisiones programadas). Trabaja por evento: lo despierta el detector de Tactiq del script de Google por el PR buzón `vietur-bitacora#3` (al que está suscrita), o Agustín por ADA ("minutá la de recién" o un dictado). Procedimiento en `prompts/minutador_por_evento.md`. Las tareas de 12:13/16:13 (`trig_012PazVzVcQJu5gBwPhj7tRw`) y 18:10 (`trig_01FDHm4n5zbCxA429dmonsiJ`) quedaron apagadas y se borran con el OK de Agustín (el borrado elimina los chats de sus corridas); el corte del 17/12 ya se borró.
- **Estado:** en producción desde el 27/11/2026. La única minuta de grabación (MINUTA-2, 30/11) se hizo a pedido por chat, no sola: el circuito automático con Tactiq todavía no armó ninguna minuta sola (al 03/12). Corte el 17/12/2026.
- **Memoria:** `dominios/MINUTADOR.md`.
- **Bitácora:** conectado desde el 27/11/2026 (lee todo; escribe archivos nuevos en `decisiones/` y su copia de `prompts/`).
- **Límites:** no usa Gmail. No carga accionables: se los pasa a GMAIL. La Reunión Gerencial de los jueves la minuta solo a pedido de Agustín por chat y va a Drive, no a MINUTAS.

### LINKEDIN · LinkedIn personal
- **Qué hace:** solo posts del LinkedIn personal de Agustín (ideas, redacción, calendario y publicación por la API oficial). Fuera de alcance: bandeja, comentarios, respuestas e invitaciones.
- **Dónde corre:** sesión `session_01Pa7M7gahkkRwgHP3dNYjqz` ("LINKEDIN"), repo privado `agustinkoatz/linkedin-agente`, environment propio "linkedin-agente" (`env_01MMkagZjts11LwW2ze1CyvT`).
- **Tareas programadas** (todas en su sesión):
  - "LinkedIn · Plan semanal (lunes)" · `trig_01XVQsJnq14kftkk6sK4cZt7` · lunes 9:47. 3 borradores al chat y aviso por ADA. No publica.
  - "LinkedIn · Publicación (ma-mi-ju)" · `trig_01G3GLMAf3yK2N6BtiK5QzxN` · ma, mi y ju 11:07. Publica solo lo aprobado; sin OK, avisa por ADA y no publica.
  - Aviso único de vencimiento del token · `trig_01Fttz4FVnxwEriGg1E41xyA` · 18/01/2027 9:41.
- **Memoria:** `dominios/LINKEDIN.md` y el repo linkedin-agente. Prompts en `prompts/`.
- **Bitácora:** conectado desde el 29/11/2026 (lee todo; escribe archivos nuevos en `decisiones/` y su copia de `prompts/`).
- **Límites:** nada se publica sin OK de Agustín para ese post; solo API oficial; nada confidencial ni inventado; no envía mails. Costo estimado ~USD 6 por mes.

### TELEGRAM · Cartero
- **Qué hace:** solo lleva y trae. Recibe lo que Agustín le manda al bot ADA (texto o audio ya transcrito), elige el agente por tema o por nombre y se lo pasa con send_message, con sus palabras literales. Le confirma a Agustín por ADA "Se lo pasé a X". No hace tareas ni usa conectores.
- **Dónde corre:** sesión TELEGRAM `session_01Pa7M7gQU6wXdhxxmAizURz` (Sonnet), suscrita al PR buzón vietur-bitacora#1, donde el script de Google deja cada mensaje de ADA. Tabla de reparto vigente en `estado/fase2-textos/TELEGRAM.txt` (se la pasó ORQ por mensaje el 04/12/2026). La vieja tarea por API "TELEGRAM · Cartero" la borró Agustín el 04/12/2026. Detalle técnico en `SISTEMA.md`, sección Telegram.
- **Tareas programadas:** ninguna. Lo despierta cada mensaje (1-2 minutos de demora). Entrega con send_message prioridad "next" (desde el 09/12/2026), para que el agente lo lea aunque esté en medio de una tarea.
- **Límites:** no cambia ni resume el texto, no decide por los agentes; si no está claro a quién va, le pregunta a Agustín por ADA. No mergea ni cierra el PR buzón.

## Sesiones que no son agentes

- "SKILL DE REDACCIÓN AK" (`session_01Pa7M7j6DKwDYBhcHx765QF`): armó la skill `agustin-koatz-voz`, que ya está activa en la cuenta. Archivada el 25/11/2026 con OK de Agustín.
- "GMAIL AGENT" (`session_01Pa7M7ecfGShHe2Fa2hUt58`): archivada, reemplazada por GMAIL.

## Cómo registrar un agente nuevo

1. Nombre, qué hace, sesión, tareas programadas (ID y horario), memoria propia, permisos y límites.
2. ORQ le manda el protocolo de arranque y cierre.
3. Archivo nuevo en `decisiones/`: fecha, "alta de agente", quién lo pidió.


Limpieza 04/12/2026 (orden de Agustín, "BORRA TODO LO QUE NO SE USE"): ORQ borró las 46 tareas pausadas o ya disparadas de todos los agentes. Regla desde ahora: lo que se reemplaza o deja de usarse se borra, no se pausa. Las instrucciones de las tareas borradas quedan en `estado/foto-2026-12-04/tareas/` y en `prompts/`.
