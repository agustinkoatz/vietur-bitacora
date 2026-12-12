# Traspaso de ORQ · 12/12/2026

Escrito por la sesión vieja de ORQ (session_01Pa7M7i8kbivcgUX2CUsG3j) para la nueva. Todo lo demás está en REGLAS_VIGENTES.md, AGENTES.md, SISTEMA.md, ESTADO_ORQ.md, dominios/ y decisiones/.

## Cómo está el sistema (semana del 07 al 11/12)
- GMAIL se partió el 11/12 en GMAIL (mesa de Agustín, sin tareas) y CASILLA (fondo: vigía, Arranque 8:20, pasadas 12:20 y 16:20). A Agustín le gustó cómo quedó ("hoy pude trabajar bien con Gmail").
- CASILLA se renueva cada día hábil a las 07:43 (tarea de ORQ trig_012EwYuYuzpZiFy35Gfsbuot) desde el lunes 14/12; sus tareas son cortas y apuntan a prompts/casilla_arranque.md y prompts/casilla_pasada.md. GMAIL se renueva cada 10 días a las 07:13 (trig_01299fivC5bD8k1LcQxuvnb9, próxima 21/12).
- Los ids vigentes de ORQ, GMAIL y CASILLA están en estado/sesiones.json. Todos los agentes los leen de ahí.
- Vigía: despierta a CASILLA como mucho cada 30 minutos (Agustín cambió la línea del script el 11/12).
- ADA: el nombre del agente al principio alcanza, sin signo (VENTAS, CASILLA y TELEGRAM sin signo solo en mayúsculas o con @). Probado OK el 11/12.

## Pendientes con fecha
- Lunes 14/12: primera renovación diaria de CASILLA (07:43) y renovación de NEWTON PM (09:13, trig_01J3p4rJYaPVkFa6FzTKJeGB). En la consolidación del 14/12, mirar que la renovación de CASILLA haya salido bien (latido orq-renovacion-casilla) y que el vigía despierte como mucho cada 30 minutos.
- Viernes 18/12: la consolidación le pasa a Agustín por ADA el resumen de consumo de GMAIL y CASILLA (paso 9f). Contexto: el 11/12 CASILLA gastó ~USD 84 de referencia con 59 despertadas y 761k de contexto; con renovación diaria y vigía cada 30 se esperaba bajar a 25-35 por día. Si no bajó, proponer pasar CASILLA a Sonnet (Agustín todavía no lo vio; se le mencionó como tercera palanca).
- 18/12 19:00: corte de VIE NEWS (tarea de VIE NEWS). 21/12: renovación de VIE NEWS si sigue (trig_019kv8MbM7gJea91A2D7GPTc).
- 02/01/2027: revisión mensual (trig_01QDy6ib9X47Hpm12DCGTGNu). 07/01/2027: renovar REPORTE EM y fecha para EDUVIE (trig_01ATZ78hwq3tzkW7aufBevXt).

## Lo que sé y no está escrito en otro lado
- La wiki (respaldos/mapa-agentes.html, https://claude.ai/artifact/JbPz9dWW1EKr3bfQKkVagS) ahora es un organigrama ilustrado con puestos de empresa y una historieta de 8 viñetas. A Agustín le encantó. El mapa de estaciones y el manual largo no le servían: no volver a eso. Si cambia un agente o un horario, actualizar los arrays P, A y V del script.
- "Morning brief" y "Heartbeat" son del asistente de la app de Claude que Agustín usa desde el celular: no se tocan (AGENTES.md → Sesiones que no son agentes).
- REGLAS_VIGENTES.md está en ~1850 palabras, un poco arriba del tope de ~1800; recortar solo sin perder reglas.
- La skill agustin-koatz-voz no tiene todavía la regla del cierre de FUP ("Avisame" sin "Gracias", 10/12). Vive en la cuenta de Agustín y en el repo de VENTAS; ORQ no la edita. Si Agustín pregunta, se la puede actualizar él o pedirlo a la sesión que la maneja.
- Tactiq a veces no guarda la transcripción en Drive (11/12 Ladevi, 04/12 Estefanía Repetti): el detector no se entera. MINUTADOR le pide a Agustín el resumen. Si se repite, investigar la configuración de guardado de Tactiq.
- GMAIL y CASILLA comparten estado/gmail/traspaso.md (una sección cada uno).
- El contexto de ORQ vieja llegó a ser enorme: renovar ORQ cada tanto (cuando pase de ~600k tokens) con este mismo procedimiento.
