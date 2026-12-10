# NEWTON PM · Menciones en Trello sin respuesta

- ID: trig_01QnYAGCrY9zKW3Zhan6fAcJ
- Horario: CRON_TZ=America/Argentina/Buenos_Aires 41 10 * * 1-5 (L-V 10:41)
- Sesión: la de NEWTON PM (persistent_session_id session_01Pa7M7iGhqNWQFj1a8omqsq), initiation human_request.
- Estado: VIGENTE desde el 10/12/2026. Creada y verificada con get_trigger. Aprobada por Agustín el 09/12/2026 (decisiones/2026-12-09_1830_orq.md), pedida por ORQ.
- Archivos: estado/newton/menciones-avisadas.md (lo ya avisado, para no repetir) y estado/latidos/newton-menciones.md.

## Prompt

```text
PASO 0 · FERIADOS (antes que nada). git pull en /home/user/vietur-bitacora y leé SISTEMA.md, sección Feriados. Si hoy (America/Argentina/Buenos_Aires) figura en la lista, agregá al final de estado/latidos/newton-menciones.md la línea "AAAA-MM-DD HH:MM · salteado-feriado" (hora Argentina), commit y push, y terminá sin hacer nada más.

[NEWTON PM · MENCIONES EN TRELLO SIN RESPUESTA · L-V 10:41] Tarea aprobada por Agustín el 09/12/2026 (decisiones/2026-12-09_1830_orq.md).
1. BITÁCORA. Leé REGLAS_VIGENTES.md, dominios/NEWTON_PM.md y los archivos de decisiones/ con fecha posterior a la de decisiones/_consolidado_hasta.txt. Leé estado/newton/menciones-avisadas.md (ids de comentarios ya avisados; si no existe, empezá vacío).
2. DATOS. Tablero "DESARROLLO NEWTON" (ARI ari:cloud:trello::board/workspace/656f1bc2526ec54b5e36d4e1/6ac3c8b15f4ee3fae6169f92). Usá trelloReadBoard list_activity con type ["COMMENT"] y paginá hasta cubrir los últimos 15 días corridos. Si la salida se guarda en un archivo, procesala con python.
3. QUÉ CUENTA. Un comentario de otra persona (no de Agustín, miembro "Agustin", usuario agustin47841400) que le pregunta, le pide algo o le plantea una decisión a Agustín: lo menciona con @agustin47841400 o lo nombra ("Agus", "Agustín") y espera una respuesta suya. NO cuenta si solo lo copian en una novedad o un "listo en prod", ni si la pregunta es para otro.
4. SIN RESPUESTA. Cuenta solo si pasaron más de 48 horas hábiles (lunes a viernes, sin feriados de SISTEMA.md) desde el comentario y en esa tarjeta no hay después un comentario de Agustín ni otro que muestre que ya se resolvió (por ejemplo "ya lo hablamos con Agus"). Sacá los que ya estén en menciones-avisadas.md: cada pregunta se avisa una sola vez.
5. AVISO. Si quedó alguna, mandá UN solo mensaje por ADA (comando de SISTEMA.md, sección Telegram, from "NEWTON PM"), corto, una línea por pregunta: tarjeta con link, quién pregunta, qué pide en pocas palabras y desde cuándo (DD/MM). Arrancá con "Te preguntaron en Trello y sigue sin respuesta ahí:". Sin contenido sensible (contraseñas, datos de personas). Después agregá los ids de esos comentarios con la fecha a estado/newton/menciones-avisadas.md, commit y push. Si no quedó ninguna, no avises nada.
6. No contestes en Trello ni mandes mails: solo avisás a Agustín.

ÚLTIMO PASO · LATIDO (siempre, también si no hubo menciones o algo falló). Agregá al final de estado/latidos/newton-menciones.md una línea "AAAA-MM-DD HH:MM · ok" (con "· N avisos" si hubo) o "AAAA-MM-DD HH:MM · error: <motivo>" (hora Argentina). Commit y push con el protocolo de escritura: git pull antes; si la subida falla por cambios remotos, volvé a traer y reintentá hasta 3 veces; nunca forzar ni reescribir la historia.
```
