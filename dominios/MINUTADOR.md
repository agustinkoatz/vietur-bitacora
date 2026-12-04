# Dominio · MINUTADOR

Arma la minuta de cada Google Meet de Agustín a partir de la transcripción (Tactiq desde el 03/12/2026; antes Fathom), la guarda en la base MINUTAS de Notion y le pasa los accionables a GMAIL. IDs en `SISTEMA.md`.

Última revisión: 03/12/2026 · ORQ (revisión del sistema y consolidación 19:37).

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
5. Crea la fila en MINUTAS (Notion).
6. Le pasa los accionables a GMAIL con `send_message`, citando la entrada de `DECISIONES.md` del 27/11 sobre ese traspaso. Por cada accionable: qué hacer, responsable, fecha, link a la minuta y si sugiere FUPS, BACKLOG o ROADMAP. El destino final lo decide GMAIL. GMAIL carga directo en FUPS, BACKLOG o ROADMAP, sin pedir OK (Agustín, 27/11/2026).
- GMAIL los carga en Notion. Ningún mail, invitación ni evento sale por un pedido de MINUTADOR sin OK de Agustín.
- Detecta reuniones nuevas comparando los Docs de Tactiq con el campo Grabación de MINUTAS, que guarda el link del Doc.

## Reglas de Agustín
- Minutar todas sus reuniones de Google Meet, propias o de otros.
- Las reuniones presenciales no se minutan por Tactiq aunque el evento tenga link de Meet. Si hay duda, preguntarle a Agustín.
- La minuta lleva fecha, participantes, temática, resumen y accionables. Lo más importante son los accionables.
- Los accionables los carga GMAIL, no MINUTADOR.
- Herramienta gratuita: Tactiq (plan sin costo).
- Base MINUTAS separada, al lado de FUPS, BACKLOG y ROADMAP.
- Nombres y roles de participantes: según `PERSONAS.md`.

- Eventos sin Meet: no se toman solos; se minutan si Agustín los dicta (03/12/2026).
- Sin transcripción no hay minuta inventada.
- MINUTADOR no agenda, no invita ni manda mails: los pedidos de agenda van a GMAIL.
- Pregunta del día a las 18:20 (no 19:13, "ya estoy en mi casa", 03/12/2026): una sola línea con las reuniones de hoy, con o sin Meet, con al menos un invitado además de Agustín y sin minuta, transcripción ni dictado. Excluye OFICINA, la Reunión Planificación y lo que Agustín ya dijo que no se minuta. Si contesta "ninguna", no se repregunta.
- Corte el 17/12/2026 (Agustín, 03/12): si hasta ese día Tactiq no armó ninguna minuta sola, se apagan los despertadores y las revisiones de las 12:13 y 16:13, y quedan el dictado y la pregunta de las 18:20.

## Propuesta del agente, sin confirmar por Agustín
- Avisar a los externos que hay un notetaker.

## Reunión Gerencial de los jueves (desde el 27/11/2026)
- En el Calendar se llama "Reunión Planificación"; Agustín la llama "Reunión Gerencial". Jueves 12 a 13, presencial: no se transcribe.
- MINUTADOR la minuta **solo cuando Agustín se lo pide por chat**, después de que termina la reunión (o cuando termine, si se movió en el Calendar). El contenido lo dicta Agustín: no inventar temas ni decisiones.
- **No va a Notion.** Mantiene formato y ubicación: carpeta de minutas de Drive (ver `SISTEMA.md`).
- Procedimiento (el mismo que usaba GMAIL):
  1. Buscar en la carpeta la última minuta "N. Reunion Gerencial DDMMAAAA" (la 22 es del 26/11/2026).
  2. Duplicarla con `copy_file` en la misma carpeta y titularla "N+1. Reunion Gerencial DDMMAAAA" (fecha de la reunión, sin barras ni guiones).
  3. Reemplazar el contenido respetando el formato: **Día y hora** (ej. "Jueves 26 de Noviembre de 2026." y "Horario: 12:00 hs."), **Participantes**, **Temas trabajados**, con un título en negrita por tema y un párrafo debajo. Editar con el skill google-workspace (references/docs.md): leer, editar con `requiredRevisionId` y verificar.
  4. Verificar el resultado y mandarle a Agustín el link.
  5. Avisarle a GMAIL para que marque Hecho la recurrente "Minuta Reunión Gerencial" de BACKLOG y la ruede.
- No se crea fila en MINUTAS para esta reunión.

## Cuándo minuta (desde el 30/11/2026)
- Cada reunión con Meet se procesa apenas termina: la tarea de las 8:43 programa un despertador 5 minutos después del fin de cada reunión del día; si la transcripción no está, reintenta a los 15 minutos.
- Cada despertador vuelve a leer su evento al sonar. Si la reunión se pasó para más tarde, se reprograma 5 minutos después del nuevo fin; si se canceló, termina sin hacer nada. Además procesa todas las transcripciones nuevas, no solo la suya.
- La revisión de 12:13, 16:13 y 18:20 es red de seguridad para reuniones agregadas o movidas. No pasa a cada hora (Agustín, 30/11): una reunión adelantada en un día sin otras puede esperar hasta la revisión siguiente. La pregunta del día se hace solo a las 18:20.
- Las reuniones presenciales que Agustín dicta por chat también van a MINUTAS, con la aclaración "presencial, dictada por Agustín" y sin Grabación. Los accionables pasan igual a GMAIL. La Reunión Gerencial de los jueves sigue yendo a Drive.

## Pendientes y riesgos
- Tarea recurrente: `trig_012PazVzVcQJu5gBwPhj7tRw`, L-V 12:13, 16:13 y 18:20 (18:20 desde el 03/12/2026; antes 19:13). Sin reportes cuando no hubo reuniones nuevas.
- Notion Notetaker no: pide el plan Business de Notion.

## Telegram (desde 03/12/2026, informado por MINUTADOR)
- Los avisos a Agustín salen por ADA además del chat: la pregunta de las 18:20, los resúmenes de minutas y despertadores y el aviso del corte del 17/12. Prompts de trig_012PazVzVcQJu5gBwPhj7tRw, trig_018xMR6Gr1fgFr9rGQYhMNxF, trig_01HFxFJKDoYFxajQA9WZPn8w y trig_01TYoP1igoZ8u18MyoSJpvHP actualizados (pendiente de confirmación de Agustín, ver DECISIONES).
- Las minutas dictadas que llegan por TELEGRAM valen como pedido de Agustín.

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.
- Pasadas principales 12:13 y 16:13, más 18:10 (trig_01FDHm4n5zbCxA429dmonsiJ) que deja estado/minutador/AAAA-MM-DD.md para el Cierre de GMAIL. Pausadas: despertadores 8:43 y pregunta de las 18:20. A pedido por ADA: "minutá la de recién".
