[ORQ · APLICAR MIS RESPUESTAS AL RELEVAMIENTO DEL 09/12]

Aplicá ahora todo lo que aprobé y desaprobé en el relevamiento interno. Mis respuestas textuales están en decisiones/2026-12-09_1830_orq.md, y la lista que respondí, en revisiones/2026-12/RELEVAMIENTO_09-12.md. Las respuestas completas de cada agente están en tu chat del 09/12.

CÓMO TRABAJAR
- Lo que puedas hacer vos o pedirle a un agente, hacelo sin preguntarme. Lo que ORQ pide se hace sin volver a pedirme OK.
- Cuando necesites algo mío (pegar código, tocar una configuración, autorizar), frená y dame UN paso por vez: corto, con dónde hacer clic y qué pegar. Esperá a que te conteste "listo" antes del siguiente.
- Lo que se reemplaza se borra en el momento, sin preguntarme. Eso incluye tareas, archivos, textos y recursos sin uso.
- Todo cambio queda registrado: decisiones/, REGLAS_VIGENTES, dominios, AGENTES, SISTEMA, prompts/, mapa.json y la wiki.
- A cada agente, mensaje directo con lo suyo nomás. Le pedís que aplique desde su sesión, lo verifique con get_trigger, actualice su copia en prompts/ y te confirme.
- Al final, un resumen corto con lo hecho, lo que quedó pendiente y por qué.

FASE A · REGLAS Y RESPUESTAS (lo hacés vos)
A1. Reglas nuevas en REGLAS_VIGENTES (sin pasar el límite de palabras; si hace falta, lo propio de cada agente va a su dominio):
  - (1) Todo mail puntual a nombre de Agustín lo redacta y manda GMAIL. Los demás agentes le pasan el contexto. Siguen igual los envíos automáticos ya autorizados: Arranque, NEWTON PM los viernes, NEWTON PROV mensual, EDUVIE, Davetur, VENTAS y BRIEFING en feriado.
  - (2) "Te esperan". Cada agente anota sus preguntas abiertas a Agustín en estado/preguntas/<AGENTE>.md: una línea por pregunta, con fecha, pregunta y opciones. La borra cuando tiene la respuesta. GMAIL las muestra en el Arranque, en una sección "Te esperan", y también en su chat. Agustín contesta ahí y GMAIL le pasa cada respuesta al agente por send_message.
  - (3) Los avisos de ORQ van solo a los agentes afectados. Nada de avisos generales "no hace falta responder".
  - (12) Lo que es basura o ya no se usa se borra sin preguntar, también recursos de Google Cloud sin uso. En cada relevamiento se limpia todo.
  - Renovación de sesiones: la sesión nueva queda con el mismo nombre exacto y el mismo ícono que la vieja, y la vieja se archiva.
A2. Respuestas puntuales, a cada agente por send_message, y a la bitácora cuando corresponda:
  - LINKEDIN (P1): el post de mañana está aprobado y sale. En adelante, no pedir confirmación de "posturas" aparte. Si una frase pone en boca de Agustín algo que no consta, se escribe neutral desde el borrador (REGLAS §2).
  - NEWTON PM (P3): las horas no vuelven a los cuadros y no se vuelve a preguntar. ONVIA es un proveedor nuevo de circuitos.
  - MINUTADOR (P4): la minuta del 04/12 con Sofía Deane no se borra. La reunión con Estefanía Repetti se descarta.
  - PRESUPUESTOS EM (P5): sí a los dos criterios. Los mails de dominio de empresa no se mandan, y los de viajes ya salidos tampoco. Al dominio.
  - VENTAS (P6): sí, que compare "2026" con "2026 IA" y le dé a Agustín la recomendación para contestar sí o no.
  - EDUVIE (P7): sigue en pausa lo que Agustín le dijo el 09/12 (YouTube y la consulta de FA Viajes sobre el Eduvie ONVIA), ya anotado en su dominio. No se retoma hasta que Agustín avise.
  - P8: las respuestas de particulares a ventas@davetur las atiende Uri (vuelve el 10/12). Va a PERSONAS y al dominio de PRESUPUESTOS EM. La caída de Europamundo no es un FUP: que GMAIL no cargue nada.
  - BRIEFING (8): no cambia nada del criterio de notas. Sigue la prioridad a operadores mayoristas competidores, y si no hay, está bien.
  - 9 NO se aplica (publicar LinkedIn en sesión nueva por disparo): crearía una sesión nueva por publicación, 3 por semana, justo el desorden que no quiero. En su lugar se renueva la sesión de LINKEDIN (Fase D).
  - 14 NO (cotización para mejorar en VENTAS). Registralo para no volver a proponerlo.

FASE B · PEDIDOS A CADA AGENTE (mensaje directo; cada uno aplica desde su sesión y te confirma)
B1. GMAIL:
  - Sección "Te esperan" en el Arranque y en su chat (A1-2).
  - Mails puntuales de otros agentes: los recibe con contexto y los redacta él.
  - "BACKLOG por ADA": si le llega por TELEGRAM un mensaje que empieza con "BACKLOG:" o "anotá:", carga la fila en BACKLOG (o FUP si es un seguimiento), suma una fila en HISTORIAL y confirma por ADA en una línea.
  - Reuniones sin minuta en "AYER": las calcula él desde el Calendar de ayer (reuniones con al menos un invitado además de Agustín) contra la pestaña MINUTAS. MINUTADOR deja de dejar la lista (B2).
  - Avisos de Calendar del vigía (Fase C): procesa la línea CALENDAR del comentario del PR #2. Por ejemplo, si una reunión que movió Agustín toca un FUP.
B2. MINUTADOR (pasa a trabajar solo por evento, sin revisiones programadas):
  - Después de que el detector de Tactiq de la Fase C esté probado: borrar sus 3 tareas (12:13/16:13, 18:10 y el corte del 17/12) y suscribirse al PR buzón nuevo de MINUTADOR.
  - Cuando lo despierta un aviso "ORIGEN: tactiq", minuta ese Doc (pasos 3 a 5 de hoy). Con "minutá la de recién" por ADA, igual que hoy.
  - Al despertar, un chequeo barato primero, y la bitácora solo si hay algo que minutar.
B3. TELEGRAM:
  - Si el mensaje trae "DESTINO: <AGENTE>" (lo pone el script, Fase C), va directo a ese agente.
  - "EN RESPUESTA A" va al agente que firmó el mensaje original.
  - "BACKLOG:" o "anotá:" va a GMAIL.
  - Una sola tabla de reparto, en estado/fase2-textos/TELEGRAM.txt. Borrar la otra copia.
B4. NEWTON PM:
  - Leer solo el final del Doc histórico.
  - Mails puntuales por GMAIL.
  - Tarea nueva "NEWTON PM · Menciones en Trello sin respuesta", L-V 10:41: busca en Trello comentarios que mencionan o le preguntan a Agustín con más de 48 h hábiles sin respuesta suya. Solo si hay alguno, avisa por ADA (tarjeta, quién, desde cuándo). Si no hay nada, termina sin avisar, con latido. Que te pase el id para AGENTES.
B5. VIE NEWS:
  - Lee 2 a 3 semanas, no 4 a 6. Si no hay cambios, la entrega es de una línea.
  - Deja el borrador de respuesta a Producto en Gmail (includeSignature true) y avisa por ADA "Borrador listo en Gmail para Producto, solo apretá enviar". Esto cambia su regla de no borradores.
B6. PRESUPUESTOS EM (desde su sesión, sobre trig_01HRnXfeumK9A7XtuggHyYtd):
  - Leer solo las columnas A y H.
  - Mover los 2 scripts a respaldos/presupuestos-em/ y que la tarea los traiga de la bitácora, solo si confirma que la corrida en sesión nueva puede clonar el repo. Si no, quedan en el prompt.
  - Verificar que la push esté apagada.
  - Nunca copiar las credenciales del portal fuera de la tarea.
B7. VENTAS:
  - Borrar los scripts de prueba viejos y el bucket de Cloud Build sin uso (autorizado).
  - Comparar las planillas (P6).
  - Alertas de ventas en tiempo real: que diseñe qué es crítico (por ejemplo, aprobación de agencia sin respuesta, pedido nuevo sin respuesta en 1 h hábil), cada cuánto corre, por dónde avisa (ADA) y cuánto cuesta por mes en Anthropic y Google Cloud. Antes de activarlo, me muestra el número y espera mi OK (regla de costos). Recordar que el crédito de Anthropic se recarga a mediados de diciembre.
B8. EDUVIE: resumen de cada Eduvie a Agustín por mail, después de cerrar la encuesta (inscriptos, asistentes, certificados, puntaje y temas pedidos), saliendo del Apps Script de Naty. Que prepare el código y me guíe para pegarlo en la cuenta de Naty, paso a paso.
B9. NEWTON PROV: borrar sus archivos de prueba (salida-2026-10, novedades-prueba) después del primer envío real, y avisarte cuando ese envío salga (dispara su renovación).
B10. REPORTE EM: mails puntuales por GMAIL. Nada más por ahora.

FASE C · CÓDIGO DEL SCRIPT "TELEGRAM · ADA" (lo escribís vos; yo lo pego una sola vez)
C1. Creá el PR buzón de MINUTADOR en agustinkoatz/vietur-bitacora (como el #1 y el #2: no se mergea ni se cierra) y anotá su número en SISTEMA.md.
C2. Cambios en respaldos/telegram/Codigo.gs:
  a) Vigía: lo ENVIADO por Agustín se junta y despierta a GMAIL como mucho cada 20 minutos (los mails importantes entrantes siguen como hoy). Que te lo confirme.
  b) Vigía de Calendar: en el mismo horario, eventos de agustin@ creados, movidos o cancelados (servicio avanzado Calendar, updatedMin, solo lectura). Agrega una línea "CALENDAR (ID de eventos cambiados): ..." al comentario del PR #2. No despierta a GMAIL por cambios hechos por GMAIL mismo, si se puede distinguir.
  c) Detector de Tactiq: cada pocos minutos, Docs nuevos en la carpeta "Tactiq Transcription" de Drive (solo lectura). Por cada uno, comentario en el PR buzón de MINUTADOR con "ORIGEN: tactiq" y el ID del Doc, sin contenido.
  d) ADA: si el mensaje empieza con un nombre de agente (GMAIL, MINUTADOR, ORQ, VENTAS, NEWTON PM, NEWTON PROV, LINKEDIN, EDUVIE, VIE NEWS, REPORTE EM, PRESUPUESTOS EM, BRIEFING, BACKLOG, "anotá"), va con "DESTINO: <AGENTE>". Si contesto un mensaje de ADA con "responder" en Telegram, va "EN RESPUESTA A: <agente que firmó> · <primeras líneas>". Si no hay destinatario ni respuesta, ADA me contesta "Para quién? Respondé con el nombre del agente" y lo manda cuando contesto con un nombre.
C3. Probá todo con una simulación como la del 09/12 (horarios, topes, repetidos, cambio de día, nombres, respuestas). Commit.
C4. Después, guiame paso a paso: pegar el código, agregar el servicio Calendar y lo que haga falta en appsscript.json (permisos de solo lectura de Calendar y Drive), correr la función que pida autorización, publicar versión nueva de la implementación web si cambió doPost, y lo que haga falta para que corra el detector. Después verificá con un aviso real o de prueba (un evento de prueba en el Calendar, un mensaje por ADA con y sin nombre) y borrá lo que hayas creado para probar.
C5. Tactiq (P2: me olvido de apretarlo): guiame para activar la transcripción automática en las Meet desde la configuración de la extensión de Tactiq. Si Tactiq no la tiene, decime la alternativa más simple.
C6. Recién con C4 verificado, MINUTADOR borra sus tareas (B2) y GMAIL toma la lista de reuniones sin minuta (B1).

FASE D · RENOVACIONES (4)
D1. Escribí el procedimiento general en prompts/orq_renovar_sesion.md, basado en el de GMAIL:
  - sesión nueva con el mismo título exacto y los mismos tags;
  - el ícono: fijate si se puede copiar; si no se puede, decímelo y guiame a ponerlo a mano, una vez;
  - traspaso escrito;
  - tareas recreadas desde la sesión nueva y verificadas, y las viejas borradas;
  - suscripción a su PR buzón, si tiene;
  - grep del id viejo en la bitácora y en las tareas de otros agentes (solo se avisa a los que lo tienen);
  - AGENTES, SISTEMA, mapa.json y la wiki;
  - la vieja archivada.
D2. Ahora: TELEGRAM (después de la Fase C), BRIEFING y LINKEDIN. Si la sesión nueva de BRIEFING puede leer la bitácora, que tome los feriados de SISTEMA.md y se borra la copia de su prompt. Si no, queda la copia y la mantenés vos. Después, MINUTADOR ya sin tareas.
D3. Programá con send_later los siguientes:
  - NEWTON PM: lunes 14/12, después de su corrida del viernes;
  - VIE NEWS: 21/12, si sigue después del corte del 18/12;
  - NEWTON PROV: cuando avise que salió el primer envío;
  - REPORTE EM: en enero, después de cargar diciembre;
  - EDUVIE: después del primer Eduvie de 2027.
  GMAIL sigue el 14/12, como está.
D4. ORQ (vos) al final, solo si todo lo anterior quedó verificado. Si no, programalo para el sábado. El ORQ nuevo recrea tus tareas, actualiza el CLAUDE.md de la bitácora y les pasa el id nuevo solo a los agentes que lo tienen en sus tareas.

FASE E · LIMPIEZA (12, sin preguntar)
- dominios/VIE_NEWS.md: horario de los viernes, la tarea borrada y la push.
- dominios/PRESUPUESTOS_EUROPAMUNDO.md: "primera corrida pendiente", el chequeo de las 11:45, la "push al terminar" y el proceso duplicado en su memoria.
- La tabla de reparto vieja de TELEGRAM.
- Los scripts de prueba de VENTAS y el bucket de Cloud Build (B7).
- Cualquier otra cosa en desuso que encuentres en la bitácora o en las tareas.
- Verificá que ya no exista nada de eso.

FASE F · CIERRE
- Actualizá la wiki (respaldos/mapa-agentes.html, misma URL): MINUTADOR por evento, Calendar en el vigía, ADA con nombre de agente, "Te esperan", la tarea nueva de NEWTON PM y las alertas de VENTAS si se activaron.
- Registrá todo en decisiones/.
- Pasame un resumen de 5 a 8 líneas y lo que quedó esperando mi OK, con el número de costo de VENTAS.
