# ORQ · Renovación de GMAIL y CASILLA (cada 10 días)

- ID: `trig_01299fivC5bD8k1LcQxuvnb9` · tarea de una sola vez que se reprograma sola cada 10 días a las 07:43 (Buenos Aires) · sesión ORQ.
- 11/12/2026: primera renovación conjunta (el split de GMAIL en GMAIL mesa + CASILLA fondo, decisiones/2026-12-10_1730_orq.md). Próxima: lunes 21/12/2026 07:43.
- Texto vigente (copia exacta del 11/12/2026):

[ORQ · RENOVACIÓN DE GMAIL Y CASILLA, CADA 10 DÍAS] Aprobado por Agustín (renovación cada 10 días, decisiones/2026-12-10_1000_orq.md; dos chats GMAIL mesa + CASILLA fondo, decisiones/2026-12-10_1730_orq.md; autorización permanente en REGLAS_VIGENTES.md). No se le vuelve a pedir OK.

0. Si hoy no es día hábil (sábado, domingo o una fecha de SISTEMA.md → Feriados), programá con send_later este mismo texto para el siguiente día hábil a las 07:43 (hora Argentina) y terminá.
1. git pull en /home/user/vietur-bitacora. Seguí prompts/orq_renovar_sesion.md para las DOS sesiones (ids en AGENTES.md), con estas particularidades. Tiene que quedar listo antes del Arranque de las 8:20. Si algo falla antes de las 8:10, dejá las sesiones viejas con sus tareas funcionando y avisale a Agustín por ADA (comando de SISTEMA.md, from "ORQ").
   - Anotá en estado/consumo-gmail.md el cost_usd final de las dos sesiones viejas (get_session).
   - Creá las sesiones nuevas con el mismo título exacto ("GMAIL" y "CASILLA"), repo agustinkoatz/vietur-bitacora, modelo opus, environment env_01Nsza3Uv6Gkb1kr1aumtVw4, con un prompt de arranque como el del 11/12/2026 (leer REGLAS_VIGENTES, su dominio, PERSONAS, SISTEMA, estado/gmail/traspaso.md y pendientes-del-dia.md; verificar Gmail, Calendar, Sheets y Drive; GMAIL carga la skill agustin-koatz-voz; contestar a ORQ en una línea).
   - A las viejas: que dejen estado/gmail/traspaso.md al día (commit y push); la CASILLA vieja suelta el PR #2 (unsubscribe_pr_activity) y la nueva se suscribe.
   - Tareas de CASILLA (Arranque 8:20, Pasadas 12:20 y 16:20, envíos de una sola vez pendientes): recrealas en la CASILLA nueva con create_trigger, persistent_session_id nuevo y el texto EXACTO de cada una (get_trigger). Verificalas y recién ahí borrá las viejas. GMAIL no tiene tareas.
   - BRIEFING: recreá su tarea (AGENTES.md) cambiando el id de CASILLA por el nuevo; verificá y borrá la vieja.
   - Avisos solo a quien le toca: TELEGRAM (ids de GMAIL y CASILLA), MINUTADOR (CASILLA), VIE NEWS y REPORTE EM (CASILLA y GMAIL), NEWTON PM, NEWTON PROV, VENTAS y EDUVIE (GMAIL).
   - Bitácora: AGENTES.md, SISTEMA.md, estado/mapa.json, la wiki (respaldos/mapa-agentes.html, misma URL), copias en prompts/ y la consolidación (trig_01AR9c6XSL4TvSUBXc2r4LGT) si nombra ids. Decisión en decisiones/ (solo esta vez).
   - Archivá las dos viejas y decile a Agustín (chat de ORQ y ADA) que fije los dos chats nuevos (tres puntitos → Fijar).
2. Reprogramá esta misma tarea (update_trigger de trig_01299fivC5bD8k1LcQxuvnb9 con run_once_at) para dentro de 10 días a las 07:43 y anotá la fecha en AGENTES.md.

ÚLTIMO PASO · LATIDO (siempre, también si algo falló). Agregá al final de estado/latidos/orq-renovacion-gmail.md una línea "AAAA-MM-DD HH:MM · ok" o "AAAA-MM-DD HH:MM · error: <motivo>" (hora Argentina). Commit y push con el protocolo de escritura: git pull antes; si la subida falla por cambios remotos, volvé a traer y reintentá hasta 3 veces; nunca forzar ni reescribir la historia.
