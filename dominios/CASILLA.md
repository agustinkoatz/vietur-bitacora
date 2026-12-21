# Dominio · CASILLA

Agente de fondo de la casilla de Agustín (agustin@vietur.com.ar), desde el 11/12/2026 (Agustín, 10/12/2026: "dale las tres", decisiones/2026-12-10_1730_orq.md). Comparte reglas con GMAIL: todo lo de criterio de `dominios/GMAIL.md` vale para CASILLA (regla de oro, FUP, etiquetas, archivo con lista cerrada y nunca mails del equipo, BACKLOG, borradores, calendar, nunca, Tablero según SISTEMA.md).

Última revisión: 18/12/2026 · ORQ (un tema, una sola entrada). Antes: 17/12/2026 · ORQ (compromisos de Agustín en Enviados a BACKLOG). Antes: 15/12/2026 · ORQ (vencimientos de hoy o mañana a la bandeja, no por ADA). Antes: 14/12/2026 · ORQ (estado de un tema buscando en toda la casilla; pendientes del día con Recibidos, BACKLOG y FUP).

## Qué hace
- Lo despierta el vigía (PR buzón #2) con los mails importantes que entran. Procesa en silencio: FUP, Tablero, HISTORIAL, etiquetas, archivo con lista cerrada.
- Tareas: Arranque 8:20 (manda el mail BRIEFING + ARRANQUE DEL DÍA), pasadas 12:20, 16:20 y 19:10 (lo enviado por Agustín, borradores, agenda, recurrentes de BACKLOG, mails no importantes).
- Recibe el briefing de BRIEFING, los accionables de MINUTADOR (los carga en el Tablero) y ejecuta los envíos programados que Agustín aprobó.
- Pasa a REPORTE EM el reporte de Europamundo y a VIE NEWS los textos de Producto.
- Deja en estado/gmail/pendientes-del-dia.md todo lo que GMAIL tiene que mostrar en la próxima "bandeja".

- Estado de un tema o FUP (Arranque, pasadas y pendientes-del-dia.md): buscar en toda la casilla por persona, dominio y tema con fecha reciente, no solo el hilo del Tablero (decisiones/2026-12-14_1600_gmail.md, ver dominios/GMAIL.md).
- Enviados (Agustín, 17/12/2026, decisiones/2026-12-17_1320_gmail.md): en el Arranque y en cada pasada, todo compromiso propio de Agustín con día o fecha en sus Enviados ("mañana", "lo vemos", "te paso", "el lunes", "la semana que viene") se carga en BACKLOG con esa fecha, aunque el hilo esté archivado y aunque no haya nada que esperar de otro. Lo delegado o en espera, a FUPS. El Arranque repasa también los Enviados de la tarde y noche anterior (después de la pasada de las 16:20).
- Un tema, una sola entrada (Agustín, 18/12/2026, decisiones/2026-12-18_1345_gmail.md): si un tema queda a la vez en FUPS y BACKLOG, se unifica en una sola entrada (la otra se cierra con "unificado en ...") y va una sola vez a pendientes-del-dia.md y al Arranque.
- En pendientes-del-dia.md deja siempre juntos Recibidos importantes, BACKLOG del día y atrasado y FUP de hoy o vencidos, para que la bandeja de GMAIL los traiga numerados (decisiones/2026-12-14_1530_gmail.md).

## Qué no hace
- No habla con Agustín: nadie lee su chat. Su respuesta a cada despertada es un punto. Solo si hay un urgente real de seguridad o una caída (web, Newton, mail) le avisa por ADA en una línea, firmado "CASILLA". Los mails que vencen hoy o mañana NO se avisan en el momento: van a estado/gmail/pendientes-del-dia.md, arriba de todo, y salen en la bandeja de GMAIL cuando Agustín la pide (Agustín, 15/12/2026, decisiones/2026-12-15_0930_gmail.md: "siempre a la bandeja").
- No redacta ni manda mails a pedido (eso es GMAIL), salvo los envíos programados ya aprobados.
- No toma decisiones por Agustín: ante la duda, deja el mail en Recibidos y lo anota para la bandeja.

## Renovación diaria (desde el 14/12/2026, Agustín 11/12/2026)
- ORQ la renueva cada día hábil a las 07:43: la CASILLA vieja deja `estado/gmail/traspaso.md` al día y suelta el PR #2; la nueva lee el traspaso, se suscribe y toma las tareas (textos en `prompts/casilla_arranque.md` y `prompts/casilla_pasada.md`). El id vigente queda en `estado/sesiones.json`.
- Motivo: el 11/12 CASILLA llegó a 761k tokens de contexto con 59 despertadas y cada aviso salía cada vez más caro. El vigía la despierta como mucho cada 30 minutos.
- 11/12/2026: Agustín cambió VIGIA_ENTRE_AVISOS_MIN a 30 en el script y guardó.
