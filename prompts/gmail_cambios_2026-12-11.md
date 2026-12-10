# Cambios a las tareas de GMAIL para aplicar en la renovación del 11/12/2026

Aprobado por Agustín el 10/12/2026 (opción A, decisiones/2026-12-10_1500_orq.md). ORQ los aplica al recrear las tareas de la GMAIL nueva (paso 5 de la renovación), partiendo del texto EXACTO de cada tarea vieja (get_trigger) y cambiando solo esto:

## 1. La Pasada 14:20 (trig_01SbR5NhSRei6iNmReGSXpVo) se reemplaza por DOS tareas
- "GMAIL · Pasada 12:20" · CRON_TZ=America/Argentina/Buenos_Aires 20 12 * * 1-5
- "GMAIL · Pasada 16:20" · CRON_TZ=America/Argentina/Buenos_Aires 20 16 * * 1-5
Las dos con el mismo texto de la Pasada vieja, con estos cambios:
- El título "[GMAIL · PASADA DE LAS 14:20]" y la frase que sigue ("Desde el 10/12/2026 es la única pasada del día ... mails no importantes.") pasan a: "[GMAIL · PASADA DE LAS 12:20 Y 16:20] Desde el 11/12/2026 hay dos pasadas además del Arranque (decisiones/2026-12-10_1500_orq.md). El vigía despierta a GMAIL solo con los mails importantes que entran, así que estas pasadas toman lo que mandó Agustín (FUP nuevos, BACKLOG que pasa a FUP, FUP que avanzan), los borradores trabados, la agenda, las recurrentes de BACKLOG y los mails no importantes."
- Paso 2: "todo lo que cambió desde las 8:20 de hoy (hora Argentina)" pasa a "todo lo que cambió desde la pasada anterior (el Arranque de las 8:20 o la pasada de las 12:20)", y el epoch se calcula con esa hora.
- Paso 10: se borra "y los hilos cuyo siguiente paso ya quedó resuelto o programado por vos" y se agrega al final del paso: "Nunca archivar un mail de alguien del equipo de VIETUR (casillas @vietur.com.ar y las personas de PERSONAS.md), aunque parezca informativo: queda en Recibidos, salvo que sea un FUP cargado o cerrado."
- Paso 12: "Pasada 14:20 ok" pasa a "Pasada <hora> ok".
- Latido: "una línea (una por día)" pasa a "una línea por pasada".

## 2. Arranque (trig_01LAPp14Cjj1pdDRngajb7e6)
- Mismo texto, con el cambio de archivo del paso 11 (igual que el paso 10 de las pasadas): se borra "y los hilos cuyo siguiente paso ya quedó resuelto o programado por vos" y se agrega "Nunca archivar un mail de alguien del equipo de VIETUR (casillas @vietur.com.ar y las personas de PERSONAS.md), aunque parezca informativo: queda en Recibidos, salvo que sea un FUP cargado o cerrado."

## 3. Después
- Copias en prompts/ con los ids nuevos; borrar la copia de la Pasada 14:20 y este archivo.
- AGENTES.md, SISTEMA.md (mapa del día: 12:20 y 16:20), mapa.json y la wiki.
- El latido gmail-pasada pasa a dos líneas por día (12:20 y 16:20): cambiá en la tarea de consolidación de ORQ (trig_01AR9c6XSL4TvSUBXc2r4LGT, corre en la sesión de ORQ, así que update_trigger funciona) "gmail-pasada (una línea, la de las 14:20)" por "gmail-pasada (dos líneas: 12:20 y 16:20)" y actualizá su copia en prompts/.

## 4. Envío programado que pidió Agustín (ping-pong del 10/12 16:55, chat de GMAIL)
- Crear una tarea de una sola vez atada a la GMAIL nueva: viernes 11/12/2026 15:00 (America/Argentina/Buenos_Aires), nombre "FUP a Vanesa: The Jury Experience". Texto: "GMAIL · envío programado aprobado por Agustín el 10/12 (cita: 'lo tiene mañana a las 14 programalo para mañana a las 15 hs'). Mandá ahora el borrador r5008101238831623321 (asunto 'The Jury Experience') con send_message de Gmail usando draftId, sin editarlo. Verificá que quedó en Enviados. Después, en el Tablero (SISTEMA.md → Tablero), fila F-068: Último movimiento = 2026-12-11, nuevo Próximo FUP según el criterio de FUP, y una fila en HISTORIAL. No escribas en las pestañas '· vista'. Avisale a Agustín en una línea en el chat que salió." Detalle también en estado/gmail/traspaso.md.
