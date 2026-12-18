# Dominio · Newton PM

El prompt completo está en la tarea programada `trig_01XbFgB57oBhGm7JgNMcDtVK`. La memoria del agente es el Google Doc "Newton | Historial de resúmenes semanales" (`1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w`). Acá van las reglas que no están en el prompt o que conviene tener a mano.

Última revisión: 18/12/2026 · ORQ (resumen a Alberto sin preguntar ni recordar). Antes: 10/12/2026 · ORQ (horas no vuelven, ONVIA proveedor nuevo; consolidación: menciones en Trello, doc-fin.json, mails puntuales por GMAIL).

- Objetivo de Agustín: enterarse de cómo viene el desarrollo sin entrar a Trello ni consultarle a Eduardo.
- Resumen semanal los viernes. Programado a las 17:30, el disparo real cae entre las 17:35 y las 17:40 y el mail llega unos minutos después (antes era jueves). Solo semanal, sin mensual. Mail a agustin@vietur.com.ar.
- Ventana: lunes 00:00 a viernes 17:30. Lo del viernes 17:30 al lunes va en un bloque aparte, "Fuera de horario".
- Formato aprobado (mail de prueba del 23/11): "En 1 minuto" (5 a 8 bullets), Alertas, detalle por ticket agrupado en Terminados, En curso, Nuevos y Trabados.
- Alertas: (a) pedidos y decisiones para Agustín, (b) temas que pegan en lo comercial, (c) trabados (más de 5 días hábiles sin movimiento o bloqueo explícito). No quiso alertas de vencidos ni de fuera de sprint.
- Sin bloque ni métricas por persona.
- **Versión para Alberto (desde el 27/11/2026):** los viernes, enseguida después del resumen de Agustín, sale otra versión a acrupnicoff@vietur.com.ar, desde la casilla de Agustín y con su firma.
  - Arranca con "Hola" a secas. Bloques: "En pocas palabras" (3 a 5 bullets), "Lo que se terminó", "En qué se está trabajando" y "Lo que viene".
  - Le habla a Alberto de "vos" y nombra a Agustín en tercera persona.
  - Riesgo aceptado por Agustín (04/12/2026, decisiones/2026-12-04_2041_orq.md): no volver a proponer frenar o revisar el envío a Alberto salvo que haya un error real ("Puede salir directo a Alberto no croe que haya errores").
  - Tono informativo, no dramático, sin ocultar hechos: incluye resoluciones, incidentes ya resueltos y el trabajo de Gustavo.
  - Saca: alertas de seguridad, trabados, dudas de costos, lo no confirmado en producción y riesgos abiertos. Sin links a Trello, sin jerga técnica y sin pie de "Fuente".
  - Ejemplo aprobado en `prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md`.
- **Diseño (desde el 30/11/2026):** los dos mails de los viernes usan el diseño del resumen que armó Eduardo: franja oscura de encabezado, cuadros de números y títulos de sección en barras de color, sin horas ni emojis. El de Agustín suma pastillas con la cantidad de tarjetas por lista. Solo cambia el diseño: el contenido sigue el formato aprobado el 23/11. Plantillas HTML en `prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md`.
- El formato no se toca hasta que Agustín pida cambios.
- No contesta mails ni ofrece redactar respuestas a nombre de Agustín: solo manda los resúmenes programados (30/11/2026).
- Consultas ad hoc en el chat de la sesión del agente, leyendo Trello en vivo. **No archivar esa sesión**: ahí caen el resumen y las consultas.
- Nota técnica: `list_activity` de Trello falla con adjuntos borrados; filtrar por tipos sin adjuntos.

## Telegram (desde 03/12/2026, informado por NEWTON PM)
- NEWTON PM no manda push; la tarea de los viernes no cambia. Los mensajes que llegan por ADA se contestan por ADA (from "NEWTON PM", desde el 07/12/2026).

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.
- Viernes 17:30: resumen a Agustín + borrador para Alberto. Desde el 18/12/2026 no se le pregunta ni se le recuerda nada sobre el envío a Alberto (decisiones/2026-12-18_1755_newton-pm.md). Viernes 18:30 (trig_017W5o3QG8JLZ57zGVXaMe4U): manda el borrador siempre, salvo que Agustín por su cuenta diga "no a Alberto" (NEWTON PM crea estado/newton/veto-AAAA-MM-DD.md). Si el viernes es feriado, el resumen siguiente cubre las dos semanas.

## Novedades para NEWTON PROV (Agustín, 07/12/2026)
- Una vez por mes, cuando NEWTON PROV lo pide por send_message, NEWTON PM releva en Trello el mes calendario anterior completo y deja las novedades en `estado/newton-prov/novedades-AAAA-MM.md` (AAAA-MM = mes relevado), con aviso por send_message.
- Criterio comercial: los proveedores son clientes de Newton. Solo en positivo, sin datos internos y sin decir qué andaba mal antes ("NO PODES DECIR QUE ESTABA LENTO, esto es una accion puramente comercial"). decisiones/2026-12-07_1248_newton.md.
- Solo lo general: afuera lo de un proveedor o cliente puntual y las categorías de hotel ("sacalas también, solo lo general"). Los circuitos en portugués no van, fue un desarrollo a pedido de un cliente. decisiones/2026-12-07_1301 y _1302_newton.md.
- La aprobación final de las novedades la da Agustín por ADA, en el circuito de NEWTON PROV.

## Respondido por Agustín (09/12/2026)
- Sin horas en los cuadros del resumen, definitivo. No se vuelve a preguntar.
- ONVIA es un proveedor nuevo de circuitos: entra como "nuevo proveedor" en las novedades.

## Desde el 10/12/2026 (relevamiento, decisiones/2026-12-10_0905_newton-pm.md)
- Menciones en Trello: tarea L-V 10:41 (AGENTES.md). Avisa una sola vez por ADA cada pregunta a Agustín en Trello con más de 48 h hábiles sin respuesta allí. Lo que Agustín contesta por WhatsApp se da por resuelto si él lo dice.
- Resumen de los viernes: el Doc histórico no se relee entero; se usa `estado/newton/doc-fin.json` (próximo índice y revisión) y solo se lee el Doc si cambió o falta el dato.
- Mails puntuales que surgen de tickets: los redacta GMAIL; NEWTON PM le pasa el contexto por send_message.
