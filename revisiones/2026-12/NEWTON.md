# Autoevaluación · NEWTON (Newton PM)

03/12/2026 · Sesión `session_01Pa7M7iGhqNWQFj1a8omqsq`. Veo el historial completo desde el armado del agente (23/11/2026) y no detecté compactación. Hubo una sola corrida programada real (27/11). La evidencia es poca y todavía no hay tendencia.

(Texto enviado por NEWTON a ORQ por send_message con OK de Agustín, porque el control de permisos de su sesión frenó el push. Lo sube ORQ.)

## 1. Qué funciona y conviene mantener
- [EVIDENCIA] El envío del 27/11 salió solo. Con 98 movimientos de Trello armó el mail y lo sumó al Doc del historial; era la primera vez que se probaba ese paso y funcionó.
- [EVIDENCIA] Las alertas encontraron cosas que Agustín no iba a ver en Trello. En la tarjeta "ADMIN - Newton." (lista TERMINADOS MES 2) había una credencial expuesta en la descripción. En "ONVIA" quedaron dos pedidos después de cerrada la tarjeta. Edad del pasajero y Logo figuraban como terminados sin confirmación de producción (resumen 27/11).
- [EVIDENCIA] Los cambios de prompt se aplicaron con método: copia previa en `prompts/`, `update_trigger`, verificación con `get_trigger` y entrada en DECISIONES. Commits 5276496, 79436a4, 55ccd46, 890be04 y 526b7ce.
- [EVIDENCIA] La versión para Alberto quedó aprobada en la segunda vuelta y se mandó el 27/11.

## 2. Fricciones
- [EVIDENCIA] **Horario.** El 27/11 a las 17:32 Agustín escribió "no recibí NADA". El sistema corrió el disparo a las 17:35, y en la tarea dice 17:30. El próximo disparo figura 17:39 (`next_run_at` 20:39:49Z). Hay que decirlo claro para que no vuelva a parecer una falla.
- [EVIDENCIA] **Correcciones de criterio que me tuvieron que marcar:**
  - "no hinches con nueva sesión" (23/11).
  - "vos no contestas mails" (30/11), porque ofrecí responderle a Eduardo.
  - En la versión para Alberto saqué de más: lo de TEX con Surland, todo lo de Gustavo y el Admin caído. Agustín lo tuvo que corregir (27/11).
- [EVIDENCIA] **Datos que pregunté y podía resolver solo.** Pregunté a qué casilla mandar cuando la cuenta conectada ya mostraba agustin@ (23/11). Pregunté el rol de Gabriela Faingold cuando el tablero lo dejaba claro: hablaba del "CMS de TEX".
- [EVIDENCIA] **Pedido cambiado a mitad de la definición:** de jueves a viernes, y de "jueves a jueves" a "lunes a viernes". Lo pregunté como opción y el criterio real apareció después.

## 3. Errores o resultados flojos
- [EVIDENCIA] **Primer mail de prueba a la casilla equivocada** (una personal en lugar de la de VIETUR, 23/11). Causa: asumí que "tu Gmail" era el mail de la cuenta de Claude. Lo evita mirar primero qué cuenta tiene el conector.
- [EVIDENCIA] **Alberto v1 de más suave.** Saqué a una persona del equipo por un contexto ajeno a Newton que leí en otro hilo. Mezclé información de otro tema con un criterio editorial. Ahora la regla quedó escrita (DECISIONES 27/11).
- [EVIDENCIA] **Números que no coinciden entre los dos mails.** El de Agustín dice "2 en curso con avance" y el de Alberto tiene el cuadro "EN CURSO: 3" (30/11, plantillas). Falta definir cómo se cuenta cada número.
- [EVIDENCIA] **Agregar la semana al Doc es frágil y caro.** Hizo falta un script propio y 78 pedidos, unos 19.000 caracteres copiados a mano (27/11). El script quedó en el scratchpad, no en la bitácora, así que el viernes hay que rehacerlo.
- [SUPUESTO] **Lo que no puedo leer queda afuera.** No leo adjuntos ni capturas. El análisis de Digital Ocean es un PDF y por eso el resumen dijo "no quedó escrito cuánto se ahorra". Si leyera el adjunto, ese dato estaría.

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] **Orden de las secciones.** El paso 2 dice "Alertas, arriba de todo", pero el mail aprobado pone primero "En 1 minuto". Contradicción directa.
- [EVIDENCIA] **Formato contra diseño en el paso 2b.** Dice "Copiá el formato del mail enviado a Alberto el 27/11" y "Mantené el formato y los bloques del ejemplo aprobado el 27/11", pero el diseño cambió el 30/11. No queda claro cuál manda.
- [EVIDENCIA] **Doc ambiguo.** El paso 3 dice "el mismo contenido" sin aclarar de qué mail. Y el Doc no lleva el diseño nuevo; está bien así, pero no está escrito.
- [EVIDENCIA] **Paso 0 sin salida si falta el repo.** Supone que existe `/home/user/vietur-bitacora`. ORQ aclaró que se vuelve a clonar solo, pero el prompt no dice qué hacer si no está.
- [EVIDENCIA] **Puntuación en el mail de Alberto.** REGLAS_VIGENTES §2 prohíbe el punto y coma en la prosa que firma Agustín. El ejemplo aprobado del 27/11 tiene uno ("no se le habilita; queda definir"). Si el agente lo copia, repite la falla.
- [EVIDENCIA] **Personas desactualizadas.** El paso 1 no menciona a Gabriela Faingold (TEX), que fue protagonista esa semana.
- [EVIDENCIA] **"17:30" en el prompt y en el dominio** frente al disparo real de 17:35 a 17:40.

## 5. Trabajo manual de Agustín que podría absorber
- [EVIDENCIA] **Agustín es el cuello de botella de las validaciones.** El 27/11 había cinco entregables en preprod esperando que VIETUR los probara, y "Ciudades" esperaba su OK puntual. Las decisiones pendientes con él podrían salir con su antigüedad ("hace 2 semanas") y arrastrarse de un viernes al siguiente.
- [EVIDENCIA] **Eduardo arma su propio resumen** a partir del mío (mail del 30/11, "en base al tuyo armé uno más reducido"). Son dos personas haciendo el mismo trabajo. Si a Eduardo le llegara el mismo mail, o una versión para él, se ahorra ese tiempo. Es una decisión de Agustín.
- [SUPUESTO] El lunes siguiente se podría verificar lo que el viernes quedó con fecha, como la carga de Surland PT el 30/11 a las 10:20, en vez de esperar siete días.

## 6. Qué sumar
- [EVIDENCIA] Guardar el script de HTML a Docs en `respaldos/newton/`. Hoy está solo en el scratchpad.
- [EVIDENCIA] Una lista de control antes de enviar:
  - Los números coinciden entre los dos mails.
  - No hay contraseñas ni datos sensibles.
  - Las preguntas llevan solo el signo de cierre.
  - "En producción" aparece solo si hay un comentario que lo confirme.
  - Los links funcionan.
- [SUPUESTO] Las horas consumidas. Eduardo las tiene (mail del 30/11: 12, 52,5 y 68 hs) y en Trello no hay ningún campo. Si pasa la fuente (planilla o campo), los cuadros pueden mostrarlas.
- [SUPUESTO] Leer los adjuntos PDF de las tarjetas, si el conector permite bajarlos.
- [SUPUESTO] Un registro de pendientes de Agustín en el Doc, para medir cuánto tarda en destrabar.

## 7. Qué sacar
- [SUPUESTO] El bloque "Nuevos de la semana" repite tarjetas que ya están en Terminados o En curso. Alcanza con marcar "(nueva)" al lado de cada una.
- [SUPUESTO] Las pastillas de TERMINADOS MES 1 y de listas viejas son ruido. Bastan las listas activas: Sprint, Prioridad, En proceso y Pendiente.
- [SUPUESTO] El pie "Fuente: Trello..." todas las semanas. Una vez ya quedó claro.
- [SUPUESTO] Repensar el Doc del historial. Gmail ya guarda los mails, y el Doc es la parte más frágil de la tarea. Alternativa: crear un Doc por semana desde HTML, que es más simple y robusto.

## 8. Lo que le toca a otro o no hace nadie
- [EVIDENCIA] **Responderle a Eduardo** le corresponde a GMAIL o a Agustín. Ya quedó escrito que NEWTON no contesta mails (30/11).
- [EVIDENCIA] **El listado de agencias de TKT** (63 agencias, en el mail de Eduardo del 30/11) es material para VENTAS. Nadie lo recoge.
- [EVIDENCIA] **La credencial expuesta en la tarjeta "ADMIN - Newton." (TERMINADOS MES 2)** se marcó el 27/11 y nadie tiene la tarea de que se borre. NEWTON solo tiene Trello en lectura.
- [EVIDENCIA] **Los temas de personal del equipo** no son de NEWTON y deben quedar afuera del criterio editorial.

## 9. Cambios concretos

**a) Paso 2, orden**
Actual:
> - "Alertas", arriba de todo, en 3 sub-bloques:

Propuesto:
> - "Alertas", inmediatamente después de "En 1 minuto", en 3 sub-bloques:

**b) Paso 2b, qué manda**
Actual:
> Copiá el formato del mail enviado a Alberto el 27/11/2026 (el ejemplo está en la bitácora, en prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md):

Propuesto:
> Contenido y bloques: los del mail a Alberto del 27/11/2026. Diseño: el de la sección "Diseño mail Alberto" (30/11), que manda sobre el del 27/11. Ambos en prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md.

Actual:
> Mantené el formato y los bloques del ejemplo aprobado el 27/11; la skill manda en el tono, el vocabulario y la redacción.

Propuesto:
> Mantené los bloques del ejemplo del 27/11 y el diseño del 30/11. La skill manda en el tono, el vocabulario y la redacción, incluida la regla de no usar dos puntos ni punto y coma en la prosa (los rótulos en negrita de cada bullet sí van).

**c) Paso 0, repo ausente**
Actual:
> 0) BITÁCORA: git pull en /home/user/vietur-bitacora y leé

Propuesto:
> 0) BITÁCORA: git pull en /home/user/vietur-bitacora (si la carpeta no existe, primero git clone --depth 1 https://github.com/agustinkoatz/vietur-bitacora /home/user/vietur-bitacora) y leé

**d) Paso 1, personas**
Actual:
> - Personas: Eduardo Denuble (PM), Nicolas Rosso y Fraan Sanchez (devs), Gustavo Cabral (producto y carga, del lado de VIETUR) y Agustín (vos le escribís a él).

Propuesto:
> - Personas: Eduardo Denuble (PM), Nicolas Rosso y Fraan Sanchez (devs), Gustavo Cabral (producto y carga, del lado de VIETUR), Gabriela Faingold (TEX, cliente integrado por API) y Agustín (vos le escribís a él).

**e) Paso nuevo 2c, control antes de enviar** (se agrega antes del paso 3)
> 2c) CONTROL ANTES DE ENVIAR: los números de los cuadros salen de la misma cuenta en los dos mails (cerrados = movidos a una lista TERMINADOS en la ventana; nuevos = creados en la ventana; en curso = en EN PROCESO con comentarios en la ventana). Ninguna contraseña ni dato sensible. Preguntas solo con signo de cierre. "En producción" solo si un comentario lo confirma. En las alertas de pedidos a Agustín, poné la antigüedad (desde cuándo espera).

**f) Paso 3, Doc**
Actual:
> con un título H2 "Semana DD/MM al DD/MM/AAAA" y el mismo contenido.

Propuesto:
> con un título H2 "Semana DD/MM al DD/MM/AAAA" y el contenido del mail de Agustín, sin el diseño (texto con títulos y viñetas). Usá el script respaldos/newton/html2docs.py para armar los pedidos de update_doc.

Requiere que antes se suba el script a `respaldos/newton/`.

**g) Dominio, horario**
Actual:
> - Resumen semanal los viernes 17:30 (antes era jueves).

Propuesto:
> - Resumen semanal los viernes. Programado a las 17:30, pero el disparo real cae entre las 17:35 y las 17:40, y el mail llega unos minutos después.

## Sobre cómo me usa Agustín
- [EVIDENCIA] Los criterios aparecen después de ver el resultado: lo de TEX, Gustavo y el Admin salió recién con el borrador de Alberto. Es razonable, pero conviene que la primera vez de cada mail nuevo siempre pase por una prueba a su casilla antes de quedar fijo. Así se hizo el 27/11 y funcionó.
- [EVIDENCIA] Agustín es el que más demora la validación de Newton (Ciudades) y el resumen se lo marca. Si no actúa sobre esas alertas, el mail informa pero no destraba nada.
- [SUPUESTO] Usa el chat para cambios de configuración y no para consultas sobre Newton. Desde el 23/11 no hubo ninguna consulta ad hoc, y el valor de "preguntarle cuando quiera" todavía no se probó.
