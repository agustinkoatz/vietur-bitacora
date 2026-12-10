# Mail "EXPLICACION GMAIL + CASILLA" (lo manda ORQ el 11/12/2026, después del paso 9 del split)

Pedido de Agustín (10/12/2026, chat de ORQ): "Mañana cuando hayas hecho todo, dejame un mail en mi casilla agustin@vietur.com.ar que sea EXPLICACION GMAIL + CASILLA y explicame todo sobre como funcionan esos 2 y los diferentes usos que debo darle a cada uno. Bien explicado eh."

Cómo mandarlo:
- De agustin@vietur.com.ar a agustin@vietur.com.ar, con el conector de Gmail de ORQ. Asunto exacto: `EXPLICACION GMAIL + CASILLA`. Sin firma de agente.
- Antes de mandarlo, ajustar el texto a cómo quedó todo de verdad: si algo del split no salió como estaba planeado (un horario, una tarea, quién recibe qué), se corrige en el mail. No mandar nada que no sea cierto ese día. Completar los dos links de sesión.
- Es un mail de ORQ a Agustín (no lo firma él), así que no va con la skill de voz. Igual: sin signos de apertura de pregunta y sin emojis.
- Si el split falló y quedó la GMAIL vieja, NO se manda este mail: se le avisa a Agustín por ADA qué pasó y el mail sale cuando el split esté hecho.
- Después de enviarlo, borrar este archivo (regla de no dejar nada en desuso) en el mismo commit del split.

---

Agustín,

Desde hoy tu agente de mails son dos chats. Te explico todo para que hoy saques el día como aquellos viernes que laburabas bárbaro con GMAIL.

EN UNA LÍNEA
GMAIL es tu mesa de trabajo, con quien hablás. CASILLA es el que ordena la casilla por detrás, sin hablarte. GMAIL ya no se interrumpe con cada mail que entra, así que su chat queda limpio y rápido para vos.

POR QUÉ LO PARTIMOS
Antes un solo chat hacía todo. El vigía lo despertaba con cada mail, las pasadas le escribían, el Arranque también, y vos entrabas a trabajar y encontrabas el chat lleno de cosas que no habías pedido. Además el chat se hacía enorme y cada paso salía más caro y más lento. Ahora el ruido queda en CASILLA y GMAIL solo te atiende a vos.

------------------------------------------------------------
1) GMAIL · TU MESA DE TRABAJO
Link: <link de la sesión GMAIL nueva>

Qué es
- El chat donde trabajás tus mails con él. No tiene tareas programadas y nadie lo despierta. Solo se mueve cuando le escribís vos (en el chat o por ADA).
- Usa las mismas reglas de siempre (tono, FUP, Tablero, borradores con firma, nunca archivar mails del equipo).

Cómo se usa (lo más importante)
a) "bandeja"
   Le escribís "bandeja" y te devuelve una lista numerada en cuatro grupos
   - Urgente
   - Para responder
   - Para decidir (FUP y BACKLOG)
   - Para que sepas
   Una línea por tema: quién, qué, y qué necesita de vos. Las recurrentes del día van primero.
   Para armarla mira en vivo tus Recibidos (solapa Principal), lo que CASILLA le dejó anotado, las preguntas abiertas de otros agentes ("Te esperan") y los FUP de hoy o vencidos del Tablero.

b) Contestás todo en una sola línea numerada
   Ejemplo: "1 decile que sí, que lo vemos el martes · 2 archivá · 3 FUP jueves · 4 decile que lo hable con Lula · 5 next"
   GMAIL hace en el momento lo interno (archivar, FUP, BACKLOG) y redacta TODAS las respuestas juntas, con tu voz, numeradas.

c) Aprobás de una
   "ok todos" o "ok 1 y 3, cambiá 2 por ..."
   Nada sale sin tu ok. Si le dictás el texto literal y le decís "mandalo así", sale tal cual. Si al redactar cambió algo de lo que dictaste, te lo muestra antes aunque hayas dicho "mandale".
   Después de enviar, actualiza el Tablero y archiva lo cerrado.

   Con esto volvés a tu ritmo de 4 mails en 30 segundos: leés la lista, contestás una línea, aprobás.

d) "pingpongeame"
   Para cuando querés ir de a un tema por vez, mechando mails, FUP, BACKLOG y ROADMAP. Lo prioritario y rápido primero, todo lo de hoy y mañana antes que lo demás. "next" pasa al siguiente sin repreguntar.

e) Pedidos sueltos
   - "mandale un mail a X diciendo ..." → arma el borrador, te lo muestra y pregunta. Sale solo con tu sí.
   - "programalo para las 15" → sale a esa hora solo (a las 15:07, nunca en hora redonda).
   - "anotá ..." o "BACKLOG: ..." (en el chat o por ADA) → lo carga en el Tablero.
   - "respondele a ..." sobre un hilo → mismo circuito, borrador y tu ok.

Cuándo abrirlo
- A la mañana, después de leer el mail de las 8:20: "bandeja".
- Cada vez que quieras vaciar Recibidos o tengas un rato: "bandeja" de nuevo (la lista sale siempre actualizada).
- Cuando quieras mandar algo puntual.

------------------------------------------------------------
2) CASILLA · EL QUE TRABAJA DE FONDO
Link: <link de la sesión CASILLA>

Qué es
- El agente que ordena tu casilla sin hablarte. No hace falta que lo abras nunca. Fijalo en la barra solo para tenerlo a mano.

Qué hace solo
- Cada vez que entra un mail importante (el vigía lo despierta, L-V de 8:20 a 19:00): carga o mueve FUP en el Tablero, pone etiquetas, archiva solo lo de la lista cerrada y anota para GMAIL lo que tenés que ver.
- 8:20 · te manda el mail "BRIEFING + ARRANQUE DEL DÍA" (briefing, infaltables, urgentes, FUP, borradores sin enviar, agenda y lo de ayer con el puntaje y las reuniones sin minuta).
- 12:20 y 16:20 · pasadas: revisa lo que mandaste vos, los borradores olvidados, la agenda, las recurrentes y los mails menos importantes.
- Recibe el briefing de BRIEFING y los accionables de MINUTADOR y los carga en el Tablero.
- Manda los envíos que vos ya programaste (por ejemplo el de Vanesa de hoy a las 15:00).
- Le pasa a REPORTE EM el reporte de Europamundo y a VIE NEWS los textos de Producto.

Qué NO hace
- No te escribe ni te ofrece cosas. Solo si hay un urgente de verdad (algo que vence hoy y depende de vos, una caída, un tema de seguridad) te avisa por ADA en una línea, firmado CASILLA.
- No redacta mails a pedido (eso es GMAIL) ni decide por vos. Ante la duda, deja el mail en Recibidos y lo anota para tu próxima "bandeja".
- Nunca archiva un mail de alguien del equipo.

------------------------------------------------------------
3) CÓMO SE HABLAN ENTRE ELLOS
- CASILLA anota en una lista del día todo lo que entró y necesita tu ojo. GMAIL la lee cada vez que pedís "bandeja". No tenés que hacer de puente.
- Si algo de CASILLA te parece mal (archivó algo que no debía, cargó mal un FUP), decíselo a GMAIL o a mí (ORQ). No hace falta entrar a CASILLA.

------------------------------------------------------------
4) UN DÍA TIPO
- 8:20 · llega el mail de BRIEFING + ARRANQUE. Lo leés en 2 minutos.
- 9:30 · abrís GMAIL → "bandeja" → contestás en una línea → "ok todos".
- Durante el día · CASILLA ordena en silencio. Si hay un urgente real te llega por ADA.
- Mediodía y tarde · "bandeja" otra vez cuando tengas un hueco (después de las 12:20 y de las 16:20 viene más completa).
- Desde el celu · por ADA, empezando con "GMAIL" para mandarle algo, o "anotá ..." para el BACKLOG.

------------------------------------------------------------
5) CHULETA DE COMANDOS (todos a GMAIL)
- bandeja → lista numerada de todo lo que tenés que ver
- 1 ... · 2 ... · 3 ... → tus respuestas en una línea
- ok todos / ok 1 y 3, cambiá 2 → aprobar envíos
- mandalo así → sale tu texto literal
- pingpongeame → de a un tema por vez
- next → siguiente tema
- mandale a X ... / programalo para las HH → mail puntual
- anotá ... / BACKLOG: ... → al Tablero
- MINUTADOR ... (por ADA) → para dictar una minuta

------------------------------------------------------------
6) LO QUE TENÉS QUE HACER VOS
- Fijar los dos chats en la barra de la izquierda (tres puntitos → Fijar). Los dos tienen que llamarse exactamente GMAIL y CASILLA.
- Usar GMAIL. CASILLA no se toca.
- Nada más. Cada 10 días renuevo los dos chats para que no se pongan lentos (mismo nombre, el viejo se archiva) y te aviso para que los vuelvas a fijar.

Cualquier cosa que no funcione como dice acá, decímelo en el chat de ORQ o por ADA empezando con "ORQ".
