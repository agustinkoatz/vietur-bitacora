# Textos nuevos de las tareas (reestructuración del 04/12/2026, fase 2)

Las instrucciones de una tarea solo se pueden cambiar desde la sesión donde corre. Por eso ORQ dejó acá el texto nuevo de cada tarea y cada agente lo aplica con update_trigger (solo el campo prompt, con el contenido exacto del archivo), lo verifica con get_trigger, actualiza su copia en prompts/ y le confirma a ORQ por send_message. Horarios y pausas los cambia ORQ.

| Archivo | Agente | Tarea |
|---|---|---|
| trig_01LAPp14Cjj1pdDRngajb7e6.txt | GMAIL | Arranque 8:20 (ahora con el briefing) |
| trig_01SbR5NhSRei6iNmReGSXpVo.txt | GMAIL | Pasadas 11:20, 14:20 y 17:20 |
| trig_01CHMDCWRPuEoWo8vkgepoPJ.txt | GMAIL | Cierre del día 18:25 |
| trig_012PazVzVcQJu5gBwPhj7tRw.txt | MINUTADOR | Pasadas 12:13 y 16:13 |
| NUEVA_MINUTADOR_1810.txt | MINUTADOR | Tarea nueva L-V 18:10 |
| trig_01TYoP1igoZ8u18MyoSJpvHP.txt | MINUTADOR | Control de corte 17/12 |
| trig_016aycM1ajNRYeRc9SQyrvBU.txt | NEWTON | Resumen viernes 17:30 (borrador para Alberto) |
| NUEVA_NEWTON_1830.txt | NEWTON | Tarea nueva viernes 18:30 (envío a Alberto salvo veto) |
| trig_01XVQsJnq14kftkk6sK4cZt7.txt | LINKEDIN | Plan semanal |
| trig_01G3GLMAf3yK2N6BtiK5QzxN.txt | LINKEDIN | Publicación |
| trig_01XR3ywVRJyag9YSEX5xYfa9.txt | VIE NEWS | Control de corte 18/12 |
| VIE_NEWS_por_evento.md | VIE NEWS | Procedimiento por evento (sin tarea programada) |

BRIEFING y PRESUPUESTOS EM corren en sesión nueva por corrida: sus textos los aplicó ORQ directo.
