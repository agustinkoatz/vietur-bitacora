# ORQ · Renovar la sesión de un agente (procedimiento general)

Aprobado por Agustín el 09/12/2026 (decisiones/2026-12-09_1830_orq.md, punto 4): "si no se rompe nada, no me molesta que lo hagas. acordate siempre ahora que renovas, es que quede igual con el mismo nombre exacto y mismo icono/logo de sesión, y la vieja archivada para no verla."
GMAIL tiene su propio procedimiento cada 10 días (prompts/orq_renovacion_gmail.md); este es para el resto.

1. Antes: get_session de la vieja (título exacto, tags, modelo, environment_id, repos, memory_mode) y list_triggers de las tareas atadas a esa sesión. Si el agente está en medio de algo con Agustín (turno activo o pregunta sin responder en la última hora), esperar.
2. Pedirle a la vieja (send_message) que deje todo lo propio escrito en la bitácora o en su repo (traspaso en estado/TRASPASO_<AGENTE>_AAAA-MM-DD.md si tiene algo que no está escrito), commit y push, y que confirme en una línea.
3. create_session: mismo título exacto, mismos tags, mismo modelo, mismo environment_id y mismos repos. Prompt: quién es (nombre y función de AGENTES.md), qué leer (REGLAS_VIGENTES.md, su dominio, su archivo de procedimiento, el traspaso), que verifique sus conectores y herramientas, y que conteste en una línea qué tiene.
4. Tareas: copiar con get_trigger nombre, horario y prompt EXACTOS de cada tarea de la vieja; ORQ las crea con create_trigger y persistent_session_id de la nueva (initiation human_request; desde la sesión nueva el control de permisos lo frena, probado con BRIEFING el 10/12/2026); verificarlas con get_trigger; recién ahí borrar las viejas (delete_trigger). Si el control de permisos frena el borrado, apagarlas (enabled false) y pedirle a Agustín el OK en una línea.
5. Buzones: si la vieja estaba suscrita a un PR buzón (TELEGRAM #1, GMAIL #2, MINUTADOR #3), la vieja se desuscribe y la nueva se suscribe, y confirma.
6. Ícono: las sesiones no tienen un ícono que se pueda copiar por herramienta (get_session no lo trae). El que ve Agustín sale del título y del tipo de sesión, así que con el mismo título queda igual. Si Agustín le había puesto algo a mano, decirle una vez cómo ponerlo.
7. grep del id viejo en la bitácora (AGENTES, SISTEMA, prompts/, estado/fase2-textos/, dominios/, mapa.json, wiki) y en las tareas de otros agentes: cambiarlo, y avisar solo a los agentes que lo tienen en sus tareas.
8. archive_session de la vieja (Agustín pidió no verla).
8 bis. La sesión nueva queda colgada de ORQ en la barra (la creó ORQ) y ni ORQ ni la nueva la pueden soltar por herramienta. Avisarle a Agustín en una línea que la suelte: tres puntitos o clic derecho sobre el chat → opción de moverla al nivel superior.
9. Registro: decisiones/AAAA-MM-DD_HHMM_orq.md (tipo solo esta vez), AGENTES.md y commit.
