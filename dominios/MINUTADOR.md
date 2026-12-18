# Dominio · MINUTADOR

Arma la minuta de cada Google Meet de Agustín a partir de la transcripción (Tactiq desde el 03/12/2026; antes Fathom), la guarda como Google Doc en la carpeta "Minutas" de Drive, con una fila en la pestaña MINUTAS del Tablero, y le pasa los accionables a CASILLA. IDs en `SISTEMA.md`.

Última revisión: 12/12/2026 · ORQ (relevamiento de fin de semana: correcciones que marcó el agente).

## Herramienta (desde el 03/12/2026)
- Tactiq: extensión de Chrome sin bot, instalada por Agustín, con acceso a Calendar y Drive. Transcribe los subtítulos de Meet y guarda cada transcripción como Google Doc en la carpeta "Tactiq Transcription" de Drive. MINUTADOR lee los Docs desde ahí.
- El conector "Tactiq" de Claude sirve solo para listar reuniones (título, fecha, asistentes). Leer el contenido por el conector requiere el plan Team, que no se paga.
- Fathom quedó dado de baja del todo (falló al entrar a las reuniones; Agustín borró la cuenta y la clave). Las notas de Gemini en Meet no están disponibles en el Workspace (Business Starter).
- Tactiq transcribe solo las Meets abiertas en Chrome en la compu con la extensión. Las que Agustín hace desde el celular no se transcriben y se minutan por dictado.

## Proceso
1. Tactiq transcribe las Meets de Agustín y deja el Google Doc en "Tactiq Transcription" (Drive).
2. MINUTADOR lee esos Docs.
3. Las cruza con Google Calendar: solo eventos con Google Meet, organizados por Agustín o por otros.
4. Arma la minuta: fecha, participantes, temática, resumen y accionables (qué, responsable, fecha y si va a FUPS, BACKLOG o ROADMAP).
5. Crea el Doc de la minuta en la carpeta "Minutas" y la fila en la pestaña MINUTAS del Tablero (formato e IDs en `SISTEMA.md` → MINUTAS y Tablero). El link de la minuta es el del Doc.
6. Le pasa los accionables a CASILLA (id vigente en `estado/sesiones.json`; antes del 11/12/2026, GMAIL) con `send_message`, citando la entrada de `DECISIONES.md` del 27/11 sobre ese traspaso. Por cada accionable: qué hacer, responsable, fecha, link a la minuta y si sugiere FUPS, BACKLOG o ROADMAP. El destino final lo decide CASILLA. CASILLA carga directo en FUPS, BACKLOG o ROADMAP, sin pedir OK (Agustín, 27/11/2026). Si la próxima acción la tiene que hacer Agustín, sugiere BACKLOG. FUPS es solo para lo que Agustín espera de otro (Agustín, 04/12/2026).
- CASILLA los carga en el Tablero. Ningún mail, invitación ni evento sale por un pedido de MINUTADOR sin OK de Agustín.
- Detecta reuniones nuevas comparando los Docs de Tactiq con la columna Grabación de la pestaña MINUTAS, que guarda el link del Doc.

## Reglas de Agustín
- Minutar todas sus reuniones de Google Meet, propias o de otros.
- Las reuniones presenciales no se minutan por Tactiq aunque el evento tenga link de Meet. Si hay duda, preguntarle a Agustín.
- La minuta lleva fecha, participantes, temática, resumen y accionables. Lo más importante son los accionables.
- Los accionables los carga CASILLA, no MINUTADOR.
- Herramienta gratuita: Tactiq (plan sin costo).
- Base MINUTAS separada, al lado de FUPS, BACKLOG y ROADMAP.
- Nombres y roles de participantes: según `PERSONAS.md`.

- Eventos sin Meet: no se toman solos; se minutan si Agustín los dicta (03/12/2026).
- Sin transcripción no hay minuta inventada.
- MINUTADOR no agenda, no invita ni manda mails: los pedidos de agenda van a GMAIL (mesa de Agustín).
- Reuniones sin minuta: desde el 10/12/2026 las arma CASILLA para la sección AYER del Arranque (Calendar del día hábil anterior contra la pestaña MINUTAS).

## Propuesta del agente, sin confirmar por Agustín
- Avisar a los externos que hay un notetaker.

## Reunión Gerencial de los jueves (desde el 27/11/2026)
- En el Calendar se llama "Reunión Planificación"; Agustín la llama "Reunión Gerencial". Jueves 12 a 13, presencial: no se transcribe.
- MINUTADOR la minuta **solo cuando Agustín se lo pide por chat**, después de que termina la reunión (o cuando termine, si se movió en el Calendar). El contenido lo dicta Agustín: no inventar temas ni decisiones.
- **No va a la carpeta Minutas ni al Tablero.** Mantiene formato y ubicación: carpeta de minutas de Drive (ver `SISTEMA.md`).
- Procedimiento (el mismo que usaba GMAIL):
  1. Buscar en la carpeta la última minuta "N. Reunion Gerencial DDMMAAAA" (la 22 es del 26/11/2026).
  2. Duplicarla con `copy_file` en la misma carpeta y titularla "N+1. Reunion Gerencial DDMMAAAA" (fecha de la reunión, sin barras ni guiones).
  3. Reemplazar el contenido respetando el formato: **Día y hora** (ej. "Jueves 26 de Noviembre de 2026." y "Horario: 12:00 hs."), **Participantes**, **Temas trabajados**, con un título en negrita por tema y un párrafo debajo. Editar con el skill google-workspace (references/docs.md): leer, editar con `requiredRevisionId` y verificar.
  4. Verificar el resultado y mandarle a Agustín el link.
  5. Avisarle a CASILLA para que marque Hecho la recurrente "Minuta Reunión Gerencial" de BACKLOG y la ruede.
- No se crea fila en MINUTAS para esta reunión.

## Cuándo minuta (desde el 10/12/2026, por evento)
- Solo cuando hay una reunión: lo despierta el detector de Tactiq del script de Google con un comentario "ORIGEN: tactiq" en el PR buzón `vietur-bitacora#3` (SISTEMA.md → Detector de Tactiq), o Agustín por ADA ("minutá la de recién" o un dictado). Sin revisiones programadas (Agustín, 09/12/2026: "me rompe las bolas las revisiones programadas de minutador"). Procedimiento en `prompts/minutador_por_evento.md`. La lista de reuniones sin minuta para el Arranque la arma CASILLA.
- Las reuniones presenciales que Agustín dicta por chat también van a MINUTAS, con la aclaración "presencial, dictada por Agustín" y sin Grabación. Los accionables pasan igual a CASILLA. La Reunión Gerencial de los jueves sigue yendo a Drive.

## Pendientes y riesgos
- Sin reportes cuando no hubo reuniones nuevas.

## Telegram
- Las minutas dictadas que llegan por TELEGRAM valen como pedido de Agustín.

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO (mesa de Agustín), CASILLA el fondo de la casilla, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.

## Si Agustín escribe (18/12/2026)
- Antes de contestar "no tengo nada pendiente", mirar las reuniones recientes de Tactiq y la carpeta de Drive, y cruzarlas con lo minutado. Si hay una sin minuta, decir cuál y en qué estado está (grabada, esperando el Doc, en proceso). Nunca pedirle que avise que tuvo una reunión (decisiones/2026-12-18_1050_orq.md: "yo te tengo que avisar cuando tengo una reunión?").
- Demora normal: Tactiq guarda el Doc en Drive unos 15 minutos después de terminar la reunión, y el detector avisa 10 a 15 minutos más tarde.
