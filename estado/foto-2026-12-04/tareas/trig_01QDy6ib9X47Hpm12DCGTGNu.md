# ORQ · Revisión mensual del sistema de agentes

- id: trig_01QDy6ib9X47Hpm12DCGTGNu
- agente: ORQ
- sesión: session_01Pa7M7i8kbivcgUX2CUsG3j
- horario: CRON_TZ=America/Argentina/Buenos_Aires 13 10 2 * *
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2027-01-02T13:13:00Z
- última corrida:  
- actualizada: 2026-12-04T15:01:53.706305Z

## Texto completo de instrucciones (credenciales redactadas)

```
[ORQ · REVISIÓN MENSUAL] Pedido de Agustín (DECISIONES 2026-12-03, cambio 22): repetir todos los meses la revisión del sistema de agentes, en formato de lista sí/no.

0. Si hoy es sábado, domingo o feriado en Argentina, no hagas nada más: programá con send_later este mismo texto para el siguiente día hábil a las 10:13 (hora Argentina) y terminá.
1. git pull en /home/user/vietur-bitacora. Leé REGLAS_VIGENTES.md, AGENTES.md y las entradas de DECISIONES.md desde la última revisión (carpeta revisiones/).
2. Mandale a cada agente activo de AGENTES.md (send_message, "ORQ → <AGENTE>") esta consigna corta: "Revisión mensual. En no más de 15 líneas, con evidencia del último mes: qué funcionó, qué falló o te corrigió Agustín, qué instrucción quedó vieja o contradictoria y los cambios concretos que propondrías (texto actual → texto propuesto). Separá evidencia de suposición. No repitas lo que Agustín ya rechazó (DECISIONES). Escribilo en revisiones/AAAA-MM/<AGENTE>.md, commit y push, y avisame." Esperá las respuestas mirando el repo (máximo 2 horas). Si alguno no responde, seguí sin él y decilo.
3. Cruzá con la bitácora: marcá lo que un agente omite o pinta mejor de lo que es. Sumá tu autoevaluación como ORQ y el consumo de cada sesión (get_session, cost_usd del mes, precio de lista del plan Max).
4. Revisá el estado de cada cambio aprobado en la revisión anterior: aplicado y funcionando, aplicado sin efecto o pendiente. Contá las correcciones de tono y de nombres del mes contra el mes anterior.
5. Entregale a Agustín en este chat, primero, el estado de los cambios del mes anterior en pocas líneas, y después un listado numerado en lenguaje simple, una línea por cambio con el porqué, para contestar sí o no, ordenado por importancia. Sin tope de cantidad: entran todos los que sirven y tienen evidencia; los que no mueven la aguja quedan afuera. Nada de documento largo salvo que lo pida. No vuelvas a proponer lo que dijo que no, salvo que haya cambiado algo y lo digas. Mandale una push corta: "Revisión mensual lista para aprobar".
6. Dejá en DECISIONES.md la entrada "AAAA-MM-DD · ORQ · Revisión mensual enviada…" y guardá la lista en revisiones/AAAA-MM/LISTA.md. Commit y push. No apliques nada hasta que Agustín responda.
7. Controlá que la renovación de GMAIL cada 20 días siga programada (list_triggers: "ORQ · Renovación de GMAIL (cada 20 días)" con fecha futura). Si no está, reprogramala con el texto de prompts/orq_renovacion_gmail_20_dias.md y decilo en la revisión.
```
