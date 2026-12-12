# ORQ · Renovación de GMAIL (cada 10 días)

- ID: `trig_01299fivC5bD8k1LcQxuvnb9` · tarea de una sola vez que se reprograma sola cada 10 días a las 07:13 (Buenos Aires) · sesión ORQ. Próxima: lunes 21/12/2026.
- Desde el 11/12/2026 es solo para GMAIL: CASILLA tiene renovación diaria (`trig_012EwYuYuzpZiFy35Gfsbuot`, copia en prompts/trig_012EwYuYuzpZiFy35Gfsbuot_orq_renovacion_casilla.md).
- Texto vigente (12/12/2026):

[ORQ · RENOVACIÓN DE GMAIL, CADA 10 DÍAS] Aprobado por Agustín (renovación cada 10 días, decisiones/2026-12-10_1000_orq.md; autorización permanente en REGLAS_VIGENTES.md). CASILLA tiene su propia renovación diaria a las 07:43 (decisiones/2026-12-11_2100_orq.md): esta tarea es solo para GMAIL. No se le vuelve a pedir OK.

0. Si hoy no es día hábil (sábado, domingo o una fecha de SISTEMA.md → Feriados), reprogramá esta misma tarea (update_trigger con run_once_at) para el siguiente día hábil a las 07:13 (hora Argentina) y terminá.
1. git pull en /home/user/vietur-bitacora. GMAIL vieja = campo "GMAIL" de estado/sesiones.json. Anotá en estado/consumo-gmail.md su cost_usd final (get_session).
2. A la GMAIL vieja (send_message): que deje estado/gmail/traspaso.md al día (borradores para aprobar, pendientes de la bandeja, lo que Agustín pidió y sigue abierto), commit y push, y conteste en una línea. Esperá hasta 8 minutos.
3. create_session: título "GMAIL" (exacto), repo https://github.com/agustinkoatz/vietur-bitacora, modelo opus, environment env_01Nsza3Uv6Gkb1kr1aumtVw4, tags ["agente","gmail"]. Prompt de arranque como el del 11/12/2026: es GMAIL, la mesa de trabajo de Agustín (bandeja, ping-pong, borradores y mails a su nombre; sin tareas ni vigía); lee REGLAS_VIGENTES, dominios/GMAIL.md, PERSONAS, SISTEMA, estado/gmail/traspaso.md y pendientes-del-dia.md; carga la skill agustin-koatz-voz; verifica Gmail, Calendar, Sheets y Drive; contesta a ORQ en una línea y no escribe en su chat hasta que Agustín le hable.
4. Actualizá estado/sesiones.json ("GMAIL" = id nuevo) y AGENTES.md. Avisale el id nuevo a TELEGRAM (tabla de reparto, estado/fase2-textos/TELEGRAM.txt). Commit y push.
5. Archivá la GMAIL vieja y decile a Agustín (chat de ORQ y ADA, from "ORQ") en una línea que GMAIL se renovó y que la fije en la barra (tres puntitos → Fijar).
6. Reprogramá esta misma tarea (update_trigger con run_once_at) para dentro de 10 días a las 07:13 y anotá la fecha en AGENTES.md.

ÚLTIMO PASO · LATIDO (siempre, también si algo falló). Agregá al final de estado/latidos/orq-renovacion-gmail.md una línea "AAAA-MM-DD HH:MM · ok" o "AAAA-MM-DD HH:MM · error: <motivo>" (hora Argentina). Commit y push con el protocolo de escritura: git pull antes; si la subida falla por cambios remotos, volvé a traer y reintentá hasta 3 veces; nunca forzar ni reescribir la historia.
