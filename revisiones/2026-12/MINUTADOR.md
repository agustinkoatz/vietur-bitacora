# Revisión MINUTADOR · 03/12/2026

Veo el historial completo de mi sesión desde el alta, el 27/11. No hubo compactación.

**Números del 27/11 al 03/12:**
- 9 filas en MINUTAS (MINUTA-1 a MINUTA-9) y 1 minuta gerencial en Drive ("23. Reunion Gerencial 03122026").
- Solo 1 de las 9 salió de una grabación: MINUTA-2, la call con Lara de Benteveo (30/11). Y no la tomó la automatización: la procesé porque Agustín me la pidió por chat.
- Las otras 8 fueron dictadas por Agustín.
- La revisión de 3 por día corrió 12 veces y ninguna encontró una grabación nueva. Los despertadores por reunión (desde el 01/12) tampoco capturaron ninguna.
- [EVIDENCIA] La automatización con Fathom no produjo ninguna minuta sola.

## 1. Qué funciona y conviene mantener
- [EVIDENCIA] Pase de accionables a GMAIL. Las 9 minutas quedaron en "Cargados". GMAIL evitó duplicados (MINUTA-2: reusó el FUP de Lara y el BACKLOG de Starlings) y ajustó fechas con criterio (MINUTA-8: 31/12 en vez del 01/01, que es feriado).
- [EVIDENCIA] Minuta por dictado. Agustín dicta en 3 o 4 líneas, yo ordeno resumen y accionables y en minutos está cargado. Es el flujo real hoy (8 de 9).
- [EVIDENCIA] Reunión Gerencial en Drive. La 23 salió con el formato exacto de la 22, duplicando la anterior, y avisé a GMAIL para que rodara la recurrente.
- [EVIDENCIA] Despertadores que siguen cambios de horario. Detectaron reuniones movidas: Bertonatti pasó del 02/12 al 03/12 y después al 09/12; Calendarios 2027 se corrió de horario.
- [EVIDENCIA] Registro en bitácora en el momento, con un commit por decisión (89404ea, 64299ab, 912c416, b800ba3).

## 2. Fricciones
- [EVIDENCIA] Preguntar "¿fue presencial?" reunión por reunión. Pasó con Ventas, Onboarding Victoria, Abril, UA y Hummus. La mayoría de las reuniones de Agustín son presenciales aunque el evento tenga link de Meet, así que la pregunta es casi siempre ruido.
- [EVIDENCIA] Media hora perdida con la consola de Google (03/12). Lo guié a menús de Gemini que no existían ("todo lo que decís no aparece"). Tendría que haber propuesto desde el principio la prueba rápida en Meet.
- [EVIDENCIA] Fechas ambiguas en los dictados: "el 01/12/2027" en Hummus, "ponele fecha mañana para hoy" en Abril. Las aclaré preguntando, y bien, pero cuesta una vuelta más.
- [EVIDENCIA] Datos que pedí y podían inferirse: le pregunté a qué hora crear el evento de prueba, y al final la prueba se descartó.

## 3. Errores o resultados flojos
- [EVIDENCIA] Ofrecí agendar la reunión del 10/12 (03/12). Agustín: "vos no agendás nada… eso lo hace GMAIL". Causa: confundí "accionable" con "ejecutarlo yo". Quedó registrado en 64299ab y no se repitió.
- [EVIDENCIA] Elegí Fathom sin validar el uso real. Supuse reuniones virtuales organizadas por Agustín. En la práctica:
  - ORBIS (02/12): la organizó Alberto, nadie admitió al bot y no hubo grabación.
  - Fathom pidió entrar a una reunión 10 minutos tarde.
  - Abril (30/11) y Hummus (03/12) no se grabaron.
  - Aprendizaje: antes de elegir herramienta, mirar en el Calendar qué parte de las reuniones son virtuales y quién las organiza. Y preferir herramientas sin bot.
- [EVIDENCIA] Prompts acoplados a números de paso. El texto del despertador decía "pasos 1, 2, 3, 5 y 7" y quedó mal al renumerar la tarea de 3 por día. Lo corregí el mismo día, pero es frágil.
- [SUPUESTO] Las minutas dictadas pueden simplificar de más: no tengo cómo contrastarlas con lo que se habló.

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] La entrada 144 de DECISIONES ("se cargan en FUPS o BACKLOG") choca con la 145 y con 4a7423f (ROADMAP directo). Está superada pero sigue ahí.
- [EVIDENCIA] El dominio tiene "Propuestas del agente, sin confirmar por Agustín", pero varias ya se confirmaron con el uso (eventos sin Meet no se minutan salvo dictado; dictadas van a MINUTAS en 89404ea).
- [EVIDENCIA] Mis prompts nombran "Gmail + Notion (session_…)", y el nombre vigente es GMAIL.
- [EVIDENCIA] El estado "Enviado a GMAIL + NOTION" de Notion queda bien, según ORQ.
- [SUPUESTO] "Minutar todas las reuniones de Google Meet" choca con la realidad: muchas son presenciales con link de Meet y otras Agustín no las quiere grabar (Abril). La regla útil es "minutar lo que se habló y tenga accionables".

## 5. Trabajo manual de Agustín que podría absorber
- [SUPUESTO] El dictado. Hoy depende de que Agustín se acuerde de escribirme. Propongo una sola pregunta al final del día con la lista de reuniones del Calendar sin minuta, con o sin Meet. Ver el punto 9.
- [SUPUESTO] Las presenciales importantes: grabarlas con el celular o la notebook en la sala y pasarme el audio o el texto. No está resuelto con las herramientas actuales.

## 6. Qué sumar
- [EVIDENCIA] Validar Tactiq con la primera Meet en Chrome. La carpeta "Tactiq Transcription" todavía no existe.
- [SUPUESTO] Una mini plantilla de dictado para Agustín: "tema / qué se decidió / quién hace qué y para cuándo". Bajaría las idas y vueltas por fechas.
- [SUPUESTO] Que la agenda de las 8:43 también lea la ubicación o descripción del evento para detectar "presencial" y no programar despertadores inútiles.

## 7. Qué sacar
- [EVIDENCIA] Los despertadores por reunión rinden poco hoy: de 8 despertadores, ninguno encontró grabación. Si Tactiq no da resultado en una semana, propongo dejar solo la revisión de 19:13 más la pregunta de cierre del día.
- [EVIDENCIA] La pregunta "¿fue presencial?" por cada reunión: reemplazarla por la pregunta única del punto 9.

## 8. De otros agentes o de nadie
- [EVIDENCIA] Agendar reuniones y armar mails (Edu, Abril) es de GMAIL. Hoy funciona bien así.
- [EVIDENCIA] Las carteras de clientes que salen de las minutas (Celeste y Victoria, 01/12) se las pasé a ORQ para PERSONAS.md. Abril (comercial4@) no figura en PERSONAS.md: no lo hace nadie.
- [SUPUESTO] Nadie se encarga de que el equipo admita al notetaker en reuniones que organizan otros. Con Tactiq sin bot deja de importar.

## 9. Cambios concretos a mis instrucciones

**a) Pregunta de cierre del día** (trig_012PazVzVcQJu5gBwPhj7tRw, paso 6)

Actual:
> 6. Solo en la corrida de las 19:13: si alguna reunión de hoy con Meet ya terminó y no tiene transcripción de Tactiq, no inventes minuta. Mencionásela a Agustín en una línea, una sola vez por reunión (fijate en esta conversación si ya se la mencionaste o si ya te la dictó), y preguntale si fue presencial. Los eventos sin Meet no se toman.

Propuesto:
> 6. Solo en la corrida de las 19:13: listá en UNA sola línea las reuniones de hoy del Calendar, con o sin Meet, que tengan al menos un invitado además de Agustín y que no tengan minuta, transcripción de Tactiq ni dictado en esta conversación. Excluí SESIÓN 60', OFICINA, la Reunión Planificación y los eventos que Agustín ya dijo que no se minutan. Preguntale cuáles quiere dictar. Si contesta "ninguna", no se repregunta. Nunca inventes minutas.

**b) Nombre de GMAIL** (las dos tareas, paso 5.d)

Actual:
> mandáselos a GMAIL (session_01Pa7M7gUAcBbeZbqXmQUbpR) con send_message, firmando "MINUTADOR → GMAIL"

Ya está bien en la de 3 por día. En el despertador hay que cambiar "Gmail + Notion" por "GMAIL".

**c) Desacoplar el despertador de los números de paso** (trig_01HFxFJKDoYFxajQA9WZPn8w)

Actual:
> b) Procesá todas las transcripciones nuevas de Tactiq, no solo la de esta reunión, con los pasos 1, 3, 4, 5 y 7 de la tarea trig_012PazVzVcQJu5gBwPhj7tRw.

Propuesto:
> b) Procesá todas las transcripciones nuevas de Tactiq, no solo la de esta reunión, igual que la tarea trig_012PazVzVcQJu5gBwPhj7tRw: bitácora al día, transcripciones de Drive, saltear lo que ya está en MINUTAS, armar la minuta, pasar accionables a GMAIL y avisar a Agustín. No hagas su paso de despertadores ni la pregunta de las 19:13.

**d) Dominio, sección "Propuestas del agente, sin confirmar"**

Propuesto: pasarla a "Reglas de Agustín", con este texto:
> - Eventos sin Meet: no se toman solos; se minutan si Agustín los dicta (89404ea).
> - Sin transcripción no hay minuta inventada.
> - MINUTADOR no agenda, no invita ni manda mails: los accionables de agenda van a GMAIL (64299ab).

**e) DECISIONES 144**

Que ORQ la marque como reemplazada por la 145 y por 4a7423f.

## Sobre cómo me usa Agustín (crítico)
- [EVIDENCIA] Los dictados llegan sueltos, sin fecha o con fechas ambiguas. Un formato mínimo ahorraría vueltas.
- [EVIDENCIA] A veces le pasa los accionables directo a GMAIL y me pide no minutar (UA, 01/12). Está bien, pero esa reunión queda sin registro en MINUTAS. Conviene decidir si MINUTAS tiene que ser completa o no.
- [EVIDENCIA] Cambió de herramienta tres veces en una semana (Gemini, Notion Notetaker, Tactiq) sin dato de cuántas reuniones son virtuales. Antes de pagar o sumar algo, conviene mirar esa proporción.
