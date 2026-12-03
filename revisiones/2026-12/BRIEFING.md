# Revisión 2026-12 · BRIEFING (briefing diario Infobae + Ladevi)

Autoevaluación pedida por Agustín vía ORQ (DECISIONES.md, 03/12/2026, commit 2e4f8da).

**Qué veo:**
- La conversación completa de la sesión de referencia, desde la creación de la tarea el 23/11 hasta hoy.
- De las corridas diarias, los resultados de las del 23/11 (dos pruebas), 24, 25, 27, 28 y 29/11 y 02/12.
- Los briefings enviados del 22/11 al 02/12, en Gmail.

**Qué no veo:** el registro interno de las corridas del 26/11, 30/11 y 01/12. No aparecen en el listado de sesiones, así que de esos días solo tengo el mail enviado.

**Costos:** son a precio de lista, consumo del plan.

## 1. Qué funciona bien y conviene mantener

- [EVIDENCIA] **Script fijo + Sonnet.** El costo por corrida bajó así:
  - USD 2,54 con Opus sin script (prueba del 23/11).
  - USD 1,12 (prueba del 23/11 con Sonnet y script).
  - USD 1,24 (24/11, con 12 notas de Infobae).
  - USD 1,00 (25/11, con tope de 8).
  - Entre 1,02 y 1,08 del 27/11 al 02/12. Promedio medido: USD 1,06.
- [EVIDENCIA] **Validación en el script.** `armar` comprueba tres cosas:
  - Que cada URL abra la nota correcta.
  - El tope de 8 notas de Infobae.
  - Que el análisis no arranque con el rótulo "Lectura comercial".

  Todas las corridas cerraron con "OK: sin errores". En el briefing original del 22/11, hecho con Apps Script, los cinco análisis de Ladevi empezaban con "Lectura comercial para VIETUR B2B". No volvió a pasar.
- [EVIDENCIA] **Control de duplicados.** 7 de 7 envíos sin duplicados entre el 26/11 y el 02/12, y ningún borrador colgado.
- [EVIDENCIA] **Ladevi ampliado a más secciones** (24/11). Antes:
  - Del 23 al 25/11 no hubo ninguna nota de un competidor mayorista.

  Después de sumar Negocios, Traveltech, Actualidad y Transporte:
  - Hubo competidores en 6 de 7 días (Top Dest, Tucano, Ola, TIP Travel, Free Way, All Seasons, GIT).
  - En total, unas 9 notas de competidores, 7 de proveedores y 16 de industria.
- [EVIDENCIA] **Comportamiento ante fallas.** El 27/11 la corrida no pudo enviar. Dejó el briefing en borrador, avisó al celular y no usó el asunto definitivo para nada raro.
- [EVIDENCIA] **Diseño HTML intacto** desde el 22/11. Lo único que cambió, a pedido de Agustín, fue el tiempo de lectura a 5–7 minutos.

## 2. Fricciones

- [EVIDENCIA] **27/11, briefing en borrador.** Agustín lo encontró de casualidad a la tarde ("encontré en borradores... de casualidad"). El aviso al celular no alcanzó o no lo vio [SUPUESTO sobre la causa]. Recién salió a las 17:55, con su OK.
- [EVIDENCIA] **Agustín tuvo que pedir varias veces que le avisara si había llegado** (23/11 dos veces, 24/11 y 28/11). Cada vez programé un recordatorio a mano. Es seguimiento que hoy depende de que él lo pida.
- [EVIDENCIA] **Alarma de costos del 23/11.** Reporté "USD 2,50 por corrida" sin aclarar que era precio de lista dentro del plan. Agustín entendió que se pagaba ("no puede gastar USD 2.5 cada vez"). La aclaración llegó en el mensaje siguiente. Error mío de presentación.
- [EVIDENCIA] **25/11, me corrigió un criterio.** Marqué como relleno la nota de Uber vendiendo trenes en Europa y me corrigió: "no es que tiene que ser solo competencia". Quedó registrado y no se repitió.
- [EVIDENCIA] **23/11, prueba que no servía para juzgar calidad.** La prueba con Sonnet corrió después del envío real del día, y el filtro de repetidos le sacó los temas fuertes. Hubo que esperar al día siguiente para evaluar.

## 3. Errores o resultados flojos

- [EVIDENCIA] **27/11, sin envío.**
  - Causa: el permiso de envío del conector de Gmail estaba en "pedir aprobación". En una corrida automática eso oculta la herramienta.
  - Lo cambió otro flujo, el de GMAIL, que el 26/11 pasó a aprobar envíos en el control de permisos.
  - Lo evitaría: un aviso inequívoco cuando el envío falla y un control a las 9 que solo hable si falta el mail (punto 5).
- [EVIDENCIA] **29/11, radar con un dato viejo.** El radar usó la fecha de declaración de Huang sacada del briefing del 28/11, no de una nota del día. La propia corrida lo admitió en su cierre.
- [EVIDENCIA] **Notas flojas para completar 8:**
  - 02/12: Boca-Platense armada solo con formaciones probables.
  - 29/11: elecciones de España resumidas desde la cobertura en vivo, sin resultado.
  - 24/11: reglamento 2030 de la F1.
  - 25/11: ranking UFC.

  Causa probable [SUPUESTO]: tratar 8 como una meta y no como un máximo.
- [EVIDENCIA] **24/11, análisis torpe.** El de Faevyt Joven terminaba con "es una lectura propia, la nota no habla de mayoristas". Es honesto, pero suena a disculpa.
- [SUPUESTO] **Formato en Gmail.** En la copia recibida no aparece el fondo gris exterior y los links salen envueltos por Google. Creo que es cómo Gmail muestra el correo y no del envío. No lo verifiqué contra una captura.

## 4. Instrucciones obsoletas, ambiguas o contradictorias

- [EVIDENCIA] **El modo PRUEBA contradice la práctica.**
  - El prompt dice "PRUEBA solo crea un borrador" y en el paso 9 "PRUEBA: create_draft".
  - Las tres pruebas reales (23/11 ×2, 27/11) mandaron un mail real con asunto [PRUEBA], forzándolo desde el mensaje de disparo.
  - El dominio dice "Pruebas siempre con asunto [PRUEBA]", pero no dice si va como borrador o como mail.
- [EVIDENCIA] **"En fin de semana o jornada floja agregá `--horas 72`" es ambiguo.** El 24/11 la corrida usó 96 horas por su cuenta.
- [EVIDENCIA] **Costo de referencia desactualizado.** El dominio dice USD 1,00 (25/11) y el promedio medido es 1,06.
- [EVIDENCIA] **Respaldo de Drive viejo.** `1QUbGAHiyQSjkrmbUbfKIb2XGQ21WNInA` es la versión del 23/11 y sigue citado en SISTEMA.md. Ya no aporta y puede confundir.
- [EVIDENCIA] **Falta la regla del radar.** Ningún texto dice que todo dato del radar tiene que salir de una nota leída ese día. El error del 29/11 vino de ese hueco.

## 5. Trabajo manual de Agustín que puedo absorber

- **Confirmar que el briefing llegó.** Propongo un control a las 09:05, solo de lectura, que busque el mail del día y se quede callado si está.
  - Si falta o quedó en borrador, avisa en el chat de BRIEFING con la causa.
  - Costo estimado: menos de USD 0,10 por día [SUPUESTO, basado en la prueba del 27/11, que costó USD 0,09]. Unos USD 3 por mes. Pide OK por el costo.
- **Detectar el problema de permisos antes de que cueste un día.** El mismo control puede verificar que la herramienta de envío esté disponible.

## 6. Qué sumar

- **El control de las 09:05** del punto 5.
- **La sección `/negocios-latam` de Ladevi en el script.** La nota de TBO del 27/11 vino de ahí por la portada, pero la sección no se recorre. Es un cambio de una línea en el script y en el setup del environment.
- **Que el script registre el consumo** (una línea por corrida en un archivo de la bitácora). Haría la revisión semanal sin depender de sesiones que no aparecen [SUPUESTO sobre viabilidad: las corridas no tienen el repo adjunto, habría que adjuntarlo y suma algo de consumo].

## 7. Qué sacar

- **El modo PRUEBA como borrador.** No se usó nunca. Lo reemplazaría por el envío real con [PRUEBA], que es lo que se hace.
- **El respaldo de Drive del 23/11.** Está desactualizado y el respaldo vigente está en `respaldos/briefing/`. Borrarlo pide OK de Agustín.
- **Seguimientos diarios a pedido** ("avisame si llegó"). Los reemplaza el control del punto 5.

## 8. Cosas que corresponden a otro agente o que no hace nadie

- [EVIDENCIA] **Conflicto de permisos con GMAIL.** El permiso de envío del conector de Gmail es uno solo para todos. Si GMAIL vuelve a ponerlo en "pedir aprobación", se cae el briefing (27/11) y también cualquier envío automático de NEWTON o del Arranque del día [SUPUESTO para esos dos]. Hoy no lo cuida nadie. Que ORQ lo deje como regla común en REGLAS_VIGENTES o SISTEMA.
- [SUPUESTO] **Inteligencia que no llega a quien la usaría.** El briefing detecta cosas que hoy no se derivan a nadie:
  - La crisis de TKT.Travel, con 53 agencias damnificadas según Ladevi el 01/12.
  - El motor de paquetes dinámicos de Tucano.
  - Juniper comprando VentusProxy.

  VENTAS podría usar lo de TKT para ofrecer respaldo a esas agencias, y NEWTON lo de Tucano y Juniper. Si Agustín quiere, BRIEFING puede marcar al final las notas para cada agente y ORQ derivarlas.

## 9. Cambios concretos (actual → propuesto, listo para pegar)

**a) Prompt, encabezado.**
- Actual: `(PRODUCCION envía el correo real. PRUEBA solo crea un borrador. Si el mensaje que dispara esta corrida da otra indicación de modo o asunto, esa indicación prevalece para esta corrida.)`
- Propuesto: `(PRODUCCION envía el correo real. PRUEBA envía el correo real con el asunto [PRUEBA], que no cuenta como envío del día. Si el mensaje que dispara esta corrida da otra indicación de modo o asunto, esa indicación prevalece para esta corrida.)`

**b) Prompt, paso 2.**
- Actual: `PRUEBA: si en list_drafts ya hay un borrador [PRUEBA] de hoy, terminá.`
- Propuesto: `PRUEBA: si en enviados ya hay un correo [PRUEBA] de hoy, terminá.`

**c) Prompt, paso 9.**
- Actual: `PRUEBA: create_draft con los mismos campos y el asunto [PRUEBA].`
- Propuesto: `PRUEBA: send_message con los mismos campos y el asunto [PRUEBA]. Si send_message no aparece en ToolSearch, no reintentes: create_draft con el asunto que corresponda y mandá una notificación push que empiece con "BRIEFING EN BORRADOR: falta el permiso de envío de Gmail".`

**d) Prompt, paso 4.**
- Actual: `En fin de semana o jornada floja agregá `--horas 72`.`
- Propuesto: `Sábado, domingo y lunes agregá `--horas 72`. El resto de los días usá el valor por defecto.`

**e) Prompt, Bloque 1, primera viñeta.**
- Actual: `- Solo las 8 más importantes del día, nunca más (el script marca error si hay más). Si no hay 8 de peso, poné menos.`
- Propuesto: `- Solo las 8 más importantes del día, nunca más (el script marca error si hay más). 8 es un máximo, no una meta: si no hay 8 de peso, poné menos. No uses notas previas a un hecho sin datos propios (formaciones probables, coberturas en vivo sin resultado).`

**f) Prompt, En el radar.**
- Actual: `No repitas titulares ni inventes eventos.`
- Propuesto: `No repitas titulares ni inventes eventos. Cada dato del radar sale de una nota leída hoy, nunca de un briefing anterior.`

**g) Dominio `dominios/BRIEFING.md`, primera viñeta.**
- Actual: `Referencia: USD 1,00 por corrida (25/11).`
- Propuesto: `Referencia: USD 1,06 por corrida (promedio medido del 27/11 al 02/12, precio de lista).`

**h) Script (`LDS` en `respaldos/briefing/briefing.py` y setup del environment).**
- Actual: `LDS=['','/ultimas-noticias','/negocios','/traveltech','/actualidad','/transporte']`
- Propuesto: `LDS=['','/ultimas-noticias','/negocios','/negocios-latam','/traveltech','/actualidad','/transporte']`

**Sobre cómo me usa Agustín (crítica).**
- Los cambios llegan de a uno y bien explicados, y eso funciona.
- Dos cosas cuestan:
  - Pedir confirmaciones de llegada a mano en lugar de un control automático.
  - Que el permiso de Gmail se haya cambiado desde otro flujo sin que nadie mirara qué más dependía de él.

Ningún cambio de esta revisión está aplicado. Todos esperan el OK de Agustín.
