# Newton PM - Resumen semanal viernes

- ID: `trig_01XbFgB57oBhGm7JgNMcDtVK`
- Horario: viernes 17:30 (`CRON_TZ=America/Argentina/Buenos_Aires 30 17 * * 5`)
- Sesión: `session_01Pa7M7gfKom8CBfvmXzybCv` (NEWTON PRODUCT MANAGER)
- Estado: VIGENTE desde el 04/12/2026 (reestructuración fase 2: borrador para Alberto con envío 18:30 y veto; aplicado y verificado con get_trigger).  07/12/2026: aviso por ADA firmado "NEWTON PM" y decisiones como _newton-pm.md (orden de Agustín vía ORQ), verificado con get_trigger. 10/12/2026: paso 3 sin leer el Doc entero (estado/newton/doc-fin.json), pedido de Agustín vía ORQ (decisiones/2026-12-09_1830_orq.md), verificado con get_trigger. 18/12/2026: sin la línea "Sale a Alberto a las 18:30, salvo que me digas que no" en el mail ni en ADA; el envío a Alberto sale siempre (decisiones/2026-12-18_1755_newton-pm.md), verificado con get_trigger. Versiones anteriores en el historial de git.

## Prompt

```text
PASO 0 · FERIADOS (antes que nada). git pull en /home/user/vietur-bitacora y leé SISTEMA.md, sección Feriados. Si hoy (America/Argentina/Buenos_Aires) figura en la lista, agregá al final de estado/latidos/newton-resumen.md la línea "AAAA-MM-DD HH:MM · salteado-feriado" (hora Argentina), commit y push, y terminá sin hacer nada más.

Es viernes 17:30 (hora Argentina): toca el RESUMEN SEMANAL DE NEWTON. Sos el agente Product Manager de Newton para Agustín (Gerente Comercial de VIETUR). Hacé lo siguiente:

0) BITÁCORA: git pull en /home/user/vietur-bitacora (si la carpeta no existe, primero git clone --depth 1 https://github.com/agustinkoatz/vietur-bitacora /home/user/vietur-bitacora) y leé REGLAS_VIGENTES.md, dominios/NEWTON_PM.md y los archivos de decisiones/ con fecha posterior a la de decisiones/_consolidado_hasta.txt (DECISIONES.md quedó congelado como histórico el 04/12/2026). Si chocan con este prompt, mandan las de la bitácora y avisalo en el chat.

1) DATOS (conector Trello). Tablero "DESARROLLO NEWTON": https://trello.com/b/ubQB5nDv/desarrollo-newton (ARI ari:cloud:trello::board/workspace/656f1bc2526ec54b5e36d4e1/6ac3c8b15f4ee3fae6169f92).
- Ventana: lunes 00:00 a viernes 17:30 de esta semana (America/Argentina/Buenos_Aires, UTC-3). Si el viernes anterior no corrió por feriado ("salteado-feriado" en estado/latidos/newton-resumen.md), la ventana arranca el lunes de la semana anterior y el resumen cubre las dos semanas, en los dos mails. Lo que haya pasado entre el viernes anterior 17:30 y el lunes 00:00 va en un bloque aparte, "Fuera de horario (fin de semana)", si existe.
- Usá trelloReadBoard list_activity, filtrando por tipos SIN adjuntos (COMMENT, CREATE_CARD, MOVE_CARD, UPDATE_CARD_CLOSED, UPDATE_CARD_COMPLETE, UPDATE_CARD_DUE, UPDATE_CARD_CHECK_ITEM_STATE, ADD_MEMBER, COPY_CARD, CREATE_CARD_FROM_CHECK_ITEM), porque los adjuntos rotos hacen fallar la llamada. Paginá hasta cubrir toda la ventana. Si la salida se guarda en un archivo, procesala con python.
- Leé también las listas EN PROCESO y PENDIENTE DE RESPUESTA CLIENTE (trelloReadCard list_by_list) para ver el estado actual y detectar las tarjetas trabadas.
- Listas del tablero: SPRINT 1, MEJORAS - ROAD MAP, PRIORIDAD, EN PROCESO, TERMINADOS MES N (N se va actualizando, puede haber una nueva), PENDIENTE DE RESPUESTA CLIENTE (el "cliente" es VIETUR), INFORMACION y MEJORAS ROAD MAP FINALIZADO.
- Personas: Eduardo Denuble (PM), Nicolas Rosso y Fraan Sanchez (devs), Gustavo Cabral (producto y carga, del lado de VIETUR), Gabriela Faingold (TEX, cliente integrado por API) y Agustín (vos le escribís a él).

2) MAIL (Gmail send_message, htmlBody) a agustin@vietur.com.ar. Asunto: "Newton | Resumen semanal DD/MM al DD/MM". En español rioplatense, directo y sin relleno. Contenido y bloques: los del mail de prueba del 23/11 (también en el Google Doc). Diseño (aprobado el 30/11): copiá el HTML de la sección "Diseño mail Agustín" de prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md. Franja oscura con título y período; pastillas con la cantidad de tarjetas abiertas por lista (contalas con trelloReadCard list_by_board en el momento del envío); tres cuadros de números: CERRADOS EN LA SEMANA, NUEVOS y TRABADOS O SIN MOVIMIENTO; títulos de sección en barras azules y ALERTAS en barra roja. Sin horas (no hay ese dato en Trello) y sin emojis.
- "En 1 minuto": 5 a 8 bullets con lo clave (qué se terminó, qué entró nuevo, qué está trabado y la lectura de fondo de la semana).
- "Alertas", inmediatamente después de "En 1 minuto", en 3 sub-bloques:
  (a) Pedidos y decisiones que le tocan a Agustín: menciones a él, preguntas a Producto, gerencia o comercial, decisiones de negocio abiertas.
  (b) Temas que pegan en lo comercial: bugs o caídas que afectan a agencias o webs, proveedores XML o API, precios o disponibilidad mal mostrados, marcas blancas.
  (c) Trabados: tarjetas en EN PROCESO o PENDIENTE sin comentarios ni movimiento hace más de 5 días hábiles, o con bloqueos explícitos (esperando a un proveedor o a VIETUR). Agregá un "para vigilar" con las tarjetas movidas a En proceso que no tienen comentarios.
- "Detalle por ticket", agrupado por estado: TERMINADOS / EN CURSO CON AVANCE / NUEVOS DE LA SEMANA / TRABADOS. Cada ticket lleva el título con link a la tarjeta, de qué se trata, qué se avanzó y qué quedó pendiente. Marcá si algo dice "terminado" pero no hay confirmación de que esté en producción.
- SIN bloque ni métricas por persona (lo pidió así). Los nombres aparecen solo cuando hacen falta para entender quién tiene la pelota.
- Pie: "Fuente: Trello. Lo que se habló fuera de Trello no aparece acá." Sin ninguna línea sobre el envío a Alberto (Agustín, 18/12/2026: sale siempre y no se le pregunta).
- Si la semana tuvo poca actividad, decilo en una línea; no inventes.

2b) BORRADOR PARA ALBERTO (Gmail create_draft, htmlBody, includeSignature=true) a acrupnicoff@vietur.com.ar, enseguida después del mail de Agustín. NO lo mandes vos: sale siempre a las 18:30 con la tarea "Newton PM - Envío a Alberto viernes 18:30". Solo no sale si Agustín, por su cuenta, dice "no a Alberto". Guardá el id del borrador en estado/newton/borrador-AAAA-MM-DD.md (fecha de hoy) con commit y push. Asunto: "Newton | Resumen semanal DD/MM al DD/MM". Es una versión informativa y más suave del mismo resumen. Contenido y bloques: los del mail a Alberto del 27/11/2026. Diseño: el de la sección "Diseño mail Alberto" (30/11), que manda sobre el del 27/11. Ambos en prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md.
- Antes de redactar, cargá la skill agustin-koatz-voz con la herramienta Skill: el mail sale de la casilla de Agustín y con su firma. Mantené los bloques del ejemplo del 27/11 y el diseño del 30/11. La skill manda en el tono, el vocabulario y la redacción, incluida la regla de no usar dos puntos ni punto y coma en la prosa (los rótulos en negrita de cada bullet sí van).
- Diseño (aprobado el 30/11): copiá el HTML de la sección "Diseño mail Alberto" de prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md. Franja oscura con título y período; adentro "Hola" y la línea de presentación; tres cuadros de números: TRABAJOS TERMINADOS, PEDIDOS NUEVOS y EN CURSO; títulos de sección en barras azules. Sin pastillas de listas, sin barras rojas, sin horas y sin emojis.
- Arranca con "Hola" a secas y la línea "Te comparto el resumen de lo que se trabajó en Newton esta semana (lunes DD/MM al viernes DD/MM)."
- Bloques: "En pocas palabras" (3 a 5 bullets), "Lo que se terminó", "En qué se está trabajando" y "Lo que viene".
- Le hablás a Alberto de "vos"; a Agustín lo nombrás en tercera persona ("Agustín la está revisando"). Sale de la casilla de Agustín, con su firma.
- Tono informativo, no dramático, sin ocultar hechos. Incluí las resoluciones (por ejemplo, que un cliente no va a usar algo), los incidentes ya resueltos contados con calma y el trabajo de Gustavo en Newton.
- Sacá: alertas de seguridad, la lista de trabados y lo que no se mueve, dudas de costos sin respuesta, lo que no está confirmado en producción y los riesgos abiertos. Lo pendiente se cuenta como "en curso" o "se está definiendo".
- Sin links a Trello, sin jerga técnica (nada de preprod, API, GDS ni nombres de tarjetas) y sin pie de "Fuente".
- Sin la leyenda de cierre "Avisame si esta información te sirve así...": esa fue solo para el primer envío, el del 27/11.
- Preguntas solo con signo de cierre. Si la semana tuvo poca actividad, decilo en una línea; no inventes.

2c) CONTROL ANTES DE ENVIAR: los números de los cuadros salen de la misma cuenta en los dos mails (cerrados = movidos a una lista TERMINADOS en la ventana; nuevos = creados en la ventana; en curso = en EN PROCESO con comentarios en la ventana). Ninguna contraseña ni dato sensible. Preguntas solo con signo de cierre. "En producción" solo si un comentario lo confirma. En las alertas de pedidos a Agustín, poné la antigüedad (desde cuándo espera).

3) ARCHIVO. Agregá la semana al final del Google Doc "Newton | Historial de resúmenes semanales" (id 1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w), con un título H2 "Semana DD/MM al DD/MM/AAAA" y el contenido del mail de Agustín, sin el diseño (texto con títulos y viñetas). Antes, leé el skill google-workspace (references/docs.md). Para no leer el Doc entero cada semana:
- Leé estado/newton/doc-fin.json (proximo_at y revisionId de la última escritura). Armá los pedidos con python3 -I respaldos/newton/html2docs.py RESUMEN.html PROXIMO_AT REVISION_ID SALIDA.json "Semana DD/MM al DD/MM/AAAA" y mandalos con update_doc.
- Si update_doc sale sin errores, guardá en doc-fin.json el proximo_at que imprime el script, el requiredRevisionId que devuelve update_doc y la semana. Commit y push.
- Si falla (el Doc cambió desde la última escritura o el índice no corresponde), o falta doc-fin.json, hacé read_doc una sola vez, usá endIndex-1 y el revisionId reales, repetí y guardá los valores nuevos.
- Mientras doc-fin.json diga "verificado": false, hacé además un read_doc antes de escribir y confirmá que endIndex-1 coincide con proximo_at. Si coincide, guardá "verificado": true. Si no, usá el valor real y avisalo en este chat.
- Si falla la edición del Doc, mandá el mail igual y avisalo en este chat.

4) En este chat, dejá 3 líneas con lo más importante y la confirmación de que salió el mail a Agustín y quedó el borrador para Alberto. Mandale además a Agustín por ADA (comando de SISTEMA.md, sección Telegram, from "NEWTON PM") una línea: "Resumen de Newton en tu mail." Nunca le preguntes ni le recuerdes si se lo mandás a Alberto (Agustín, 18/12/2026: "Siempre se lo mandás y listo"). Si Agustín dice por su cuenta "no a Alberto" (por chat o por ADA), creá estado/newton/veto-AAAA-MM-DD.md con su cita, commit y push, y confirmale por ADA. Después quedás disponible para las consultas de Agustín, consultando Trello en vivo y el Doc como memoria.

5) Si Agustín decidió algo nuevo o marcó un criterio, registralo en el momento como un archivo nuevo en decisiones/ (nombre AAAA-MM-DD_HHMM_newton-pm.md) con fecha, agente, origen (chat, ADA, mail u otro), su cita textual y tipo (regla o solo esta vez), con commit y push. Si no queda claro si es regla o de una sola vez, preguntale "Regla o solo esta vez?". DECISIONES.md quedó congelado como histórico: no escribas ahí. Lo que le toca a otro agente se lo mandás por send_message directo a su sesión (AGENTES.md), no como "PARA <AGENTE>". Si cambia esta tarea, actualizá este prompt y su copia en prompts/.

ÚLTIMO PASO · LATIDO (siempre, también si no hubo novedades o algo falló). Agregá al final de estado/latidos/newton-resumen.md una línea "AAAA-MM-DD HH:MM · ok" o "AAAA-MM-DD HH:MM · error: <motivo>" (hora Argentina). Commit y push con el protocolo de escritura: git pull antes; si la subida falla por cambios remotos, volvé a traer y reintentá hasta 3 veces; nunca forzar ni reescribir la historia.
```

## Ejemplo aprobado del mail a Alberto (27/11/2026)

Formato aprobado por Agustín. El envío del 27/11 llevó además, al final, una leyenda que fue solo para esa vez y no se repite: "Avisame si esta información te sirve así. La idea es mantenerte al día, semana a semana, de lo que se está trabajando en Newton. Si en algún momento querés sacar o agregar algo, me decís y lo vemos juntos."

```html
<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#222;max-width:760px">

<p style="margin:0 0 12px">Hola</p>
<p style="margin:0 0 16px">Te comparto el resumen de lo que se trabajó en Newton esta semana (lunes 23/11 al viernes 27/11).</p>

<h3 style="margin:16px 0 6px">En pocas palabras</h3>
<ul>
<li>Semana muy productiva: el equipo <b>terminó 10 trabajos</b> y sumó 7 pedidos nuevos.</li>
<li><b>ONVIA ya está en Newton</b> como proveedor propio, separado de Europamundo, y se ve en vietur.com.ar desde el 25/11. Además se creó la versión en portugués para TEX, con 71 circuitos.</li>
<li><b>Newton está mucho más rápido.</b> La página de inicio carga en menos de 1 segundo y las búsquedas con filtros, en unos 2 o 3 segundos.</li>
<li><b>Requisitos migratorios:</b> se sacaron de la ficha de todos los circuitos, en Newton y en las marcas blancas. En su lugar aparece una leyenda fija que le pide a la agencia y al pasajero que consulten los requisitos según su nacionalidad y pasaporte. Gustavo lo validó y está en producción desde el 25/11.</li>
</ul>

<h3 style="margin:18px 0 6px">Lo que se terminó</h3>
<ul>
<li><b>ONVIA:</b> además de estar publicado, Gustavo probó el proceso de reserva y los detalles que encontró se corrigieron en el día. Quedan algunos ajustes menores de presentación que pidió Producto, como el orden de las secciones de la ficha.</li>
<li><b>Velocidad del buscador:</b> se encontraron y corrigieron las causas de la demora, tanto en la página de inicio como en el listado de circuitos y en los filtros.</li>
<li><b>Acceso al Admin:</b> el martes 24/11 hubo un problema que no dejaba ingresar al Admin de Newton. Lo reportó Gustavo y quedó resuelto esa misma tarde.</li>
<li><b>Admin de Newton:</b> ahora se entra a cada circuito con doble click, sin tener que moverse por toda la pantalla. Eso agiliza el trabajo de carga.</li>
<li><b>Sitio de VIETUR:</b> se agregó en el pie de página el acceso al blog.</li>
<li><b>Servidores:</b> se entregó un análisis de recursos y costos para identificar posibles ahorros.</li>
</ul>

<h3 style="margin:18px 0 6px">En qué se está trabajando</h3>
<ul>
<li><b>Búsqueda por ciudades:</b> se va a poder buscar por ciudad de inicio, por ciudad de fin y por las ciudades que recorre el circuito. La versión de prueba ya está lista y Agustín la está revisando antes de publicarla.</li>
<li><b>Surland temporada 2027-2028 en portugués:</b> ya está integrado y los circuitos se cargan el lunes 30/11. TEX confirmó que no lo va a usar, así que no se le habilita y queda definir a qué otros clientes sí.</li>
<li><b>Carga semiautomática de tours:</b> sube los tarifarios de los proveedores y arma los circuitos casi completos, lo que ahorra mucho tiempo de carga manual. Gustavo hizo la primera prueba y dio buenos resultados. Se están definiendo con Producto los criterios comerciales (tarifas y markup) para terminarla.</li>
</ul>

<h3 style="margin:18px 0 6px">Lo que viene</h3>
<ul>
<li>Mejoras en el Admin para trabajar más rápido: que recuerde los filtros al volver de un circuito y filtros por fecha para encontrar circuitos viejos. Además, Gustavo pidió que el listado de proveedores aparezca en orden alfabético.</li>
</ul>

</div>
```

## Diseño mail Agustín

Aprobado por Agustín el 30/11/2026. Es el resumen del 27/11 con el diseño nuevo: copiar estilos y estructura; el contenido, los números de las pastillas y los cuadros se recalculan cada semana.

```html
<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2937;line-height:1.55;max-width:740px;font-size:14px;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden"><div style="background-color:#0f172a;color:#ffffff;padding:18px 22px"><h2 style="margin:0;font-size:19px;color:#ffffff">Newton | Resumen semanal</h2><p style="margin:4px 0 0 0;font-size:12px;color:#cbd5e1">Lunes 23/11 al viernes 27/11/2026 (corte 17:30 hs, Argentina) · Tablero DESARROLLO NEWTON</p></div><div style="padding:18px 22px;background-color:#ffffff"><div style="text-align:center;margin-bottom:14px;padding:4px 0"><span style="display:inline-block;background-color:#dbeafe;border:1px solid #93c5fd;color:#1e40af;padding:5px 11px;border-radius:999px;font-size:12px;margin:3px 4px;white-space:nowrap"><b>SPRINT 1:</b> 0</span><span style="display:inline-block;background-color:#f1f5f9;border:1px solid #cbd5e1;color:#334155;padding:5px 11px;border-radius:999px;font-size:12px;margin:3px 4px;white-space:nowrap"><b>MEJORAS - ROAD MAP:</b> 12</span><span style="display:inline-block;background-color:#fef3c7;border:1px solid #fcd34d;color:#92400e;padding:5px 11px;border-radius:999px;font-size:12px;margin:3px 4px;white-space:nowrap"><b>PRIORIDAD:</b> 0</span><span style="display:inline-block;background-color:#dbeafe;border:1px solid #93c5fd;color:#1e40af;padding:5px 11px;border-radius:999px;font-size:12px;margin:3px 4px;white-space:nowrap"><b>EN PROCESO:</b> 8</span><span style="display:inline-block;background-color:#dcfce7;border:1px solid #86efac;color:#166534;padding:5px 11px;border-radius:999px;font-size:12px;margin:3px 4px;white-space:nowrap"><b>TERMINADOS MES 2:</b> 23</span><span style="display:inline-block;background-color:#dcfce7;border:1px solid #86efac;color:#166534;padding:5px 11px;border-radius:999px;font-size:12px;margin:3px 4px;white-space:nowrap"><b>TERMINADOS MES 1:</b> 25</span><span style="display:inline-block;background-color:#fef3c7;border:1px solid #fcd34d;color:#92400e;padding:5px 11px;border-radius:999px;font-size:12px;margin:3px 4px;white-space:nowrap"><b>PENDIENTE DE RESPUESTA CLIENTE:</b> 1</span></div><table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:14px"><tbody><tr><td style="background:#f0fdf4;border:1px solid #bbf7d0;padding:10px 8px;width:32%;text-align:center;border-radius:6px"><div style="font-size:11px;color:#166534;font-weight:bold">CERRADOS EN LA SEMANA</div><div style="font-size:20px;color:#15803d;font-weight:bold;margin-top:3px">10</div></td><td style="width:2%"></td><td style="background:#eff6ff;border:1px solid #bfdbfe;padding:10px 8px;width:32%;text-align:center;border-radius:6px"><div style="font-size:11px;color:#475569;font-weight:bold">NUEVOS</div><div style="font-size:20px;color:#1e3a8a;font-weight:bold;margin-top:3px">7</div></td><td style="width:2%"></td><td style="background:#fffbeb;border:1px solid #fde68a;padding:10px 8px;width:32%;text-align:center;border-radius:6px"><div style="font-size:11px;color:#92400e;font-weight:bold">TRABADOS O SIN MOVIMIENTO</div><div style="font-size:20px;color:#b45309;font-weight:bold;margin-top:3px">7</div></td></tr></tbody></table><div style="background-color:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:5px;font-size:14px;font-weight:bold;margin-top:22px;margin-bottom:10px">EN 1 MINUTO</div>
<ul>
<li>Semana muy productiva: <b>10 tickets cerrados, 7 nuevos y 2 en curso con avance</b>. El lunes no hubo actividad y el fin de semana tampoco.</li>
<li><b>ONVIA está en producción</b> desde el 25/11 y ya se ve en vietur.com.ar. Además se creó <b>ONVIA PT</b>, solo para TEX, con 71 circuitos.</li>
<li><b>Newton está mucho más rápido.</b> La home bajó de unos 10 a 15 segundos a menos de 1, los filtros de unos 6 segundos a 2,5 o 3, y el listado sin sesión de 15 segundos a 1.</li>
<li><b>Requisitos migratorios:</b> ya no aparecen en Newton ni en el Admin; en su lugar va una leyenda fija. Está en producción desde el 25/11, como se había decidido.</li>
<li>El 24/11 el equipo de VIETUR <b>no podía entrar al Admin en producción</b>. Se resolvió en el día.</li>
<li><b>Ciudades:</b> hay una versión nueva en preprod con tu idea de ocultar los combos de Fin y Recorre. Espera tu OK.</li>
<li><b>Lo trabado sigue igual que la semana pasada:</b> Free Sale, carga semiautomática y TN-242 sin movimiento. Además, 3 mejoras están en "En proceso" sin un solo comentario desde el 17/11.</li>
</ul>

<div style="background-color:#991b1b;color:#ffffff;padding:8px 14px;border-radius:5px;font-size:14px;font-weight:bold;margin-top:22px;margin-bottom:10px">ALERTAS</div>

<p style="margin:8px 0 4px"><b>Pedidos y decisiones que te tocan</b></p>
<ul>
<li><b><a href="https://trello.com/c/CD1EGAOg/56-newton-ciudades">Ciudades</a>:</b> el 26/11 Nico subió a preprod la versión nueva, con el filtro en la home y en la búsqueda, y la idea que le pasaste a Eduardo: los combos de Fin y Recorre se muestran solo si se eligen. Pidió que lo revisen y comenten. Hace falta tu OK para pasarlo a producción.</li>
<li><b><a href="https://trello.com/c/yGcPzXM9/68-surland-temporada-2027-2028-pt">Surland 2027-2028 en portugués</a></b> (prioridad ALTA): ya está en producción y los circuitos se cargan el lunes 30/11 a las 10:20. Gabriela, de TEX, aclaró que TEX no lo va a usar y pidió que no se lo habiliten, y dijo no saber quién lo pidió. Conviene definir quién lo necesita y a qué cliente o marca se le habilita.</li>
<li><b><a href="https://trello.com/c/bjQcH1GP/49-admin-carga-semiautomatica-con-json">Carga semiautomática con JSON</a>:</b> siguen sin respuesta las tres preguntas a Producto (neto o con comisión, markup por defecto, habitaciones), y tampoco llegó el detalle de la prueba de Gustavo. Eduardo quería cerrarlo esta semana y no hubo ningún movimiento.</li>
<li><b><a href="https://trello.com/c/19LAKEIn/55-vpt-101-omitidos">VPT, 101 circuitos omitidos</a>:</b> sigue esperando la respuesta del área de Producto de VIETUR desde el 12/11.</li>
</ul>

<p style="margin:8px 0 4px"><b>Temas que pegan en lo comercial</b></p>
<ul>
<li><b><a href="https://trello.com/c/paOC6lh7/66-admin-newton">Admin de producción inaccesible</a></b> (24/11): el equipo de VIETUR, y también Eduardo, no podían iniciar sesión. Se resolvió en alrededor de una hora y media. En la tarjeta no quedó escrita la causa.
  <br><b>Seguridad:</b> en la descripción de esa misma tarjeta quedó escrita una contraseña de una usuaria del Admin. Conviene borrarla de la tarjeta y cambiar esa contraseña.</li>
<li><b><a href="https://trello.com/c/z8A9ezNQ/67-perfomance">Lentitud de Newton</a>:</b> corregida (ver arriba). Para mejorar los filtros, Nico le subió la memoria a la base de datos. No quedó escrito si eso aumenta el costo de Digital Ocean.</li>
<li><b><a href="https://trello.com/c/8P8jyP8s/62-newton-incorporaci%C3%B3n-de-onvia-como-proveedor-independiente">ONVIA</a>, temas abiertos en una tarjeta ya cerrada:</b> la tarjeta se cerró el 25/11, pero después quedaron dos pedidos sin tarjeta propia:
  <ol>
  <li>Eduardo propuso agregar el aviso "Disponibilidad sujeta a la fecha de salida seleccionada" en los opcionales, porque al reservar se puede elegir uno solo.</li>
  <li>Producto pidió que "Otras actividades" se muestre a continuación de "Hoteles previstos", separado de "Opcionales".</li>
  </ol>
  Corren el riesgo de perderse.</li>
</ul>

<p style="margin:8px 0 4px"><b>Trabados</b></p>
<ul>
<li><b><a href="https://trello.com/c/NMfZipLM/26-tn-242-free-sale">TN-242 Free Sale</a>:</b> sin movimiento desde el 06/11, es decir, 15 días hábiles.</li>
<li><b><a href="https://trello.com/c/GAXE9pre/42-admin-free-sale-filtros">ADMIN - Free Sale: Filtros</a>:</b> la consulta que hizo Eduardo el 20/11 (de dónde sale el dato de la columna y cómo hacer más claro el ordenamiento) sigue sin respuesta.</li>
<li><b>Carga semiautomática con JSON</b> y <b>VPT, 101 omitidos</b>: ver arriba.</li>
<li><b>En proceso sin un solo comentario desde el 17/11</b> (8 días hábiles):
  <ul>
  <li><a href="https://trello.com/c/JlOP4NE1/52-admin-buscador-de-agencias">ADMIN - Buscador de Agencias</a></li>
  <li><a href="https://trello.com/c/ITZP8y6v/48-newton-opciones-laterales">NEWTON - Opciones laterales</a></li>
  <li><a href="https://trello.com/c/AqLKmbM7/33-admin-circuitos-manuales-sub-t%C3%ADtulo">ADMIN - Circuitos Manuales: Sub Título</a></li>
  </ul></li>
</ul>

<div style="background-color:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:5px;font-size:14px;font-weight:bold;margin-top:22px;margin-bottom:10px">DETALLE POR TICKET</div>

<p style="margin:10px 0 4px"><b>TERMINADOS (10)</b></p>
<ul>
<li><b><a href="https://trello.com/c/8P8jyP8s/62-newton-incorporaci%C3%B3n-de-onvia-como-proveedor-independiente">NEWTON - Incorporación de ONVIA como proveedor independiente</a>:</b> el 25/11 se pasó a producción con el OK de Eduardo; Gustavo había pedido el OK a Producto. Ya se ve en vietur.com.ar. La prueba de reserva de Gustavo encontró errores y Nico los corrigió en el día. Lo de los opcionales y "Otras actividades" está en las alertas.</li>
<li><b><a href="https://trello.com/c/BpB6kBOs/73-onvia-en-portugues">ONVIA en portugués</a></b> (URGENTE, solo para TEX): se creó como proveedor propio, "ONVIA PT", con 71 circuitos que antes estaban dentro de Europamundo Portugués. Se mantuvo su configuración: aprobaciones, promociones y recomendados. Gabriela, de TEX, tenía una duda sobre los IDs para cargarlo en el CMS de TEX y la resolvieron por WhatsApp, fuera de Trello.</li>
<li><b><a href="https://trello.com/c/z8A9ezNQ/67-perfomance">PERFOMANCE</a></b> (URGENTE): había tres causas:
  <ul>
  <li>La home con una agencia logueada recorría todo el catálogo en cada visita. Se corrigió.</li>
  <li>Los filtros iban lentos. Se mejoraron subiendo la memoria de la base de datos.</li>
  <li>El listado sin sesión armaba los 7.700 circuitos de una vez. Ahora queda en caché.</li>
  </ul>
  Todo está en producción desde el 25/11 y Eduardo lo validó.</li>
<li><b><a href="https://trello.com/c/Xt5BbTCo/70-newton-admin-requisitos-migratorios">NEWTON - ADMIN: Requisitos Migratorios</a>:</b> se quitó el bloque de la ficha de todos los circuitos, en Newton y en las marcas blancas, y va una leyenda fija; en el Admin ya no se pueden cargar. Gustavo lo validó en preprod y en producción el 25/11.</li>
<li><b><a href="https://trello.com/c/paOC6lh7/66-admin-newton">ADMIN - Newton.</a></b> (URGENTE): ver alertas. Se resolvió el 24/11, en preprod y en producción.</li>
<li><b><a href="https://trello.com/c/Mh7eO1zy/32-admin-circuitos-manuales-ver-o-editar">ADMIN - Circuitos Manuales: Ver o Editar</a>:</b> ahora se entra al circuito con doble click. En producción al principio no andaba y quedó funcionando el 25/11.</li>
<li><b><a href="https://trello.com/c/6tMILWM0/65-cambios-en-vieturcomar">Cambios en Vietur.com.ar</a>:</b> el link a BLOG en el footer está en producción desde el 24/11 y Eduardo lo validó. Él preferiría que abra en una pestaña nueva; lo dejó para más adelante.</li>
<li><b><a href="https://trello.com/c/ZAbE2L8A/64-digital-ocean-an%C3%A1lisis-de-recursos-costos">Digital Ocean: Análisis de recursos y costos</a>:</b> Fran entregó un PDF con el análisis el 24/11 y Eduardo cerró la tarjeta. En los comentarios no quedó escrito cuánto se puede ahorrar ni qué se decidió.</li>
<li><b><a href="https://trello.com/c/LyOapryX/43-newton-edad-del-pasajero-al-reservar">NEWTON - Edad del pasajero al reservar</a></b> y <b><a href="https://trello.com/c/HuWUrdhn/63-newton-cambio-de-logo">NEWTON - Cambio de Logo</a>:</b> Eduardo las movió a Terminados el 24/11.
  <i>Ojo:</i> no hay ningún comentario que confirme que pasaron a producción.</li>
</ul>

<p style="margin:10px 0 4px"><b>EN CURSO, CON AVANCE (2)</b></p>
<ul>
<li><b><a href="https://trello.com/c/CD1EGAOg/56-newton-ciudades">NEWTON - Ciudades</a></b>
  <ul>
  <li><b>Avance:</b> el 24/11 el buscador se adaptó a los filtros de la API, y se pueden combinar. Eduardo lo aprobó en principio. Pediste llevarlo a la home con los combos ocultos si no se eligen. El 26/11 quedó en preprod.</li>
  <li><b>Pendiente:</b> tu revisión y el OK para producción.</li>
  </ul></li>
<li><b><a href="https://trello.com/c/yGcPzXM9/68-surland-temporada-2027-2028-pt">SURLAND - Temporada 2027-2028 PT</a></b> (prioridad ALTA, nueva del 25/11)
  <ul>
  <li><b>Avance:</b> el producto Europa 27/28 en portugués se sumó a la actualización automática de Surland. Va a aparecer en la web, en las marcas blancas y por API.</li>
  <li><b>Pendiente:</b> la carga del lunes 30/11 a las 10:20 y la validación de salidas, precios y habitaciones. Además, la definición de a quién se le habilita (ver alertas).</li>
  </ul></li>
</ul>

<p style="margin:10px 0 4px"><b>NUEVOS DE LA SEMANA (7)</b></p>
<ul>
<li>Cerradas en la misma semana: ADMIN - Newton. (acceso al Admin), PERFOMANCE, Requisitos Migratorios y ONVIA en portugués.</li>
<li>En curso: SURLAND - Temporada 2027-2028 PT.</li>
<li><a href="https://trello.com/c/Qw93Sc0L/71-admin-general">ADMIN General</a> (Road Map, prioridad baja): que el Admin conserve el filtro al volver de un circuito y que el encabezado indique bien la sección en la que se está.</li>
<li><a href="https://trello.com/c/e768D29g/72-admin-filtros-por-fecha-en-circuitos">ADMIN - Filtros por fecha en circuitos</a> (Road Map, prioridad baja): filtrar por fecha desde y hasta para no tener que recorrer páginas de circuitos viejos (2021, 2022) en los circuitos manuales e integrados.</li>
<li>Además, Gustavo pidió en <a href="https://trello.com/c/m4nWssi8/47-newton-proveedores">NEWTON - Proveedores</a> que el desplegable de proveedores esté en orden alfabético, porque "ecoplus MAPA" aparece al final.</li>
</ul>

<p style="margin:18px 0 0;color:#64748b;font-size:12px;border-top:1px solid #e2e8f0;padding-top:10px">Fuente: Trello. Lo que se habló fuera de Trello no aparece acá. Criterio: "Terminado" es lo que se movió a una lista TERMINADOS; no siempre queda escrito si ya está en producción.</p></div></div>
```

## Diseño mail Alberto

Aprobado por Agustín el 30/11/2026. Mismo criterio: copiar estilos y estructura, recalcular contenido y números. Va con includeSignature=true.

```html
<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2937;line-height:1.55;max-width:740px;font-size:14px;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden"><div style="background-color:#0f172a;color:#ffffff;padding:18px 22px"><h2 style="margin:0;font-size:19px;color:#ffffff">Newton | Resumen semanal</h2><p style="margin:4px 0 0 0;font-size:12px;color:#cbd5e1">Lunes 23/11 al viernes 27/11/2026</p></div><div style="padding:18px 22px;background-color:#ffffff"><p style="margin:0 0 12px">Hola</p>
<p style="margin:0 0 16px">Te comparto el resumen de lo que se trabajó en Newton esta semana (lunes 23/11 al viernes 27/11).</p><table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:14px"><tbody><tr><td style="background:#f0fdf4;border:1px solid #bbf7d0;padding:10px 8px;width:32%;text-align:center;border-radius:6px"><div style="font-size:11px;color:#166534;font-weight:bold">TRABAJOS TERMINADOS</div><div style="font-size:20px;color:#15803d;font-weight:bold;margin-top:3px">10</div></td><td style="width:2%"></td><td style="background:#eff6ff;border:1px solid #bfdbfe;padding:10px 8px;width:32%;text-align:center;border-radius:6px"><div style="font-size:11px;color:#475569;font-weight:bold">PEDIDOS NUEVOS</div><div style="font-size:20px;color:#1e3a8a;font-weight:bold;margin-top:3px">7</div></td><td style="width:2%"></td><td style="background:#fffbeb;border:1px solid #fde68a;padding:10px 8px;width:32%;text-align:center;border-radius:6px"><div style="font-size:11px;color:#92400e;font-weight:bold">EN CURSO</div><div style="font-size:20px;color:#b45309;font-weight:bold;margin-top:3px">3</div></td></tr></tbody></table>

<div style="background-color:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:5px;font-size:14px;font-weight:bold;margin-top:22px;margin-bottom:10px">EN POCAS PALABRAS</div>
<ul>
<li>Semana muy productiva: el equipo <b>terminó 10 trabajos</b> y sumó 7 pedidos nuevos.</li>
<li><b>ONVIA ya está en Newton</b> como proveedor propio, separado de Europamundo, y se ve en vietur.com.ar desde el 25/11. Además se creó la versión en portugués para TEX, con 71 circuitos.</li>
<li><b>Newton está mucho más rápido.</b> La página de inicio carga en menos de 1 segundo y las búsquedas con filtros, en unos 2 o 3 segundos.</li>
<li><b>Requisitos migratorios:</b> se sacaron de la ficha de todos los circuitos, en Newton y en las marcas blancas. En su lugar aparece una leyenda fija que le pide a la agencia y al pasajero que consulten los requisitos según su nacionalidad y pasaporte. Gustavo lo validó y está en producción desde el 25/11.</li>
</ul>

<div style="background-color:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:5px;font-size:14px;font-weight:bold;margin-top:22px;margin-bottom:10px">LO QUE SE TERMINÓ</div>
<ul>
<li><b>ONVIA:</b> además de estar publicado, Gustavo probó el proceso de reserva y los detalles que encontró se corrigieron en el día. Quedan algunos ajustes menores de presentación que pidió Producto, como el orden de las secciones de la ficha.</li>
<li><b>Velocidad del buscador:</b> se encontraron y corrigieron las causas de la demora, tanto en la página de inicio como en el listado de circuitos y en los filtros.</li>
<li><b>Acceso al Admin:</b> el martes 24/11 hubo un problema que no dejaba ingresar al Admin de Newton. Lo reportó Gustavo y quedó resuelto esa misma tarde.</li>
<li><b>Admin de Newton:</b> ahora se entra a cada circuito con doble click, sin tener que moverse por toda la pantalla. Eso agiliza el trabajo de carga.</li>
<li><b>Sitio de VIETUR:</b> se agregó en el pie de página el acceso al blog.</li>
<li><b>Servidores:</b> se entregó un análisis de recursos y costos para identificar posibles ahorros.</li>
</ul>

<div style="background-color:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:5px;font-size:14px;font-weight:bold;margin-top:22px;margin-bottom:10px">EN QUÉ SE ESTÁ TRABAJANDO</div>
<ul>
<li><b>Búsqueda por ciudades:</b> se va a poder buscar por ciudad de inicio, por ciudad de fin y por las ciudades que recorre el circuito. La versión de prueba ya está lista y Agustín la está revisando antes de publicarla.</li>
<li><b>Surland temporada 2027-2028 en portugués:</b> ya está integrado y los circuitos se cargan el lunes 30/11. TEX confirmó que no lo va a usar, así que no se le habilita y queda definir a qué otros clientes sí.</li>
<li><b>Carga semiautomática de tours:</b> sube los tarifarios de los proveedores y arma los circuitos casi completos, lo que ahorra mucho tiempo de carga manual. Gustavo hizo la primera prueba y dio buenos resultados. Se están definiendo con Producto los criterios comerciales (tarifas y markup) para terminarla.</li>
</ul>

<div style="background-color:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:5px;font-size:14px;font-weight:bold;margin-top:22px;margin-bottom:10px">LO QUE VIENE</div>
<ul>
<li>Mejoras en el Admin para trabajar más rápido: que recuerde los filtros al volver de un circuito y filtros por fecha para encontrar circuitos viejos. Además, Gustavo pidió que el listado de proveedores aparezca en orden alfabético.</li>
</ul></div></div>
```
