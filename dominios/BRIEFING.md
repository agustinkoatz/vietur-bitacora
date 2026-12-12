# Dominio · Briefing diario (Infobae + Ladevi)

El prompt completo está en la tarea programada `trig_01KQDA3VS4g83PTqJi3cJhVn` (desde el 11/12/2026; copia en prompts/) (sesión fija BRIEFING desde el 07/12/2026). Acá van las reglas que no están en el prompt.

Última revisión: 11/12/2026 · ORQ (el briefing va a CASILLA, id en estado/sesiones.json).

- Modelo Sonnet, no Opus, para bajar el consumo. Cambios que suban el costo piden OK. Referencia: USD 1,00 por corrida (25/11).
- Las notas se leen completas, no solo el comienzo (Agustín rechazó el recorte de lectura).
- Infobae: máximo 8 notas. Encabezado "Lectura estimada: 5-7 minutos".
- Ladevi: además de competidores y proveedores, valen datos de industria y distribución con valor para VIETUR (ejemplo: Uber vendiendo trenes en Europa).
- El diseño HTML del 22/11 no se toca.
- Pruebas siempre con asunto "[PRUEBA]", nunca con el definitivo.
- Esta tarea es la única que arma el briefing (el Apps Script anterior se eliminó).
- Sin revisiones diarias. La revisión semanal del 02/12 cerró sin cambios: 7 de 7 envíos sin duplicados, ~USD 1,06 por corrida, Agustín conforme con la selección de notas. TKT.Travel sigue entrando como nota mientras traiga datos nuevos.
- Cambios a la tarea, al script o al environment: solo con OK de Agustín.
- El script `/opt/briefing/briefing.py` lo instala el setup script del environment "Default". El respaldo en Drive está desactualizado (ver `SISTEMA.md`).
- El envío automático necesita que la herramienta de envío del conector de Gmail esté en "permitido", no en "pedir aprobación". El 27/11 estaba en aprobación y el briefing quedó en borrador hasta que Agustín lo habilitó.

## Revisión del 03/12/2026 (Agustín)
- 09/12/2026: el criterio de notas queda como está ("me gustan"). Prioridad a operadores mayoristas competidores; si no hay, está bien.
- 8 notas es un máximo, no una meta. Nada de notas previas a un hecho sin datos propios (formaciones probables, coberturas en vivo sin resultado).
- Cada dato del radar sale de una nota leída hoy, nunca de un briefing anterior.
- Si el briefing le llega a CASILLA después del Arranque, CASILLA lo manda en un mail aparte. En feriado, si el envío falla por el permiso de Gmail, BRIEFING deja borrador y avisa por ADA "BRIEFING EN BORRADOR".
- CASILLA (antes GMAIL) arma con el JSON el mail "BRIEFING + ARRANQUE DEL DÍA": el briefing va primero y con la plantilla original (`respaldos/briefing/mail_arranque.py` reusa la de `briefing.py`). Si cambia la plantilla de `/opt/briefing/briefing.py`, hay que actualizar también la copia de `respaldos/briefing/briefing.py`, porque de ahí toma el formato CASILLA.
- Decidido que no: control propio a las 9:05. El briefing no se pasa a ningún agente salvo a CASILLA para el Arranque (04/12/2026; CASILLA desde el 11/12).

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.
- L-V 8:05, sin sábados ni domingos. En día hábil no manda mail: le pasa el JSON del briefing a CASILLA por send_message para el Arranque (id vigente en estado/sesiones.json, porque CASILLA se renueva cada día hábil). En feriado (lista copiada en su texto) manda el mail como antes.
