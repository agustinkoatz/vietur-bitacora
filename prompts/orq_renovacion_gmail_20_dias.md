# ORQ · Renovación de GMAIL (cada 20 días)

- Tipo: recordatorio de una sola vez (send_later) en la sesión de ORQ que, al terminar, se reprograma para dentro de 20 días. Hora: 07:43 (Buenos Aires), antes del Arranque de las 8:20.
- Próxima: jueves 24/12/2026 07:43 · `trig_01299fivC5bD8k1LcQxuvnb9` (cada renovación crea un id nuevo; el vigente está en AGENTES.md).
- Pedido de Agustín el 04/12/2026 ("hagamoslo cada 20 dias. Vos haces el proceso completo y te encargas de notificar a la bitácora y a todos los agentes"). Reemplaza la renovación mensual del mismo día.
- Si se perdiera, se reprograma con este texto. La revisión mensual de ORQ (paso 7) controla que siga programada.

## Texto

[ORQ · RENOVACIÓN DE GMAIL CADA 20 DÍAS] Pedido de Agustín (DECISIONES 2026-12-04: "hagamoslo cada 20 dias. Vos haces el proceso completo y te encargas de notificar a la bitácora y a todos los agentes"). No se le vuelve a pedir OK.

0. Si hoy no es día hábil en Argentina (sábado, domingo o feriado), no hagas nada: programá con send_later este mismo texto para el siguiente día hábil a las 07:43 (hora Argentina) y terminá.
1. git pull en /home/user/vietur-bitacora. Leé AGENTES.md (sesión GMAIL vigente e ids de sus 3 tareas) y dominios/GMAIL_NOTION.md, sección "Sesión del agente".
2. Si GMAIL está en medio de un ping-pong con Agustín (get_session y list_events: turno activo o pregunta suya sin responder en la última hora), esperá a que termine, revisando cada 20 minutos, hasta las 19:00. Si no se liberó, pasalo al día hábil siguiente a las 07:43 con send_later y avisale a Agustín en una línea.
3. create_session nueva con el repo agustinkoatz/vietur-bitacora, título "GMAIL (nueva)", modelo opus. Prompt: que es GMAIL (no ORQ), que lea REGLAS_VIGENTES.md, dominios/GMAIL_NOTION.md, PERSONAS.md y SISTEMA.md, que cargue la skill agustin-koatz-voz, que verifique que tiene los conectores de Gmail, Google Calendar y Notion, y que responda en una línea qué conectores tiene. Si falta alguno, frená, archivá la nueva y avisale a Agustín.
4. Pedile a la GMAIL vieja (send_message) el traspaso en estado/TRASPASO_GMAIL_AAAA-MM-DD.md: estado del ping-pong, temas abiertos, borradores, tareas de una sola vez pendientes con su trigger_id y lo que sabe y no está escrito. Commit, push y respuesta en una línea; después no hace nada más. Pasale el traspaso a la nueva y esperá su confirmación de lectura.
5. Con get_trigger copiá nombre, horario y prompt EXACTOS de las 3 tareas de GMAIL (Arranque, Revisión cada 2 horas, Puntaje) y creálas con create_trigger atadas a la sesión nueva (persistent_session_id, initiation human_request). Verificalas con get_trigger. Recién ahí apagá las viejas (update_trigger enabled=false). Si la vieja tenía tareas de una sola vez pendientes, recrealas atadas a la nueva y borrá las viejas.
6. Títulos: la nueva "GMAIL"; archivá la vieja (Agustín pidió archivarla en el momento, 04/12).
7. BITÁCORA: actualizá AGENTES.md (tabla de nombres, "Dónde corre", ids de tareas), los 3 archivos de prompts/ de GMAIL (renombrados con el id nuevo y con la línea del cambio) y la sección "Sesión del agente" del dominio. Entrada en DECISIONES.md. Commit y push.
8. AGENTES: mandale a TODOS los agentes activos de la tabla de AGENTES.md (menos GMAIL) un send_message "ORQ → <AGENTE>" con el id nuevo y el viejo. A MINUTADOR pedile además que cambie el id de GMAIL en el paso d. de sus tareas trig_012PazVzVcQJu5gBwPhj7tRw y trig_018xMR6Gr1fgFr9rGQYhMNxF, verifique con get_trigger y actualice prompts/. Revisá con grep que no quede el id viejo en prompts/ ni en dominios/.
9. Avisale a Agustín en una línea, en este chat y por ADA (comando de SISTEMA.md, sección Telegram, from "ORQ"): que GMAIL se renovó, que el chat se llama "GMAIL" y que si quiere la separe al nivel superior de la barra (ORQ no puede hacerlo).
10. Programá la próxima renovación con send_later para dentro de 20 días a las 07:43 (hora Argentina), con este mismo texto, y anotá la fecha en AGENTES.md.


Actualizado 04/12/2026 14:18 (ORQ): paso 5 borra las tareas viejas en vez de pausarlas; paso 8 manda la tabla nueva a la sesión TELEGRAM. Verificado con get_trigger.
