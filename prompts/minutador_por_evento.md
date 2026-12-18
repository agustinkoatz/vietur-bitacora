# MINUTADOR · Procedimiento por evento

Estado: **vigente desde el 10/12/2026** (detector de Tactiq probado por ORQ). MINUTADOR está suscripto al PR buzón agustinkoatz/vietur-bitacora#3 ("MINUTADOR · Buzón de Tactiq"). La tarea del corte del 17/12 se borró. Las pasadas de 12:13/16:13 y 18:10 se borraron el 10/12 con OK de Agustín (las borró ORQ). La lista de reuniones sin minuta la arma CASILLA desde el 11/12. Cambio 11/12/2026: desde la división de GMAIL en GMAIL (mesa) y CASILLA (fondo), los accionables y los avisos de reuniones sin minuta van a CASILLA, según decisiones/2026-12-10_1730_orq.md. Los dictados pueden llegar de GMAIL o por ADA. La sesión vieja de GMAIL (session_01Pa7M7h6GVyJzXSH4xeCxoC) está archivada y no se le escribe. Desde el 14/12/2026 CASILLA se renueva cada día hábil a las 07:43 y GMAIL cada 10 días: antes de cada send_message a cualquiera de los dos, git pull y leer el id vigente en estado/sesiones.json. Origen: decisiones/2026-12-09_1830_orq.md, punto 5 de Agustín ("quiero que solo tome minutas si tengo una reunión ... me rompe las bolas las revisiones programadas de minutador").

## Disparadores
- A. Comentario "ORIGEN: tactiq" en el PR buzón de MINUTADOR, con el ID del Doc de Tactiq. Si un comentario trae varios IDs, se procesa uno por uno.
- B. Dictado de Agustín que llega por GMAIL o mensaje "TELEGRAM → MINUTADOR" de Agustín con "minutá la de recién" o con un dictado. Sigue igual que hoy: se procesa la última reunión terminada de hoy. Si la transcripción todavía no está, se le avisa por ADA y se reintenta una vez a los 15 minutos con send_later. La respuesta va por ADA.

## Si Agustín escribe en el chat (regla del 18/12/2026, decisiones/2026-12-18_1050_orq.md)
- Antes de contestar "no tengo nada pendiente", mirar las reuniones recientes de Tactiq (list_recent_meetings), la carpeta "Tactiq Transcription" de Drive (1C3aGXY_fbJ_kkx1wjFv2YcsS5quYLryd) y el Calendar del día, y cruzarlas con la columna K de MINUTAS.
- Si hay una sin minuta, decirle cuál y en qué estado está (grabada, esperando el Doc, en proceso) y minutarla apenas esté el Doc, sin esperar el detector.
- Nunca pedirle que avise que tuvo una reunión.

## Paso 1 · chequeo barato (antes de leer la bitácora)
1. Tomar el ID del Doc de Tactiq del comentario.
2. get_values MINUTAS!K1:K del Tablero (spreadsheetId 1C8EsyIp3HrdflWiY5vHdkH8gDXvmMe7eVyZcAchEhN4). Si algún link contiene ese ID, la reunión ya tiene minuta y se termina sin hacer nada más, sin commit.
3. Leer el Doc con read_file_content. Si no existe o no tiene diálogo útil (vacío o muy corto), no se minuta. Se le avisa a CASILLA (id en estado/sesiones.json) por send_message, con hora y título de la reunión, para su lista de reuniones sin minuta, y se termina.
4. Si es la "Reunión Planificación" de los jueves, no se minuta acá. Esa va a Drive y solo a pedido de Agustín por chat.

## Paso 2 · minutar (solo si el paso 1 dejó algo)
1. git pull en /home/user/vietur-bitacora. Leer REGLAS_VIGENTES.md, dominios/MINUTADOR.md y los archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt. Si contradicen este texto, mandan ellos.
2. Cruzar con el evento de Google Calendar (título, participantes, invitados) y con PERSONAS.md para nombres y roles. Las entrevistas llevan minuta mínima, sin evaluaciones de la persona ni condiciones.
3. Crear la minuta (formato en SISTEMA.md, secciones "Tablero" y "MINUTAS y transcripciones").
   - ID: MINUTA-N, con N = el número de MINUTA más alto de la columna A + 1.
   - Doc: create_file con parentId 1ONnQILhP544c4sTUTqM-zo2nGQLeFBqH, contentMimeType text/markdown, título "AAAA-MM-DD · <Reunión> (MINUTA-N)". Lleva título, la línea con el ID, la fecha, la hora y el tipo, Participantes, Temática, los links a Grabación y al Evento de Calendar, el separador, el origen, el Resumen y los Accionables.
   - Fila: append_values en MINUTAS!A1 con los 12 valores (ID, Fecha, Hora, Reunión, Tipo, Participantes, Temática, Accionables = "Pendiente de pase", Cant., link del Doc de la minuta, Grabación, Evento Calendar).
   - No se inventa nada que no esté en la transcripción. Lo que no se entiende se marca como dudoso.
4. Si hay accionables, se mandan a CASILLA (id vigente en estado/sesiones.json, previo git pull), que carga el Tablero, firmando "MINUTADOR → CASILLA".
   - Destino sugerido BACKLOG si la próxima acción es de Agustín, FUPS si él espera algo de otro, ROADMAP si es una iniciativa.
   - Después se pasa Accionables a "Enviado a GMAIL", ubicando la fila por ID. El valor de la lista sigue siendo "Enviado a GMAIL". Sin accionables, va "Sin accionables" y no se le manda nada a CASILLA.

## Paso 3 · avisos y registro
- Resumen corto por ADA a Agustín (from "MINUTADOR") y en el chat, con título, cantidad de accionables y link al Doc. Sin IDs del Tablero. Cuando CASILLA confirma la carga, se le dice con la fórmula exacta "Te cargué FUP", "Te cargué backlog" o "Te cargué roadmap", más tema y fecha (Agustín, 14/12/2026).
- Si Agustín marcó un criterio, va un archivo nuevo en decisiones/.
- Commit y push solo si se escribió algo en la bitácora. Sin latido: no hay tarea programada, y la salud del detector la controla ORQ.
