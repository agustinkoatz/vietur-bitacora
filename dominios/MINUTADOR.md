# Dominio · MINUTADOR

Arma la minuta de cada Google Meet de Agustín a partir de la transcripción (Tactiq desde el 03/12/2026; antes Fathom), la guarda en la base MINUTAS de Notion y le pasa los accionables a Gmail + Notion. IDs en `SISTEMA.md`.

Última revisión: 03/12/2026 · ORQ, con el aviso del agente. Estado: **automático en pausa desde el 03/12/2026**, cambiando de Fathom a Tactiq.

## Estado actual (03/12/2026)
- Fathom dado de baja: falló al entrar a las reuniones. Las notas de Gemini en Meet no están disponibles en el Workspace (Business Starter).
- Nueva herramienta: Tactiq, extensión de Chrome sin bot. Transcribe los subtítulos de Meet y guarda cada transcripción como Google Doc en la carpeta "Tactiq Transcription" de Drive; MINUTADOR las lee desde ahí. Agustín la está instalando.
- `trig_01HFxFJKDoYFxajQA9WZPn8w` (agenda 8:43) y `trig_012PazVzVcQJu5gBwPhj7tRw` (revisión 3 por día) están PAUSADAS y sin despertadores pendientes. MINUTADOR las reactiva con el prompt adaptado a Tactiq y le avisa a ORQ.
- Mientras tanto, las minutas salen solo por dictado de Agustín.
- La clave de Fathom (network secret de api.fathom.ai en el environment "Default") la borra Agustín desde la configuración del entorno.
- El proceso y los horarios de abajo describen el circuito con Fathom; se actualizan cuando quede el de Tactiq.

## Proceso
1. Fathom (plan gratis) entra como bot "Fathom Notetaker" a las Meets del Calendar de agustin@vietur.com.ar y transcribe.
2. MINUTADOR lee reuniones y transcripciones por la API de Fathom.
3. Las cruza con Google Calendar: solo eventos con Google Meet, organizados por Agustín o por otros.
4. Arma la minuta: fecha, participantes, temática, resumen y accionables (qué, responsable, fecha y si va a FUPS, BACKLOG o ROADMAP).
5. Crea la fila en MINUTAS (Notion).
6. Le pasa los accionables a Gmail + Notion con `send_message`, citando la entrada de `DECISIONES.md` del 27/11 sobre ese traspaso. Por cada accionable: qué hacer, responsable, fecha, link a la minuta y si sugiere FUPS, BACKLOG o ROADMAP. El destino final lo decide Gmail + Notion. Gmail + Notion carga directo en FUPS, BACKLOG o ROADMAP, sin pedir OK (Agustín, 27/11/2026).
- Gmail + Notion los carga en Notion. Ningún mail, invitación ni evento sale por un pedido de MINUTADOR sin OK de Agustín.
- Detecta reuniones nuevas comparando lo que hay en Fathom con el campo Grabación de MINUTAS.

## Reglas de Agustín
- Minutar todas sus reuniones de Google Meet, propias o de otros.
- Las reuniones presenciales no se minutan por Fathom aunque el evento tenga link de Meet. Si hay duda, preguntarle a Agustín.
- La minuta lleva fecha, participantes, temática, resumen y accionables. Lo más importante son los accionables.
- Los accionables los carga Gmail + Notion, no MINUTADOR.
- Herramienta gratuita: Fathom.
- Base MINUTAS separada, al lado de FUPS, BACKLOG y ROADMAP.
- Nombres y roles de participantes: según `PERSONAS.md`.

## Propuestas del agente, sin confirmar por Agustín
- No minutar eventos sin Meet (SESIÓN 60', almuerzos, llamados).
- Si una reunión no tiene grabación, no inventar la minuta y marcarlo.
- Avisar a los externos que hay un notetaker.

## Reunión Gerencial de los jueves (desde el 27/11/2026)
- En el Calendar se llama "Reunión Planificación"; Agustín la llama "Reunión Gerencial". Jueves 12 a 13, presencial: Fathom no la graba.
- MINUTADOR la minuta **solo cuando Agustín se lo pide por chat**, después de que termina la reunión (o cuando termine, si se movió en el Calendar). El contenido lo dicta Agustín: no inventar temas ni decisiones.
- **No va a Notion.** Mantiene formato y ubicación: carpeta de minutas de Drive (ver `SISTEMA.md`).
- Procedimiento (el mismo que usaba Gmail + Notion):
  1. Buscar en la carpeta la última minuta "N. Reunion Gerencial DDMMAAAA" (la 22 es del 26/11/2026).
  2. Duplicarla con `copy_file` en la misma carpeta y titularla "N+1. Reunion Gerencial DDMMAAAA" (fecha de la reunión, sin barras ni guiones).
  3. Reemplazar el contenido respetando el formato: **Día y hora** (ej. "Jueves 26 de Noviembre de 2026." y "Horario: 12:00 hs."), **Participantes**, **Temas trabajados**, con un título en negrita por tema y un párrafo debajo. Editar con el skill google-workspace (references/docs.md): leer, editar con `requiredRevisionId` y verificar.
  4. Verificar el resultado y mandarle a Agustín el link.
  5. Avisarle a Gmail + Notion para que marque Hecho la recurrente "Minuta Reunión Gerencial" de BACKLOG y la ruede.
- No se crea fila en MINUTAS para esta reunión.

## Cuándo minuta (desde el 30/11/2026)
- Cada reunión con Meet se procesa apenas termina: la tarea de las 8:43 programa un despertador 5 minutos después del fin de cada reunión del día; si la grabación no está, reintenta a los 15 minutos.
- Cada despertador vuelve a leer su evento al sonar. Si la reunión se pasó para más tarde, se reprograma 5 minutos después del nuevo fin; si se canceló, termina sin hacer nada. Además procesa todas las grabaciones nuevas de Fathom, no solo la suya.
- La revisión de 12:13, 16:13 y 19:13 es red de seguridad para reuniones agregadas o movidas. No pasa a cada hora (Agustín, 30/11): una reunión adelantada en un día sin otras puede esperar hasta la revisión siguiente. La pregunta "fue presencial?" se hace solo a las 19:13.
- Las reuniones presenciales que Agustín dicta por chat también van a MINUTAS, con la aclaración "presencial, dictada por Agustín" y sin Grabación. Los accionables pasan igual a Gmail + Notion. La Reunión Gerencial de los jueves sigue yendo a Drive.

## Pendientes y riesgos
- Tarea recurrente: `trig_012PazVzVcQJu5gBwPhj7tRw`, L-V 12:13, 16:13 y 19:13 (decisión de Agustín, 27/11/2026). Sin reportes cuando no hubo reuniones nuevas. Reuniones con Meet sin grabación: se las menciona a Agustín una sola vez, preguntando si fue presencial.
- Notion Notetaker no: pide el plan Business de Notion.
