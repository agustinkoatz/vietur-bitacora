NEWTON PROV · Revisión extra del informe de NOVIEMBRE 2026 (orden de Agustín por ADA el 15/12/2026: "Segui mirando toda la semana hasta que aparezca"). Tarea temporal: solo 16, 17 y 18/12/2026.
Tarea: trig_01ULtCK6YuoWsjxWkZJbSBN8 · cron CRON_TZ=America/Argentina/Buenos_Aires 17 11 16-18 12 * · atada a session_01Pa7M7i97fwxLBfwMHLkSJh. Se borra (con este archivo) al aparecer el informe o el 18/12.

1. git pull en /home/user/vietur-bitacora. Si hoy es feriado según SISTEMA.md, latido "salteado-feriado" y terminar.
2. Si estado/newton-prov/estado-mes.json ya dice "esperando-novedades" o "enviado" para 2026-11: borrar esta tarea programada (ver "Al borrar"), latido y terminar.
3. Buscar en Drive: '1GCIgkeSkNfg0eSGtrkrFOVAfUsin1jtZ' in ancestors and title contains 'Informe de Proveedores' and title contains 'NOV'.
   - Si está: seguir los pasos 4 a 6 del prompt de la tarea mensual (prompts/newton-prov-revision-mensual.md) y PROCEDIMIENTO.md: guardar hoja 1, actualizar contactos, pedirle a NEWTON PM (id vigente en estado/sesiones.json) las mejoras del mes, armar el texto y proponérselo a Agustín por ADA (marcar aparte el punto de ONVIA). estado-mes.json = esperando-novedades. Avisarle por ADA que apareció el informe. Después borrar esta tarea programada (ver "Al borrar").
   - Si no está y hoy es 16 o 17: no avisar nada.
   - Si no está y hoy es 18: avisar por ADA "Hoy viernes 18 y Gustavo todavía no subió el informe de noviembre. Dejo de mirar; si querés que siga, decime." y borrar esta tarea programada (ver "Al borrar").
Al borrar: delete_trigger trig_01ULtCK6YuoWsjxWkZJbSBN8, borrar prompts/newton-prov-revision-extra-2026-11.md (commit) y avisarle a ORQ (id vigente en estado/sesiones.json) por send_message que la tarea se borró, para que la saque de AGENTES.md y mapa.json.
4. Última acción: línea en estado/latidos/newton-prov.md (fecha, hora, "ok" o "sin-informe"), commit y push.
