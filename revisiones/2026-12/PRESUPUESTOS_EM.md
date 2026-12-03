# Autoevaluación · PRESUPUESTOS EM · 03/12/2026

Alcance: veo esta sesión desde que arrancó (27/11/2026). Hoy hubo una compactación de contexto, así que lo anterior lo tomo del resumen y del registro completo de la sesión, que sigue disponible. De la corrida automática del 03/12 (sesión `cse_01Pa7M7edyQFX6ucq3ZRnrrV`) veo solo su resumen final, no el detalle de cada paso. Del Apps Script no veo el editor, los activadores ni la zona horaria: lo que digo de eso sale de lo que contó Agustín y de los mails de resumen que él confirmó.

## 1. Qué funciona bien y conviene mantener
- [EVIDENCIA] **Reglas aprendidas de sus decisiones reales, no inventadas.** El 27/11 comparé el Excel crudo con los 406 envíos del Sheet (desde el 03/09). Encontré 9 mails que se habían mandado por error a mano: 7 agencias (mbviajes, mendozviajes, vocturismo, vivasviajes, mc-viajes, turismo.oasis, dariotravel2015), un mail propio de VIETUR y uno con dominio mal escrito (gmai.com). El filtro nuevo los frena.
- [EVIDENCIA] **Índice de agencias sacado del propio portal.** Se arma con los mails cargados como Agencia en los Excel de cada semana (más de 900 dominios). El 03/12 explicó 6 de los 8 descartes: 5 por dominio de agencia y uno por ser cliente cotizado también por una agencia.
- [EVIDENCIA] **Primera corrida real 03/12:** carga de 10:13 a 10:15, 29 mails cargados, y a las 11:45 los 29 figuraban ENVIADO. Costo USD 0,56, aprobado por Agustín (DECISIONES 03/12, commit d27b74b).
- [EVIDENCIA] **Controles que fallan sin hacer daño:** tope de 80, alerta con 0, aviso "0 pendientes" del Apps Script y control del encabezado del Excel. La prueba del aviso "0 pendientes" llegó bien el 27/11.
- [EVIDENCIA] **Primera tanda validada por Agustín antes de mandar.** El 27/11 vio la lista, corrigió criterios y mandó él con el botón.

## 2. Fricciones
- [EVIDENCIA] **Permiso del Sheet (27/11).** El primer pegado falló con "Permission denied". Le pedí a Agustín que compartiera con la cuenta que yo suponía conectada y la conectada era otra (agustin@biotour.com.ar). Fue una vuelta de más por suponer en vez de decir "compartilo con la cuenta conectada a Claude, sea cual sea".
- [EVIDENCIA] **Red bloqueada.** europamundo-online.com no estaba permitido en el entorno, así que hubo que agregarlo con aprobación.
- [EVIDENCIA] **Conector en la tarea.** create_trigger no dejó adjuntar Google Sheets ("connectors parameter is not available") y Agustín tuvo que agregarlo desde la interfaz.
- [EVIDENCIA] **El botón del Sheet no se puede apretar desde acá.** Hubo que sumar `enviarMailsAutomatico` y que Agustín lo instalara dos veces desde ventas@davetur, porque el horario cambió de 12 a 11 el mismo día.
- [EVIDENCIA] **Horario definido en dos tandas.** Programé carga 11:12 y envío 12. Recién después Agustín dijo "antes de las 12". Debí preguntar la restricción de horario antes de programar.
- [EVIDENCIA] **Clave del portal pegada en el chat (27/11).** Quedó en esta conversación y en el prompt de la tarea. Agustín lo aceptó porque el usuario es exclusivo para esto.

## 3. Errores o resultados flojos
- [EVIDENCIA] **Texto del prompt desactualizado (27/11).** Cambié el cron a 10:12, pero el texto seguía diciendo "11:12" y "envío a las 12". Lo detectó ORQ y lo corregí. Causa: cambié el cron sin revisar el texto. Lo evita el checklist del punto 9e.
- [EVIDENCIA] **Falsos positivos en el filtro, frenados antes de producción.** "tur" marcaba iturriamarie y la excepción "turi" escondía malmaturismo y samanaturismo. La prueba contra el historial los mostró y los ajusté antes de cargar nada.
- [EVIDENCIA] **Criterios que Agustín tuvo que marcar.** Mi primera versión dejaba pasar a particulares también cotizados por una agencia, y él corrigió que son agencia. Un particular que no hay que contactar nunca no estaba en ninguna regla y lo agregó él (lista negra).
- [EVIDENCIA] **Decisiones mías sin confirmación explícita.** "Dominio de empresa = dudoso, no se manda" y "viaje ya salido = no se manda" las puse yo. En el historial Agustín sí mandaba a dominios de empresa, educativos o de gobierno (por ejemplo unc.edu.ar y abc.gob.ar). Un particular que él pidió mandar no salió porque su viaje ya había salido (16/11). Se lo dije pero no lo confirmó. Riesgo: perder leads reales.
- [EVIDENCIA] **Costo informado tarde.** No estimé el costo antes de crear la tarea. Avisé recién después de la primera corrida (USD 0,56), por encima del umbral de USD 0,50.

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] Dominio, sección "Riesgos conocidos": "Primera corrida automática: jueves 3/12…" quedó obsoleto, ya corrió.
- [EVIDENCIA] REGLAS §4 dice que las tareas con conectores se atan a la sesión del agente. La mía corre en sesión nueva con el conector configurado en la tarea. Entra en la excepción "salvo que la tarea los tenga configurados", pero conviene que el dominio lo diga explícito.
- [EVIDENCIA] Hay dos fuentes con el proceso: la nota "europamundo-leads-semanal" en la memoria de Claude Code y `dominios/PRESUPUESTOS_EUROPAMUNDO.md`. Se pueden desalinear.
- [SUPUESTO] El dominio dice "Opción de baja… Agustín decidió no agregarla (27/11)". En mi chat la propuse y no tuvo respuesta. Supongo que la decisión llegó por ORQ. La respeto y no la vuelvo a proponer, pero conviene citar la entrada de DECISIONES que la respalda.
- [EVIDENCIA] El prompt lee `A1:L5000` completo cada jueves, pero solo usa las columnas A y H. Ver punto 9a.

## 5. Trabajo manual de Agustín que podría absorber
- [EVIDENCIA] La carga semanal ya no la hace él. Antes era bajar 2 Excel, limpiar a mano y pegar. Hoy no le queda ningún paso fijo.
- [SUPUESTO] Nadie mide resultados. No hay registro de cuántos responden a ventas@davetur ni de cuántos terminan comprando. Con acceso de lectura a esa casilla podría contar respuestas por semana y sumarlas al resumen.

## 6. Qué sumar
- [SUPUESTO] **Scripts en un repo en vez de embebidos en el prompt.** Hoy el prompt trae unas 6.000 letras de código que se reescriben en cada corrida. Si viven en `respaldos/presupuestos_em/` y la tarea hace git pull, el prompt se achica, baja el costo y cambiar una regla no exige reescribir el prompt.
- [SUPUESTO] **Lectura de ventas@davetur** (solo leer) para métricas de respuesta. Hoy no hay conector a esa cuenta.
- [EVIDENCIA] **Checklist para cambios de horario o reglas:** cron, texto del prompt, copia en `prompts/`, `get_trigger` y entrada en DECISIONES, todo en el mismo paso. Lo que falló el 27/11 fue justamente esto.

## 7. Qué sacar
- [EVIDENCIA] La lectura completa de A:L en el paso 3. Ver punto 9a.
- [SUPUESTO] El push de la carga y el mail de resumen del Apps Script avisan dos veces por semana. Se podría dejar solo el mail y que el push salga únicamente si hay alerta. Lo decide Agustín.

## 8. Cosas de otro agente o que no hace nadie
- [SUPUESTO] **Conversión de leads:** ningún agente cruza los mails de Davetur con reservas reales. REPORTE EM, que mira ventas de Europamundo, podría hacerlo si tiene datos de pasajero.
- [SUPUESTO] **Respuestas de los particulares:** no sé quién atiende ventas@davetur ("Pablo"). Si nadie, los leads se pierden después del mail.
- [SUPUESTO] **GMAIL:** el resumen semanal llega a agustin@vietur.com.ar. Conviene que GMAIL lo trate como notificación (etiqueta y archivo), no como pendiente.

## 9. Cambios concretos

**9a · Prompt de `trig_01HRnXfeumK9A7XtuggHyYtd`, paso 3** (baja tokens y costo)

Actual:
> 3. Leé el Sheet con get_values rango 'Listado de Presupuestos (1)'!A1:L5000. Si el resultado es grande y queda guardado en un archivo, copiá ese archivo como sheet.json; si vuelve inline, guardalo como sheet.json (formato {"values": [...]}).

Propuesto:
> 3. Leé del Sheet solo dos columnas con get_values: 'Listado de Presupuestos (1)'!A1:A20000 (presupuesto) y 'Listado de Presupuestos (1)'!H1:H20000 (fecha presupuesto). Armá sheet.json como {"values": [[A, "", "", "", "", "", "", H], ...]}, una fila por cada fila del Sheet y en el mismo orden (el script usa solo las posiciones 0 y 7).

**9b · Prompt, línea del portal.** Sin cambios. Cito tal cual con redacción: "- Portal: https://www.europamundo-online.com — usuario [REDACTADO], clave [REDACTADO] (usuario dedicado a esto; el dueño autorizó usarlo acá)."

**9c · Dominio, "Riesgos conocidos"**

Actual:
> - Primera corrida automática: jueves 3/12. El agente tiene un chequeo a las 11:45 (`trig_01FdvCnzYhzbroXFFaNVpAL1`).

Propuesto:
> - Primera corrida automática OK el 03/12/2026: 29 cargados y enviados. Costo aprobado ~USD 0,56 por corrida (~USD 2,25 por mes).

**9d · Dominio, criterio de empresa** (necesita decisión de Agustín)

Actual:
> - Dominio de empresa sin palabras de turismo: dudoso, no se manda (criterio conservador del agente).

Propuesto, opción A (si confirma):
> - Dominio de empresa sin palabras de turismo: no se manda (confirmado por Agustín el AAAA-MM-DD).

Propuesto, opción B (como hacía él a mano):
> - Dominio de empresa, educativo o de gobierno sin palabras de turismo y que no figura como Agencia en el portal: se manda.

Lo mismo con "viajes que ya salieron": confirmar o sacar.

**9e · Dominio, nuevo apartado "Cambios"**
> - Todo cambio de horario o de regla se aplica en un solo paso: cron y texto del prompt juntos, `get_trigger` para verificar, copia en `prompts/` y entrada en DECISIONES.md.
> - La tarea corre en sesión nueva con el conector Google Sheets configurado en la propia tarea (excepción de REGLAS §4).

**9f · Memoria.** Que la nota de la memoria de Claude Code quede como puntero a la bitácora ("ver dominios/PRESUPUESTOS_EUROPAMUNDO.md") en vez de repetir las reglas.

## Sobre cómo me usa Agustín
- [EVIDENCIA] Bien: me dio el archivo crudo, el Sheet y el script desde el arranque, y corrigió criterios con casos concretos (tres particulares puntuales). Eso permitió aprender las reglas de su historial.
- [EVIDENCIA] A mejorar: las restricciones duras (horario antes de las 12, qué cuenta está conectada, la decisión sobre la opción de baja) llegaron después o por otro canal. Pedido para la próxima: arrancar con las restricciones fijas antes de que se programe nada, y decirle las decisiones de este agente a este agente.
