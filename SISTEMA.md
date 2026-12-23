# SISTEMA

Cómo funciona hoy el sistema de agentes, con los IDs técnicos. Sin credenciales: las claves y los datos de facturación no van acá.

Última revisión: 23/12/2026 · ORQ (envío como info@; permisos de sesiones). Antes: 14/12/2026 · ORQ (autocompact al 35%; resumen de ventas nuevo). Antes: 11/12/2026 · ORQ (el fondo de la casilla pasa a CASILLA).

## Mapa visual para Agustín
- Wiki "Mapa de tus agentes": https://claude.ai/artifact/JbPz9dWW1EKr3bfQKkVagS (privada). La mantiene ORQ: cuando cambia un agente, un horario o un vencimiento, se actualiza en la consolidación de las 19:37. Fuente en `respaldos/mapa-agentes.html`.

## Mapa del día (hora de Buenos Aires, desde el 04/12/2026)
| Hora | Qué | Quién |
|---|---|---|
| 8:05 L-V | Arma el briefing y se lo pasa a CASILLA (en feriado, mail aparte) | BRIEFING |
| 8:20 L-V | Mail "BRIEFING + ARRANQUE DEL DÍA": primero el briefing, después el arranque, todo con el HTML original del briefing (desde el 10/12) | CASILLA (desde el 11/12/2026) |
| 9:25 L-V sin feriados | Mail "Tu día" a cada vendedor (~9:28) | VENTAS (Google Cloud) |
| 9:47 lun | Plan semanal de LinkedIn (3 borradores al chat) | LINKEDIN |
| 10:12 jue | Carga de presupuestos de particulares en el Sheet de Davetur, aviso por ADA | PRESUPUESTOS EM |
| 11:00 a 11:30 jue | Envío de mails desde ventas@davetur.com.ar (Apps Script) | Sheet de Davetur |
| 11:07 ma, mi, ju | Publicación de LinkedIn (solo posts aprobados) | LINKEDIN |
| 12:20, 16:20 y 19:10 L-V | Pasadas de barrido (lo que mandó Agustín, borradores, agenda, BACKLOG, mails no importantes), sin mails; textos de Producto a VIE NEWS | CASILLA (desde el 11/12/2026; antes una sola de GMAIL a las 14:20) |
| 8:20 a 19:00 L-V | Vigía de la casilla: despierta a CASILLA por mails importantes y por lo que manda Agustín (desde el 21/12/2026; el Calendar viaja con esos avisos) | Script TELEGRAM · ADA → CASILLA |
| 8:00 a 22:00 L-V | Detector de Tactiq: despierta a MINUTADOR cuando hay una transcripción nueva | Script TELEGRAM · ADA → MINUTADOR |
| 17:30 vie | Resumen de Newton a Agustín y borrador para Alberto | NEWTON PM |
| 10:41 L-V | Avisa por ADA si alguien le preguntó algo a Agustín en Trello y lleva más de 48 h sin respuesta | NEWTON PM |
| 18:30 vie | Sale el resumen a Alberto, salvo veto | NEWTON PM |
| 18:30 L-V sin feriados | Mail "Resumen de ventas" a Agustín, solo si hay casos (semanal: primer día hábil 9:28) | VENTAS (Google Cloud) |
| 16:17, días 10 al 15 de cada mes | Busca el informe de proveedores en Drive; con el informe, novedades a Agustín por ADA y, con su OK, mails a proveedores a la mañana | NEWTON PROV |
| Cada 5 min | Automatización de los Eduvie (Apps Script en la cuenta de Naty, desarrollo@; no es de Claude) | EDUVIE |
| 19:37 L-V | Control de latidos y consolidación de decisiones/; los viernes, respaldo en Drive | ORQ |
| 14:53 dom | Control semanal de agentes (tareas reales contra AGENTES.md) | ORQ |
| Primer día hábil desde el 2 de cada mes, 10:13 | Revisión mensual del sistema (lista sí/no) | ORQ |
| Por evento | VIE NEWS (cuando CASILLA le pasa los textos de Producto), TELEGRAM (cada mensaje de ADA), REPORTE EM (cuando CASILLA le pasa el reporte), GMAIL (cuando Agustín le escribe) | |

## Cuentas
- Claude: cuenta del Gmail personal de Agustín (en las 2 notebooks y el iPhone). Con la cuenta de VIETUR no se ven las sesiones.
- Trabajo: agustin@vietur.com.ar (Gmail, Calendar, Drive, Docs conectados en claude.ai).
- GitHub: usuario `agustinkoatz`. Repos privados: `vietur-bitacora` (esta bitácora), `vietur-gerente-ventas`, `linkedin-agente`, `vietur-blog`.

## Tablero (centro de comando, desde el 09/12/2026)
FUPS, BACKLOG, ROADMAP y MINUTAS viven en la planilla de Google Sheets **"VIETUR · Tablero"** (Drive de agustin@, carpeta 5. Agentes IA). Es la única fuente: Notion no se usa más y sus bases se borraron el 09/12/2026 (Agustín, `decisiones/2026-12-09_1500_orq.md`, `decisiones/2026-12-09_1535_orq.md` y `decisiones/2026-12-09_1600_orq.md`).
- spreadsheetId `1C8EsyIp3HrdflWiY5vHdkH8gDXvmMe7eVyZcAchEhN4` · link https://docs.google.com/spreadsheets/d/1C8EsyIp3HrdflWiY5vHdkH8gDXvmMe7eVyZcAchEhN4/edit · link a una pestaña: `…/edit#gid=<gid>`.
- Dos tipos de pestaña:
  - **Vistas, para Agustín** (las primeras, solo lectura, se ordenan solas con una fórmula: lo abierto arriba y lo cerrado o hecho abajo): `FUPS · vista` (gid `1085923808`: Respondieron, Esperando y Cerrado, por Próximo FUP) · `BACKLOG · vista` (`369782113`: lo abierto por Fecha y Hecho abajo) · `ROADMAP · vista` (`722946456`: En curso, Idea y Hecho) · `MINUTAS · vista` (`1726976342`: la más nueva arriba). Nadie escribe en las vistas: tienen protección con aviso. Los links que se le pasan a Agustín (Arranque, avisos) van a las vistas.
  - **Datos, para los agentes**: `FUPS` (gid `1085923807`) · `BACKLOG` (`369782112`) · `ROADMAP` (`722946455`) · `MINUTAS` (`1726976341`) · `HISTORIAL` (`515151515`). Las filas quedan fijas en orden de alta y no se ordenan nunca: cada ID está siempre en la misma fila.
- Columnas de datos (fila 1 = encabezado, congelada; el orden no se cambia):
  - **FUPS** A ID (F-001…) · B Tema · C Persona · D Tipo (Equipo, Dirección, Externo) · E Estado (Esperando, Respondieron, Cerrado) · F Prioridad (Alta, Normal) · G Próximo FUP · H Último movimiento · I Mail (link completo al hilo) · J Notas · K Creado.
  - **BACKLOG** A ID (B-001…) · B Tarea · C Tipo (Tarea, Decisión, Idea) · D Estado (Pendiente, En curso, Hecho) · E Prioridad (Alta, Media, Baja) · F Fecha · G Hora (HH:MM, solo si tiene horario) · H Repite (Cada miércoles, Cada jueves, Mensual día 1, 5, 7 y 25) · I Notas · J Creado.
  - Repetitivas de BACKLOG hoy: Minuta Reunión Gerencial y FUP Tareas Reunión Gerencial Pasada (jueves; en el Calendar la Reunión Gerencial figura como "Reunión Planificación", la carga Vanesa: si está ese evento, la Gerencial se hace, decisiones/2026-12-17_0900_orq.md) · Comisiones Dpto Comercial y Factura VIE (día 1) · Numbers (día 7) · Ingresos/Egresos Newton y Facturación WL Newton (día 25).
  - **ROADMAP** A ID (R-001…) · B Iniciativa · C Área (Comercial, Marketing, Prensa, Tecnología, Equipo) · D Estado (Idea, En curso, Hecho) · E Horizonte (Este trimestre, Próximo trimestre, 2027, Sin definir) · F Notas · G Creado.
  - **MINUTAS** A ID (MINUTA-1…) · B Fecha · C Hora · D Reunión · E Tipo (Equipo, Dirección, Externo) · F Participantes · G Temática · H Accionables (Pendiente de pase, Enviado a GMAIL, Cargados, Sin accionables) · I Cant. · J Minuta (Doc) · K Grabación (link del Doc de Tactiq o de la transcripción) · L Evento Calendar.
  - **HISTORIAL** A Fecha (AAAA-MM-DD) · B ID (F-, B- o R-) · C Agente · D Qué pasó (una línea) · E Link (hilo, minuta o evento).
- Validación estricta (desplegables) en las columnas de lista: Tipo, Estado, Prioridad, Área, Horizonte y Accionables. Ojo: solo frena en la interfaz, la API acepta cualquier valor (prueba de GMAIL, 09/12/2026). Por eso cada agente compara el valor con la lista de arriba antes de escribir, y un formato condicional pinta en rojo la celda con un valor fuera de lista. Persona y Repite son libres.
- Cómo se lee y se escribe (conector Google Sheets):
  1. Leer: una sola llamada `get_values` por pestaña de datos, con todas las filas y sin Notas: FUPS `A1:I`, BACKLOG `A1:H`, ROADMAP `A1:E`, MINUTAS `A1:L`. Las Notas se leen solo de la fila que hace falta, por ID (ej. `FUPS!J12`). El control de duplicados antes de un alta se hace con ID, Tema y Mail. "Hoy y atrasadas" = Estado distinto de Hecho/Cerrado y Fecha (o Próximo FUP) menor o igual a hoy.
  2. Fila nueva: `append_values` en `<PESTAÑA>!A1` con todas las columnas en orden (FUPS 11 valores, BACKLOG 10, ROADMAP 7, MINUTAS 12). ID = el siguiente correlativo al más alto de la columna A (F-067, B-095, R-017, MINUTA-15…). Creado = fecha de hoy. Si el alta viene de una minuta, el link de la minuta va en Notas.
  3. Actualizar: la fila de un ID es fija (número de fila = posición en la lectura, contando el encabezado como 1). Se escribe con `update_values` solo en las celdas que cambian (ej. `FUPS!E12:H12`). No hace falta releer antes de cada cambio ni ordenar después.
  4. HISTORIAL: cada movimiento de un FUP, BACKLOG o ROADMAP (alta, cambio de estado o fecha, respuesta, cierre) es un `append_values` de una fila en `HISTORIAL!A1`. La historia de un ítem se ve filtrando HISTORIAL por ID.
  5. Notas: es un resumen corto del estado actual. Se reescribe solo si cambia el fondo del tema; el día a día va a HISTORIAL. Las notas largas que ya están quedan como están.
  6. Fechas siempre como texto `AAAA-MM-DD` y horas `HH:MM`. Los valores de las listas, escritos exactos.
  7. Nunca se borran filas ni columnas, no se cambia el orden de columnas ni el formato, no se ordenan las pestañas de datos y no se escribe en las vistas. Lo cerrado queda con Estado = Hecho/Cerrado.
- Formato: encabezado azul, franjas, filtros, fechas vencidas en rojo y las de hoy en amarillo (sobre lo abierto), lo cerrado en gris. Encabezados sin cortar palabras (ajuste en recorte, alto 30): si se agrega una columna, ensancharla para que entre el título.

## Google Calendar (agustin@vietur.com.ar)
- Colores: reuniones en azul por defecto, personales en violeta. El verde de día completo (colorId 10) ya no se usa: si aparece, va a BACKLOG.

## Gmail
- Link estándar a un hilo: `https://mail.google.com/mail/?authuser=agustin@vietur.com.ar#all/THREAD_ID`
- Equivalencias dominio → etiqueta: europamundo.com → Europamundo · tije.travel → TIJE · e2etravelsolutions.com (B2) → TIJE · tauruszone.com → Taurus · abreutours.com → ABREU · nites.travel → Nites · sudameria.com.ar → Sudameria · vemsadmc.com → Vemsa · splendidtravel.info → Splendid (+ "Fam Dubai 20/11/2026") · dubaidet.ae → Of de Turismo Dubai · tucanotours.com.ar → Tucano Tours · reps-group.com → Avis · conexiontravel.com → Conexion Travel · pipeline.es → Orbis · gotravelres.com → Viajes Fama MX · tktravel → TKT Travel · Comunidad VIETUR → Comunidad Vietur · CVs → Curriculums · producto@buscadornewton.com.ar → Eduardo Denuble · pricenavigator/Nemo → Reservas Nemo · Wamos → Wamos · Report → Report · Matías Yaskowiak → su etiqueta · EDUVIE → Eduvie Academia 2026 · erkitech.com y erkitech.com.ar → Erkitech.
- IDs de etiquetas: se sacan con `list_labels` en cada pasada (no se copian acá para que no queden viejos).
- Permiso de envío del conector de Gmail: queda en "permitido". Lo usan BRIEFING, NEWTON PM, GMAIL, CASILLA y los envíos programados. No se cambia sin avisar a ORQ (el 27/11 un briefing quedó en borrador por esto).
- Etiquetas de otros agentes: "VIE NEWS-revisado" (VIE NEWS), "GEA-procesado".
- Agustín puede mandar como info@ desde su Gmail ("Enviar como"). Para un mail que sale desde info@, el agente deja el borrador y él cambia el remitente al enviarlo (informado por GMAIL, 23/12/2026; verificado en Enviados con los 11 mails de premios).

## Drive
- Carpeta de minutas de la Reunión Gerencial: `1dsW2gnjW48E0Pso2fg49q1iMsXdBfqJS`.
- Mi unidad: 1. Comercial `1ksyK3S_9Y7sEMWqIHDOEYB7ZpP54X1xe` · 2. Newton `1d7JAnbkJgWjFhR-1vJL6ggP5WjM1dXiD` · 3. Eventos `1niMottCYcfASfvttBYQ72nuv0yRlkKoR` · 4. Proyecto B2 `17hJn4-GRMzdyI42TBJZG46c0mdXp58pq` · 5. Agentes IA `1qLskR2HbznE4-k3vg-AB5QXSUGxDa58C`.
- La carpeta "Agencias" es de la oficina: no se toca nunca.
- Informe mensual de proveedores de Newton (lo sube Gustavo Cabral entre el 10 y el 15): carpeta `1tfoouG7HyfnYK2rFFaUOsqxTokEJ1r--` → DATOS 2026 `1GCIgkeSkNfg0eSGtrkrFOVAfUsin1jtZ` → carpeta del mes → "01 - Informe de Proveedores Newton - MMM AAAA.xlsx" (solo la hoja 1). En 2027, buscar DATOS 2027 por nombre. Lo lee NEWTON PROV.
- Planilla "Contactos de proveedores - VIETUR" `1Xysreeu37VljG6Q7S28KMYEc5oToCka-asjMMwbDGdo`, pestaña Contactos. La lee NEWTON PROV cada mes.
- Docs de agentes (en 5. Agentes IA): "Memoria del agente – Gmail" `1eJrexoM6_PfZcD_k-jIhbwG3_HsJNdgAfF3jGde6lH8` (histórico cuando se apruebe la bitácora) · "Newton | Historial de resúmenes semanales" `1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w` · respaldo "briefing.py" `1QUbGAHiyQSjkrmbUbfKIb2XGQ21WNInA` (desactualizado, versión del 23/11).
- Respaldo semanal de esta bitácora: carpeta "Respaldos bitácora" `1Gx0qqXyMI5CCXYqDcNx2-P6GqjRFRXLN` (dentro de 5. Agentes IA). ORQ sube los viernes un Doc nuevo "BITÁCORA – respaldo DD/MM/AAAA". La versión que manda es la de GitHub.
- Respaldo del script del briefing: `respaldos/briefing/` de este repo (el de Drive está desactualizado).
- Manual de voz (respaldo de la skill): Google Doc `1jKZeyYBfFHyHsfyap2GqBaqzP4gwFBnooxBFMGe4lZE`.

## MINUTAS y transcripciones
- Cada minuta es un Google Doc en la carpeta **"Minutas"** `1ONnQILhP544c4sTUTqM-zo2nGQLeFBqH` (dentro de 5. Agentes IA), con título `AAAA-MM-DD · <Reunión> (MINUTA-N)`, y una fila en la pestaña MINUTAS del Tablero (columnas en "Tablero"). El link de la minuta es el del Doc (columna J).
  - Formato del Doc: título (la Reunión) · línea "MINUTA-N · dd/mm/aaaa HH:MM hs · Tipo" · Participantes · Temática · links a Grabación y Evento de Calendar · separador · origen (transcripción, dictado, sin grabación) · "Resumen" (viñetas cortas) · "Accionables" (qué, responsable, fecha y destino sugerido). Se crea subiendo Markdown con `create_file` (contentMimeType `text/markdown`, parentId de la carpeta Minutas): Drive lo convierte en Doc con títulos y viñetas.
  - Las de la Reunión Gerencial siguen aparte (carpeta de Drive de la sección Drive).
- Tactiq (desde el 03/12/2026): extensión de Chrome sin bot; transcripciones como Google Docs en la carpeta de Drive "Tactiq Transcription". Conector "Tactiq" en Claude, solo para listar reuniones (leer el contenido pide el plan Team). En la pestaña MINUTAS, Grabación guarda el link del Doc de Tactiq.

## Dueño único por tipo de mail
Cada tipo de mail lo procesa un solo agente. Hoy es solo documentación: los filtros y etiquetas de Gmail quedan para OK de Agustín (Agustín, 04/12/2026).
| Tipo de mail | Dueño |
|---|---|
| Textos de Producto para el newsletter (producto@, producto1@, producto2@, "Textos Resumen Semanal" o "VIE NEWS") | VIE NEWS |
| Reporte mensual de ventas de Europamundo ("Reporte de Ventas VIETUR (ARGENTINA) del … al …") | REPORTE EM |
| Lo que hoy usa NEWTON PM | NEWTON PM |
| Respuestas de los vendedores al "Tu día" con correcciones (llegan a agustin@) | VENTAS (CASILLA o GMAIL se las pasan, decisiones/2026-12-11_1015_ventas.md) |
| Todo lo demás | CASILLA (lo procesa) y GMAIL (se lo muestra a Agustín en la bandeja) |

## Eduvie (desde el 07/12/2026)
- Apps Script independiente "EDUVIE · Automatización" en la cuenta de Naty (desarrollo@), disparador `tick()` cada 5 min. Mails desde el alias eduvie@ ("Enviar como" de Naty). Código y guía de restauración en `respaldos/eduvie/` (INSTALACION.md). Para editar el script, script.google.com en incógnito con solo la cuenta de Naty.
- Hoja "Calendario EDUVIES" `1Aet3MRQf_wvTWcdIqx91IBRE--K1clwwps6VlAQxU2w` (dueño agustin@, Naty editora). Solapas "Calendario EDUVIE <año>", datos desde la fila 3. Columnas J a M: palabra clave, link encuesta, texto certificado, estado automatización.
- Carpeta base "EDUVIE · Automatización" `1GCAlDZ76H9p7j6iIJ5_h3uuqSRySnsPP` (Drive de Naty, agustin@ editor; una subcarpeta por Eduvie).
- Modelo de inscripción `1CBFMLwzPEt0t9E4V9EhIz2uzlmroHrQ8fIqaGBg6Clw` · modelo de encuesta `1dpSA69Q5qDJ7_we2NS0pKbaixN0vjJtYLQEGrRW1m0c`.
- Plantilla del certificado (Slides, con el N° de Eduvie, desde el 09/12/2026) `1y_-afV9K43MQ3E6-LsB0DvVCXVeqkxmf4fyb0lkvt5Y` y fondo `1wBkJzgQ8D7e0wdscAfdYuMY5ffeL1fZn`, en la carpeta del Calendario EDUVIES. Logo de los mails `1efVmw58HVde3bYZGZzr9hAIpbRrbZQ3H`.
- Excel viejo `1hZXsUreCRK35rtGGy_rVtkDWzob0rmrg` (dueña producto@), renombrado "Descartar - Calendario EDUVIES.xlsx". Lo borra Cin cuando vuelva de viaje.

## Davetur (línea propia, separada de Comercial VIETUR)
VIETUR es mayorista B2B y no le vende al público. Los particulares que cotizan en el portal de Europamundo se contactan desde Davetur (ventas@davetur.com.ar), que funciona como agencia minorista. Piezas de la línea: PRESUPUESTOS EM (carga de los jueves 10:12) y el Sheet de Davetur con su Apps Script (mails de los jueves 11:00 a 11:30). IDs abajo, en "Europamundo".
- Pendiente: el candado de validación del Sheet antes de los mails de los jueves (la autorización permanente de esos mails rige igual).

## Europamundo
- Portal: europamundo-online.com (hosts permitidos en el environment Default). Usuario dedicado; la clave vive solo en el prompt de `trig_01HRnXfeumK9A7XtuggHyYtd`.
- Sheet "Davetur_Listado_de_Presupuestos" `15746MMuwXqj_K7YLjSuYiu2JFs-NjL67EfNEXdsp96Y`, pestaña "Listado de Presupuestos (1)" (sheetId 255600384). Columnas A presupuesto, B viaje, C fecha viaje, D plazas, E país, F email, G particular/agencia, H fecha presupuesto, I validez, J estado (ENVIADO), K y L fechas.
- Apps Script del Sheet (corre como ventas@davetur.com.ar): onOpen (menú DAVETUR), enviarPrueba, enviarMails (botón), enviarMailsAutomatico (tope 80, resumen por mail), instalarEnvioAutomatico, obtenerFirmaGmail, crearMail, enviarPorGmailApi, avisar_. Remitente "Ventas | Davetur", asunto "Consulta sobre {circuito}", firma de Gmail de esa casilla. El código vive solo en el Sheet.
- Cuentas: agustin@biotour.com.ar (Google conectada a Claude, edita el Sheet); ventas@davetur.com.ar (envía, dueña del script); agustin@vietur.com.ar (pruebas y resúmenes).
- Planilla "Numbers" `1SMn0HxPXJbPnh9jfFzmwfnXF1hQ5AnGC1olis3M7yIs`, solapa VENTA EUROPAMUNDO (sheetId 905120001), después de PAX VIAJADOS POR DESTINO.
- Reporte de ventas mensual: lo manda comercial@europamundo.com a Alberto, Vanesa y Carmen Ramírez, asunto "Reporte de Ventas VIETUR (ARGENTINA) del … al …", entre el día 1 y el 5.

## Trello (Newton)
- Tablero "DESARROLLO NEWTON": https://trello.com/b/ubQB5nDv/desarrollo-newton · ARI `ari:cloud:trello::board/workspace/656f1bc2526ec54b5e36d4e1/6ac3c8b15f4ee3fae6169f92`.
- Listas: SPRINT 1 `6ac3c8b25f4ee3fae6169f98` · MEJORAS - ROAD MAP `6ad150965d29587cceacac24` · PRIORIDAD `6ac3caab87c53bfa0ac8247e` · EN PROCESO `6ac3c8b25f4ee3fae6169f99` · TERMINADOS MES 1 `6ac3c9677706750d52070518` · TERMINADOS MES 2 `6aea273c032e8d441d60f8c3` · PENDIENTE DE RESPUESTA CLIENTE `6ac420c768a3aa91155d39f3` · INFORMACION `6ac3c8ef20a8d43a55343152` · MEJORAS ROAD MAP FINALIZADO `6ae252b8acdc3dacfe8cdca5`.

## Claude Code en la nube
- Plan de Claude de Agustín: Max de USD 100 (03/12/2026). Sin cobros extra; si se agota el límite, se frenan todos los agentes. El costo de cada sesión (cost_usd) es consumo del plan a precio de lista, no una factura.
- Environment "Default" `env_01Nsza3Uv6Gkb1kr1aumtVw4` (personal): red limitada + infobae.com, www.infobae.com, argentina.ladevi.info, europamundo-online.com, script.google.com y script.googleusercontent.com. Su setup script instala `/opt/briefing/briefing.py`.
- Environment "linkedin-agente" `env_01MMkagZjts11LwW2ze1CyvT` (personal): hosts de PhocusWire, Phocuswright, Ladevi e Infobae; el token de LinkedIn vive ahí como network secret. PhocusWire bloquea la descarga directa (Cloudflare) y se lee con el buscador web.
- Conector Gmail de la tarea del briefing: `0d2eed2b-963c-49f7-a394-e218ff236d20`.
- Permisos de conectores por herramienta: claude.ai/customize/connectors. Si Gmail pide "sign in again", Agustín desconecta y reconecta Gmail en claude.ai.
- Resumen de contexto (autocompact) al 35%, ~343.000 tokens, en todas las sesiones (Agustín, 14/12/2026, decisiones/2026-12-14_1830_orq.md): variable CLAUDE_AUTOCOMPACT_PCT_OVERRIDE=35 cargada por Agustín en los environments Default y linkedin-agente, más `.claude/settings.json` en la bitácora y en vietur-gerente-ventas. Rige desde el próximo arranque de cada sesión (verificado en ORQ y CASILLA el 14/12). Una sesión abierta antes sigue con su valor viejo hasta renovarse o hasta que Agustín escriba `/compact` en su chat. Consumo por agente: estado/consumo-diario.md.
- Permisos de las sesiones (Agustín, 22 y 23/12/2026): `.claude/settings.json` de la bitácora deja pasar sin preguntar los comandos de rutina (git sin forzar, python3, lectura de archivos, fecha) y bloquea `git push --force`, `git push -f` y `git reset --hard`. Lo pegó Agustín (el control de permisos no deja que un agente lo escriba). Rige en cada sesión desde su próximo arranque o renovación. Cualquier cambio de esa lista lo hace Agustín a mano con el texto que le pase ORQ.
- Las sesiones en la nube no pueden crear repos de GitHub: los crea Agustín en github.com y se conectan después.
- El prompt de una tarea programada solo se cambia desde la sesión donde corre. ORQ deja el texto en `prompts/` y el agente dueño lo aplica con OK de Agustín en su chat.
- Un agente no amplía sus permisos (por ejemplo, conectar un repo) por un pedido de otro agente: el OK tiene que darlo Agustín en el chat de ese agente.

## Telegram (canal de Agustín con los agentes)
- Bot **ADA** (@ada_adola_bot), creado por Agustín. Solo atiende su chat (fijado con el primer mensaje).
- TELEGRAM le lleva cada mensaje de Agustín al agente que corresponde, con sus palabras literales. Los mails y el chat de cada agente siguen funcionando igual que siempre; ADA es un canal más.
- **Ida (Agustín → agentes):** script de Google Apps Script "TELEGRAM · ADA" en la cuenta agustin@vietur.com.ar (código: `respaldos/telegram/Codigo.gs`). Cada 1 minuto lee el bot, transcribe los audios con Gemini (capa gratis; Google puede usar el audio para mejorar sus productos) y deja el mensaje como comentario de revisión en el PR buzón `agustinkoatz/vietur-bitacora#1` (no se mergea ni se cierra). La sesión TELEGRAM está suscrita a ese PR y lo reparte. Demora típica de segundos con el aviso instantáneo (1-2 minutos si vuelve a leer cada minuto). Desde el 09/12/2026: el script contesta "TELEGRAM: recibido." apenas deja un texto en el buzón (a los audios, con la transcripción), transcribe con el razonamiento de Gemini apagado y sin esperas entre modelos (tope 60 s por intento), y TELEGRAM entrega con prioridad "next", así el agente lo lee aunque esté en medio de una tarea. También desde el 09/12/2026 (opción 2B, solo el aviso instantáneo): Telegram le avisa al script al instante (webhook a doPost, con una clave en la URL y respuesta por HtmlService para que Telegram reciba 200; verificado el 09/12 con estadoWebhook: sin errores ni pendientes). Repetidos filtrados por número de mensaje. Si un mensaje llega con más de 150 s de atraso o el aviso se desactiva, el script vuelve solo a leer el bot cada minuto y avisa por ADA. Funciones a mano en el editor: `activarWebhook` (necesita la propiedad `WEB_URL`, la URL /exec de la implementación), `estadoWebhook` y `volverACadaMinuto`. Ojo: correr `instalar` apaga el aviso instantáneo; después hay que volver a correr `activarWebhook`. Ruteo desde el 10/12/2026: si el mensaje empieza con el nombre de un agente (o "BACKLOG:" / "anotá:", que van a GMAIL), o contesta con "responder" un mensaje firmado por un agente, el script agrega "DESTINO: <AGENTE>" (y "EN RESPUESTA A") y TELEGRAM lo entrega sin adivinar. Desde el 11/12/2026 (código pegado y probado por Agustín ese día) alcanza con el nombre al principio sin signo ("GMAIL backlog ...", "@minutador ..."); los nombres que son palabras comunes (ventas, casilla, telegram) sin signo cuentan solo en MAYÚSCULAS o con @. Sin destinatario, ADA pregunta "Para quién?" y lo manda con el nombre que conteste Agustín; si no contesta en 30 minutos, va a TELEGRAM sin destino. Como esto corre también por doPost, cada cambio de código pide publicar una versión nueva de la implementación web (la URL no cambia).
- **Vuelta (agentes → Agustín):** cualquier sesión le escribe a Agustín por ADA con:
  `curl -sL "https://script.google.com/macros/s/AKfycbyjyuXC2Q7KEi7V9buG2I57kVjcCvWAbnmNHfCEQpVfq-HX5p6vqVgaLy9r9mXmyw42SQ/exec" -H "Content-Type: application/json" -d '{"from":"AGENTE","text":"..."}'`
  Responde `{"ok":true}`. No usar `-X POST` (rompe la redirección). Máximo ~3.900 caracteres por mensaje. El mensaje le llega como "AGENTE: texto". La URL no se publica fuera de este repo privado.
- Red: el environment Default permite `script.google.com` y `script.googleusercontent.com` (03/12/2026).
- Claves (las cargó Agustín en las propiedades del script, nunca en la bitácora): token del bot, clave de Gemini y token de GitHub "ADA Telegram" (solo Pull requests de vietur-bitacora).
- Si falla la transcripción, el script avisa por ADA y reintenta solo cada minuto, hasta 5 veces.

### Vigía de la casilla (desde el 09/12/2026, opción 1B que eligió Agustín)
- Corre en el mismo script "TELEGRAM · ADA", con permiso de Gmail solo lectura (`gmail.readonly`, declarado en `appsscript.json`) y el servicio avanzado "Gmail API" (la API REST directa con UrlFetch dio 403 porque el proyecto oculto del script no la tiene habilitada). De lunes a viernes de 8:20 a 19:00 (hora Argentina) mira la casilla de agustin@ cada 2 minutos.
- Cuenta como importante: mail en Recibidos (sin Promociones, Social, Notificaciones ni Foros, y sin no-reply ni avisos automáticos) que Gmail marcó importante o destacado, o de un remitente de la lista `VIGIA_VIP` (propiedad del script, opcional, direcciones o dominios separados por coma).
- Si hay algo, deja un comentario de revisión en el PR buzón `agustinkoatz/vietur-bitacora#2` con "ORIGEN: vigia-gmail", los ID de los hilos nuevos ("NUEVOS") y los de los hilos donde Agustín respondió o delegó ("ENVIADOS POR AGUSTÍN", desde el 09/12/2026; no cuenta lo que se manda solo a sí mismo), sin asuntos ni contenido. Eso despierta a la sesión CASILLA (desde el 11/12/2026; antes GMAIL), suscrita a ese PR. Como mucho un aviso cada 30 minutos (desde el 11/12/2026, antes 5; junta lo que entre) y 60 por día; pasado el tope, lo que siga queda para la pasada siguiente.
- Ignorados (desde el 09/12/2026): sección "IGNORAR:" de la descripción del PR #2, una línea "- texto" por regla. Si el texto aparece en "remitente | asunto" (sin distinguir mayúsculas), ese mail no despierta a CASILLA. El script la relee cada 15 minutos y guarda la última buena en la propiedad VIGIA_IGNORAR. La mantiene ORQ sin pedir OK a Agustín. Primera lista aprobada por Agustín el 09/12/2026 (`decisiones/2026-12-09_1700_orq.md`): respuestas de Calendar, pedidos de newsletter, el diseñador de newsletter, envíos masivos, reportes internos diarios (ingresos y tipo de cambio) y ventas en frío de software. Las ventas en frío no se pueden detectar en general: CASILLA (o GMAIL) le pasa a ORQ el dominio de cada una nueva y ORQ lo suma. Los ignorados igual quedan en Recibidos y CASILLA los ve en el Arranque y en las pasadas.
- Desde el 10/12/2026 a las 15:05 (opción A, `decisiones/2026-12-10_1500_orq.md`, código pegado por Agustín): solo los mails importantes entrantes despiertan a la sesión suscrita (CASILLA desde el 11/12/2026). Lo ENVIADO por Agustín y los cambios de su Calendar viajan en las líneas "ENVIADOS" y "CALENDAR" del próximo aviso por un mail importante; si no hay ninguno, los toman el Arranque y las pasadas de 12:20 y 16:20.

### Detector de Tactiq (MINUTADOR por evento, desde el 10/12/2026)
- El mismo script mira la carpeta "Tactiq Transcription" de Drive (solo lectura) L-V de 8:00 a 22:00, cada 5 minutos. Cuando un Doc nuevo lleva 10 minutos sin cambios (la reunión terminó), deja en el PR buzón `agustinkoatz/vietur-bitacora#3` un comentario "ORIGEN: tactiq" con el ID del Doc, sin contenido. La sesión MINUTADOR está suscrita a ese PR y minuta esa reunión. La primera corrida marca como vistos los Docs que ya estaban. Un Doc queda como visto recién cuando el aviso salió bien; si falla, reintenta cada 5 minutos y avisa por ADA en el primer error y cada 24 seguidos ("TACTIQ: ..."), con el error en Ejecuciones (16/12/2026). Para probar a mano: función `probarTactiq`.
- MINUTADOR ya no tiene revisiones programadas (detector probado el 10/12/2026). "minutá la de recién" por ADA sigue igual. La lista de reuniones sin minuta de la sección AYER del Arranque la arma CASILLA desde el Calendar y la pestaña MINUTAS.
- Lo que el vigía no ve (borradores, agenda, Tablero, mails no importantes) lo barren las pasadas de CASILLA de las 12:20, 16:20 y 19:10 (la de 19:10 desde el 21/12/2026). Desde el 21/12/2026 lo ENVIADO por Agustín también despierta a CASILLA, con el mismo tope de un aviso cada 30 minutos (`decisiones/2026-12-21_1640_orq.md`). Su salud la controla ORQ en la consolidación de las 19:37.
- No mira fines de semana ni de noche (lo cubre el Arranque). No sabe de feriados: ese día CASILLA ignora los avisos. Si falla 3 veces seguidas, avisa por ADA ("VIGÍA: ...").
- Cuando CASILLA se renueva, la sesión vieja se desuscribe del PR #2 y la nueva se suscribe.

## Gerente de Ventas en Google Cloud
- Proyecto `vietur-gerente-ventas` (us-central1). Cloud Scheduler `resumen-diario-1830` → Cloud Run job `resumen-diario`. Cloud Scheduler `manana-vendedores-0925` → Cloud Run job `manana-vendedores` (misma imagen, `--manana --enviar`). Datos en `gs://vietur-gerente-ventas-datos` (nunca en GitHub).
- Disparos a pedido por GitHub Actions del repo `vietur-gerente-ventas`: `disparar-resumen.yml`, `pedido.yml`, `publicar-imagen.yml`.
- Protección de gasto: presupuesto "Tope Vietur USD 1" + función de corte automático de facturación.
- PLANILLA COTIZACIONES (Sheets) `1djlImaiVxHGLOaN1Em_i-2-L-9qp2oi-Lv0U2kSOutM`: el resumen de las 18:30 escribe solo en la pestaña "2026 IA" (desde el 30/11/2026; prueba hasta el 4/12). Compartida como editor con la cuenta de servicio ejecutor-resumen; Sheets API habilitada en el proyecto.
- Detalle técnico completo: `CLAUDE.md` del repo `vietur-gerente-ventas`.

## Vencimientos del sistema (ORQ los vigila)
- Crédito de Anthropic de VENTAS (prepago, sin recarga automática): Agustín cargó USD 20 el 03/12/2026. VENTAS lleva el saldo estimado y le avisa en el resumen de las 18:30 cuando se está por acabar.
- ~21/02/2027: fin de la prueba gratuita de Google Cloud. Avisar antes para "activar cuenta completa".
- 18/01/2027: aviso del vencimiento del token de LinkedIn (vence ~28/01/2027). Agustín tiene que renovarlo con su login.
- 18/12/2026 19:00: corte de VIE NEWS. Criterio (Agustín, 04/12/2026): cantidad de correcciones que Producto aceptó.
- 12/12/2026: renovación de ORQ. CASILLA: cada día hábil a las 07:43 (desde el 14/12). 31/12 07:13: GMAIL (cada 10 días; última 21/12). 14/12: NEWTON PM. 21/12: VIE NEWS si sigue. 07/01/2027: REPORTE EM y fecha para EDUVIE. NEWTON PROV: después de su primer envío real.
- 31/01/2027: decidir la facturación de Google Cloud para VENTAS (la prueba vence ~21/02/2027).
- Enero 2027: confirmar la lista de feriados de 2027 contra argentina.gob.ar.
- 04/01/2027: primera revisión mensual del sistema (primer día hábil desde el 02/01).
- ~03/12/2027: vence el token de GitHub "ADA Telegram" (Agustín le puso un año). Avisar en noviembre 2027 para renovarlo y cargarlo en las propiedades del script.
- Día 1 a 5 de cada mes: llega el reporte de ventas de Europamundo (CASILLA lo detecta y se lo pasa a REPORTE EM).

## Feriados
Días en que VIETUR no trabaja (Agustín, 04/12/2026). Las tareas de días hábiles los leen de acá.
- 2026-12-08
- 2026-12-25
- 2027-01-01
- 2027-02-08
- 2027-02-09
- 2027-03-24
- 2027-03-26
- 2027-04-02

Se trabaja: 2026-12-07 (Agustín por ADA, 04/12/2026 13:27: "Si trabajamos el 7/12").

Pendiente de respuesta de Agustín:
- 2027-03-25 (Jueves Santo).

En enero 2027 hay que confirmar la lista de 2027 contra argentina.gob.ar/interior/feriados.
Ojo: VENTAS (Google Cloud) usa su propio calendario (librería holidays de Argentina más ajustes en vietur/config.py) y hoy toma como feriados también el 07/12/2026 y el 25/03/2027. El 07/12 ya está en NO_FERIADOS (OK de Agustín por ADA, 04/12: "OK VENTAS 7/12"), así que VENTAS ese día trabaja.
- BRIEFING lee esta lista de acá en cada corrida (desde el 10/12/2026, sesión renovada): ya no tiene copia propia.
