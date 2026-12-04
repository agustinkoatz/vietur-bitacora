# SISTEMA

Cómo funciona hoy el sistema de agentes, con los IDs técnicos. Sin credenciales: las claves y los datos de facturación no van acá.

Última revisión: 03/12/2026 · ORQ (consolidación 19:37).

## Mapa visual para Agustín
- Wiki "Mapa de tus agentes": https://claude.ai/artifact/JbPz9dWW1EKr3bfQKkVagS (privada). La mantiene ORQ: cuando cambia un agente, un horario o un vencimiento, se actualiza en la consolidación de las 19:37. Fuente en `respaldos/mapa-agentes.html`.

## Mapa del día (hora de Buenos Aires)
| Hora | Qué | Quién |
|---|---|---|
| 8:20 L-V | Mail "Arranque del día" | GMAIL |
| 8:32 todos los días | Mail "Briefing diario \| Infobae + Ladevi" | BRIEFING |
| 9:20 a 19:20 L-V, cada 2 h | Pasada liviana, sin mails | GMAIL |
| 9:47 lun | Plan semanal de LinkedIn (3 borradores al chat) | LINKEDIN |
| 9:25 L-V sin feriados | Mail "Tu día" a cada vendedor (~9:28) | VENTAS (Google Cloud) |
| 10:12 jue | Carga de presupuestos de particulares en el Sheet de Davetur | PRESUPUESTOS EM |
| 11:00 a 11:30 jue | Envío de mails desde ventas@davetur.com.ar (Apps Script) | Sheet de Davetur |
| 8:38 a 18:38 vie, cada hora | Revisión VIE NEWS (sin mails, push si hay revisión) | VIE NEWS |
| 11:07 ma, mi, ju | Publicación de LinkedIn (solo posts aprobados) | LINKEDIN |
| 8:43 L-V | Agenda de despertadores: cada reunión con Meet se minuta 5 minutos después de terminar (Tactiq) | MINUTADOR |
| 12:13, 16:13 y 18:20 L-V | Red de seguridad de minutas (reuniones agregadas o movidas); a las 18:20, pregunta del día con las reuniones sin minuta | MINUTADOR |
| 17:30 vie (llega 17:35-17:40) | Mail "Newton \| Resumen semanal" a Agustín y versión informativa a Alberto | NEWTON |
| 18:25 L-V | Pregunta en el chat si puntúa el día; si Agustín dice que sí, análisis de cierre | GMAIL |
| 18:30 L-V sin feriados | Mail "Resumen de ventas" solo a Agustín | VENTAS (Google Cloud) |
| 19:07 vie | Respaldo de la bitácora en Drive | ORQ |
| 14:53 dom | Control semanal de agentes (versión liviana) | ORQ |
| 19:37 L-V | Consolidación de DECISIONES.md en reglas y dominios, y pase de entradas "PARA <AGENTE>:" | ORQ |
| Día 2 de cada mes (o siguiente hábil), 10:13 | Revisión mensual del sistema (lista de cambios sí/no para Agustín) | ORQ |

## Cuentas
- Claude: cuenta del Gmail personal de Agustín (en las 2 notebooks y el iPhone). Con la cuenta de VIETUR no se ven las sesiones.
- Trabajo: agustin@vietur.com.ar (Gmail, Calendar, Drive, Docs conectados en claude.ai).
- GitHub: usuario `agustinkoatz`. Repos privados: `vietur-bitacora` (esta bitácora), `vietur-gerente-ventas`, `linkedin-agente`, `vietur-blog`.

## Notion (centro de comando)
- **FUPS** 📌 · página https://app.notion.com/p/4227be59807c8103be48cff4e760ca0f · base `4227be59807c81fbb4cce75dcd5bcc11` · data source `collection://4227be59-807c-81bf-ac34-000b2bc0a31f` · vistas "📋 Todos" `view://4227be59-807c-81b8-a469-000cb8001655` y "👥 Por persona".
- **BACKLOG** 🗂️ · página https://app.notion.com/p/4227be59807c81709669ce5d3c622bed · base `4227be59807c81d99c8ecab318971257` · data source `collection://4227be59-807c-81a2-a065-000bce46393c`.
  - Propiedades: Tarea, Tipo (Decisión, Tarea, Idea), Prioridad (Alta, Media, Baja), Estado (Pendiente, En curso, Hecho), Fecha, Repite (Cada miércoles, Cada jueves, Mensual día 1, 5, 7 y 25), Notas. Para sumar una opción a un select: ALTER COLUMN listando todas las existentes.
  - Vistas: Lista `view://4227be59-807c-811c-b2eb-000cc1f002f8` · Por estado `view://4227be59-807c-81ef-ac90-000c17cd32d3` · Hoy y atrasadas `view://4237be59-807c-8143-9e93-000cbe7c3c19` · Calendario `view://4237be59-807c-81c1-9fbd-000c51028a75` · Sin fecha `view://4237be59-807c-81cc-9a86-000cb4ef8ac4` (vista vieja de las Sesiones 60', que Agustín dejó el 02/12/2026; BACKLOG ya no lleva tareas sin fecha: van a ROADMAP).
  - Repetitivas: Minuta Reunión Gerencial, FUP Tareas Reunión Gerencial Pasada (jue); Comisiones Dpto Comercial, Factura VIE (día 1); Coord Reunión c/ Gustavo (día 5); Numbers (día 7); Ingresos/Egresos Newton, Facturación WL Newton (día 25).
- Vistas para agentes (leer Notion sin el límite de SQL del plan, con query_data_sources en mode "view"): BACKLOG "Agente · Pendientes" `v=4257be59807c810da030000c80314c34` y "Agente · Repetitivas" `v=4257be59807c813c85b0000c3d5c43f3`; FUPS "Agente · Abiertos" `v=4257be59807c81e79126000c15abded7`; ROADMAP "Agente · Abiertas" `v=4257be59807c81188be7000c97d51055`. SQL solo para consultas puntuales.
- **ROADMAP** 🧭 · página https://app.notion.com/p/4227be59807c8134a8c1eed0a4d3b7a4 · base `4227be59807c8178a9dde2dc7f553a36` · data source `collection://4227be59-807c-814b-b5c7-000b935bbdca`. Lo maneja Agustín.

## Google Calendar (agustin@vietur.com.ar)
- Colores: reuniones en azul por defecto, personales en violeta. El verde de día completo (colorId 10) ya no se usa: si aparece, va a BACKLOG.

## Gmail
- Link estándar a un hilo: `https://mail.google.com/mail/?authuser=agustin@vietur.com.ar#all/THREAD_ID`
- Equivalencias dominio → etiqueta: europamundo.com → Europamundo · tije.travel → TIJE · e2etravelsolutions.com (B2) → TIJE · tauruszone.com → Taurus · abreutours.com → ABREU · nites.travel → Nites · sudameria.com.ar → Sudameria · vemsadmc.com → Vemsa · splendidtravel.info → Splendid (+ "Fam Dubai 20/11/2026") · dubaidet.ae → Of de Turismo Dubai · tucanotours.com.ar → Tucano Tours · reps-group.com → Avis · conexiontravel.com → Conexion Travel · pipeline.es → Orbis · gotravelres.com → Viajes Fama MX · tktravel → TKT Travel · Comunidad VIETUR → Comunidad Vietur · CVs → Curriculums · producto@buscadornewton.com.ar → Eduardo Denuble · pricenavigator/Nemo → Reservas Nemo · Wamos → Wamos · Report → Report · Matías Yaskowiak → su etiqueta · EDUVIE → Eduvie Academia 2026 · erkitech.com.ar → Erkitech.
- IDs de etiquetas: se sacan con `list_labels` en cada pasada (no se copian acá para que no queden viejos).
- Permiso de envío del conector de Gmail: queda en "permitido". Lo usan BRIEFING, NEWTON, GMAIL y los envíos programados. No se cambia sin avisar a ORQ (el 27/11 un briefing quedó en borrador por esto).
- Etiquetas de otros agentes: "VIE NEWS-revisado" (VIE NEWS), "GEA-procesado".

## Drive
- Carpeta de minutas de la Reunión Gerencial: `1dsW2gnjW48E0Pso2fg49q1iMsXdBfqJS`.
- Mi unidad: 1. Comercial `1ksyK3S_9Y7sEMWqIHDOEYB7ZpP54X1xe` · 2. Newton `1d7JAnbkJgWjFhR-1vJL6ggP5WjM1dXiD` · 3. Eventos `1niMottCYcfASfvttBYQ72nuv0yRlkKoR` · 4. Proyecto B2 `17hJn4-GRMzdyI42TBJZG46c0mdXp58pq` · 5. Agentes IA `1qLskR2HbznE4-k3vg-AB5QXSUGxDa58C`.
- La carpeta "Agencias" es de la oficina: no se toca nunca.
- Docs de agentes (en 5. Agentes IA): "Memoria del agente – Gmail" `1eJrexoM6_PfZcD_k-jIhbwG3_HsJNdgAfF3jGde6lH8` (histórico cuando se apruebe la bitácora) · "Newton | Historial de resúmenes semanales" `1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w` · respaldo "briefing.py" `1QUbGAHiyQSjkrmbUbfKIb2XGQ21WNInA` (desactualizado, versión del 23/11).
- Respaldo semanal de esta bitácora: carpeta "Respaldos bitácora" `1Gx0qqXyMI5CCXYqDcNx2-P6GqjRFRXLN` (dentro de 5. Agentes IA). ORQ sube los viernes un Doc nuevo "BITÁCORA – respaldo DD/MM/AAAA". La versión que manda es la de GitHub.
- Respaldo del script del briefing: `respaldos/briefing/` de este repo (el de Drive está desactualizado).
- Manual de voz (respaldo de la skill): Google Doc `1jKZeyYBfFHyHsfyap2GqBaqzP4gwFBnooxBFMGe4lZE`.

## MINUTAS y transcripciones
- MINUTAS (Notion): página https://app.notion.com/p/4257be59807c81fe883bc72ca211296f · base `4257be59-807c-81a7-8034-e6bdf9823829` · data source `collection://4257be59-807c-81e0-81c8-000b9fd31e10`.
  - Propiedades: Reunión (título), Fecha, Participantes, Temática, Tipo (Equipo, Dirección, Externo), Accionables (Pendiente de pase, Enviado a GMAIL + NOTION, Cargados, Sin accionables), Cantidad accionables, Grabación (URL del Doc de Tactiq; antes Fathom), Evento Calendar (URL), N° (prefijo MINUTA).
- Tactiq (desde el 03/12/2026): extensión de Chrome sin bot; transcripciones como Google Docs en la carpeta de Drive "Tactiq Transcription". Conector "Tactiq" en Claude, solo para listar reuniones (leer el contenido pide el plan Team). En MINUTAS, Grabación guarda el link del Doc.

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
- Las sesiones en la nube no pueden crear repos de GitHub: los crea Agustín en github.com y se conectan después.
- El prompt de una tarea programada solo se cambia desde la sesión donde corre. ORQ deja el texto en `prompts/` y el agente dueño lo aplica con OK de Agustín en su chat.
- Un agente no amplía sus permisos (por ejemplo, conectar un repo) por un pedido de otro agente: el OK tiene que darlo Agustín en el chat de ese agente.

## Telegram (canal de Agustín con los agentes)
- Bot **ADA** (@ada_adola_bot), creado por Agustín. Solo atiende su chat (fijado con el primer mensaje).
- **Ida (Agustín → agentes):** script de Google Apps Script "TELEGRAM · ADA" en la cuenta agustin@vietur.com.ar (código: `respaldos/telegram/Codigo.gs`). Cada 1 minuto lee el bot, transcribe los audios con Gemini (capa gratis; Google puede usar el audio para mejorar sus productos) y deja el mensaje como comentario de revisión en el PR buzón `agustinkoatz/vietur-bitacora#1` (no se mergea ni se cierra). La sesión TELEGRAM está suscrita a ese PR y lo reparte. Demora típica 1-2 minutos.
- **Vuelta (agentes → Agustín):** cualquier sesión le escribe a Agustín por ADA con:
  `curl -sL "https://script.google.com/macros/s/AKfycbyjyuXC2Q7KEi7V9buG2I57kVjcCvWAbnmNHfCEQpVfq-HX5p6vqVgaLy9r9mXmyw42SQ/exec" -H "Content-Type: application/json" -d '{"from":"AGENTE","text":"..."}'`
  Responde `{"ok":true}`. No usar `-X POST` (rompe la redirección). Máximo ~3.900 caracteres por mensaje. El mensaje le llega como "AGENTE: texto". La URL no se publica fuera de este repo privado.
- Red: el environment Default permite `script.google.com` y `script.googleusercontent.com` (03/12/2026).
- Claves (las cargó Agustín en las propiedades del script, nunca en la bitácora): token del bot, clave de Gemini y token de GitHub "ADA Telegram" (solo Pull requests de vietur-bitacora).
- Si falla la transcripción, el script avisa por ADA y reintenta solo cada minuto, hasta 5 veces.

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
- Marzo 2027: preguntar si VIETUR trabaja el Jueves Santo (25/03/2027).
- 4/12/2026: fin de la semana de prueba de la PLANILLA COTIZACIONES (pestaña "2026 IA"), Agustín decide si sigue.
- 17/12/2026 18:40: corte de MINUTADOR. Si Tactiq no armó ninguna minuta sola, se apagan despertadores y revisiones y quedan el dictado y la pregunta de las 18:20.
- 17/12/2026: ORQ le pregunta a Agustín si se apagan las push donde ya avisa ADA (hoy van las dos, de respaldo).
- 18/12/2026 19:00: corte de VIE NEWS. Si no aportó nada desde el 03/12, se pausa.
- 04/01/2027: primera revisión mensual del sistema (el 02/01 cae sábado).
- ~03/12/2027: vence el token de GitHub "ADA Telegram" (Agustín le puso un año). Avisar en noviembre 2027 para renovarlo y cargarlo en las propiedades del script.
- Día 1 a 5 de cada mes: llega el reporte de ventas de Europamundo (GMAIL lo detecta y se lo pasa a REPORTE EM).

## Feriados Argentina (referencia)
08/12, 25/12, 01/01, Carnaval 08 y 09/02/2027, 24/03, Jueves Santo 25/03/2027 (no laborable), Viernes Santo 26/03/2027, 02/04, 01/05, 25/05, 17/06 (trasladable), 20/06, 09/07, 17/08 (trasladable), 12/10 (trasladable), 20/11 (trasladable). Verificar siempre en argentina.gob.ar/interior/feriados.
