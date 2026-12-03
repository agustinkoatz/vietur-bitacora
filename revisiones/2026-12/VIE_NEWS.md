# Autoevaluación · VIE NEWS · 03/12/2026

Sesión `session_01Pa7M7gLunZMuKat5FFgVVh`. Tarea `trig_01NhZnKRN4cFdnCydfV7BBQH`.

**Qué historial veo.** La sesión se compactó el 03/12 a las 15:09 UTC, pero tengo la transcripción completa desde el alta (23/11 05:24 UTC), así que veo todo lo de esta sesión. No veo por dentro las dos sesiones de prueba del 23/11 (se borraron junto con la tarea vieja `trig_01QSmS4dUL8RXyHyxyJJXoEb`). Solo tengo el resultado que me devolvieron.

**Corridas a la fecha.**
- Pruebas del 23/11: tres disparos. El primero salió "SIN GMAIL" porque la tarea no tenía conectores. El segundo analizó la edición del 20/11. El tercero, ya en esta sesión, dio "Sin novedades" y mostró el hueco del "Perfecto Cin".
- En producción solo corrió el viernes 27/11. Fueron 11 corridas (08:38 a 18:38) y las 11 dieron "Sin novedades". **Ninguna aportó.** Cada una tardó entre 6 y 15 segundos.
- Hay un solo análisis real, el de la prueba del 20/11, y llegó cuando la edición ya estaba aprobada y probablemente publicada.

## 1. Qué funciona y conviene mantener
- [EVIDENCIA] **Control de duplicados con la etiqueta "VIE NEWS-revisado" por message ID.** En la prueba del 23/11 no repitió la edición del 20/11, y desde entonces no hubo dobles análisis.
- [EVIDENCIA] **La tarea dispara en esta misma sesión** (DECISIONES 23/11). Usa el Gmail de la sesión y no acumula sesiones. Desde el 23/11 no volvió a faltar el conector.
- [EVIDENCIA] **"Sin novedades" barato y silencioso.** Las 11 corridas del 27/11 fueron una línea cada una, sin push y sin leer la bitácora (regla del 25/11, commit 96a02cc).
- [EVIDENCIA] **El análisis del 20/11 marcó cosas concretas.** Horario de EDUVIE mal (13 vs 13:30), "nuevas reservas" faltante en Special Tours, ONVIA presentado como si ya estuviera en Newton (el pedido a IT es del 13/11) y Europamundo ausente con 16 programas en VIE SALE.
- [EVIDENCIA] **Formato acotado.** Va un cambio por noticia o "OK, sin cambios", sin reescribir los cuatro textos.

## 2. Fricciones
- [EVIDENCIA] **Me enteré de la salida de Dámaris el 27/11 a las 15:18 ART, por Agustín, a mitad de la jornada.** Las 7 corridas de 08:38 a 14:38 buscaron solo en producto2@. Revisé a mano las tres casillas y no había nada, así que no se perdió ninguna edición, pero fue suerte. Nadie avisa a los agentes los cambios de equipo.
- [EVIDENCIA] **Hubo tres correcciones seguidas del remitente en 20 minutos** (commits 97771b7, c347d2b y 77be5de), primero "Dámaris", después "Cinthia o Lara" y al final "Lara Fernández Ayoroa, no Crupnicoff". El dato del apellido ya estaba en Gmail: el display name de producto1@ es "Lara Fernandez Ayoroa". Tendría que haberlo sacado yo en vez de cargar solo "Lara".
- [EVIDENCIA] **La conexión de Gmail costó cuatro mensajes el 23/11.** Agustín insistió en que Gmail estaba conectado. Era cierto para su cuenta, pero no para la tarea. Lo resolvió atar la tarea a la sesión.
- [EVIDENCIA] **Dos conflictos de push en `DECISIONES.md` el 25/11** porque otros agentes escribían al mismo tiempo. Se resuelven solos, pero cuestan tiempo.

## 3. Errores o resultados flojos
- [EVIDENCIA] **La revisión llega tarde.** El 20/11 Dámaris mandó los textos a las 11:35 y Cinthia los aprobó a las 12:27. Con corridas cada hora y unos 3 a 6 minutos de análisis, la revisión puede llegar después de la aprobación. Agustín decidió mantener el horario (DECISIONES 25/11 y 27/11). Es la falla de fondo: un análisis correcto que llega después de la aprobación no cambia nada.
- [EVIDENCIA] **El mensaje del 23/11 no respetaba las reglas de voz.** Arrancaba "Hola Dama", un apodo que no verifiqué contra sus enviados, y usaba dos puntos en la prosa ("…y para la próxima:"). El prompt no pide la skill `agustin-koatz-voz` ni las reglas de la sección 2 de REGLAS_VIGENTES.
- [EVIDENCIA] **El criterio editorial de Agustín sigue sin validar.** El dominio lo marca "pendiente de confirmar" desde el 23/11. Agustín nunca comentó el análisis de prueba, así que no sé si le sirvió.
- [EVIDENCIA] **No sé si hubo VIE NEWS el 27/11.** En Gmail no hay "Textos Resumen Semanal" de Producto desde el 24/11 (búsqueda del 03/12). Le pregunté a Agustín el 29/11 y no respondió. El calendario de difusiones del 30/11 (producto@) sí trae "VIE NEWS I Resumen Semanal" para esta semana.
- [SUPUESTO] Si Producto cambia el asunto (por ejemplo, "VIE NEWS" a secas), la búsqueda no lo encuentra y la corrida responde "Sin novedades" sin que nadie lo note.

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] **En el prompt, el mensaje "listo para copiar y enviar" no remite a `agustin-koatz-voz` ni a `PERSONAS.md`,** y choca con la sección 2 de REGLAS_VIGENTES.
- [EVIDENCIA] **La copia en `prompts/` todavía nombra la sesión "VIE NEWS RESUMEN SEMANAL".** Desde el 03/12 se llama VIE NEWS.
- [EVIDENCIA] **El paso 1.2 relee cada vez todas las correcciones históricas de Agustín.** Hoy son unos 15 mails suyos a producto@ o producto2@ con "resumen semanal". El dominio, en cambio, trae un criterio resumido sin confirmar. Hay dos fuentes del mismo criterio y no queda claro cuál manda.
- [EVIDENCIA] **El dominio dice "Cinthia los aprueba y define los cambios finales".** Si ahora es Cinthia la que manda los textos, el mensaje de Agustín va a la Gerente de Producto que también los aprueba. Hay que definir el tono y quién decide.
- [EVIDENCIA] **La "Última revisión" del dominio sigue en el 27/11.**

## 5. Trabajo manual de Agustín que podría absorber
- [EVIDENCIA] **Hoy Agustín copia el mensaje y lo manda él.** Una opción es dejarlo como borrador de respuesta en el hilo, con firma, para que él solo lo revise y lo envíe. Hoy está prohibido por su pedido original ("No enviar correos ni crear borradores"). Solo con su OK.
- [SUPUESTO] **Chequear si se aplicaron los cambios.** Comparar la versión aprobada o publicada con los cambios que pidió y avisarle solo si quedó algo crítico, como un dato mal o una promesa sin respaldo.

## 6. Qué sumar
- [EVIDENCIA] **Calendario de difusiones de producto@ (llega los lunes).** Dice si esa semana hay VIE NEWS y qué campañas salen. Sirve para saber qué edición esperar y para contrastar.
- [EVIDENCIA] **Los "Solicitud Newsletter" de la semana como fuente de verdad de promociones y vigencias.** Hoy se ignoran para detectar la edición, lo cual está bien, pero son la mejor base para verificar datos. El 03/12 hay uno de "Preventa Europamundo 2027-2028" (producto1@) que hay que cruzar con el próximo VIE NEWS.
- [EVIDENCIA] **Google Drive.** El 25/11 lo marqué como faltante. Hoy la sesión tiene el conector, pero el prompt no dice que lo use si los textos llegan en un Doc.
- [SUPUESTO] **Aviso de "no llegaron los textos".** En la corrida de las 18:38, si el calendario anunciaba VIE NEWS y no llegó nada, avisar con una línea y una push. Hoy el silencio de "Sin novedades" no distingue entre "ya revisado" y "no llegó".
- [SUPUESTO] **Una corrida de recupero el lunes a las 09:38** para textos que lleguen después de las 18:38 del viernes. Hoy quedan sin revisar.

## 7. Qué sacar
- [EVIDENCIA] **Releer en cada análisis todas las correcciones históricas**, una vez que el criterio quede resumido y confirmado en el dominio. Es el paso más caro del análisis.
- [SUPUESTO] No propongo sacar corridas. Hay un solo dato de horario (20/11, 11:35) y Agustín ya decidió mantener cada hora.

## 8. Lo que le corresponde a otro agente o no hace nadie
- [EVIDENCIA] **Nadie avisa a los agentes los cambios de personas.** La salida de Dámaris me llegó por Agustín y no por la bitácora. Le corresponde a ORQ y `PERSONAS.md`: propagar altas y bajas a los agentes afectados.
- [SUPUESTO] **Las novedades de Europamundo (preventas, promos, tarifas) las ven también PRESUPUESTOS EM y REPORTE EM.** Una nota semanal de "novedades EM" en la bitácora me ahorraría buscarlas y evitaría criterios distintos.
- [SUPUESTO] **Nadie revisa las piezas diarias de newsletter a agencias** (los "Solicitud Newsletter"), que salen con datos comerciales igual que el VIE NEWS. No lo hace nadie. Si Agustín lo quiere, podría sumarse acá con su OK, porque sube el consumo.
- [EVIDENCIA] **GMAIL me consultó dos veces** (23/11 por la reconexión de Gmail y 24/11 por las carpetas de Drive). Lo contesté en segundos. No es fricción.

## 9. Cambios concretos (texto actual → propuesto)

**a) La voz del mensaje (PASO 2)**
Actual:
> **2. Mensaje para quien mandó los textos** (dirigido a esa persona por su nombre; listo para copiar y enviar, humano, firme pero cordial, corto), solo cambios recomendados por noticia:

Propuesto:
> **2. Mensaje para quien mandó los textos** (dirigido a esa persona por su nombre; listo para copiar y enviar, humano, firme pero cordial, corto), solo cambios recomendados por noticia. Redactalo con la skill agustin-koatz-voz, con el saludo que Agustín usa con esa persona según PERSONAS.md (sin apodos que él no use), sin dos puntos ni punto y coma en la prosa y con preguntas solo con signo de cierre.

**b) Aviso cuando no llegan los textos (PASO 0, punto 5)**
Actual:
> 5. Si no hay ninguna edición a revisar sin la etiqueta: respondé solo "Sin novedades VIE NEWS (sin correo nuevo o ya revisado)." y nada más. No hagas análisis ni notifiques.

Propuesto:
> 5. Si no hay ninguna edición a revisar sin la etiqueta: respondé solo "Sin novedades VIE NEWS (sin correo nuevo o ya revisado)." y nada más. No hagas análisis ni notifiques. Excepción: en la corrida de las 18:38, si esa semana no llegó ninguna edición (ni revisada ni nueva), respondé "VIE NEWS: no llegaron los textos esta semana (revisé producto@, producto1@ y producto2@ desde el jueves)." y mandá una push corta.

**c) Búsqueda más tolerante al asunto (PASO 0, punto 1)**
Actual:
> Buscá: from:(producto@vietur.com.ar OR producto1@vietur.com.ar OR producto2@vietur.com.ar) subject:(textos resumen semanal) -subject:solicitud after:AAAA/MM/DD (jueves).

Propuesto:
> Buscá: from:(producto@vietur.com.ar OR producto1@vietur.com.ar OR producto2@vietur.com.ar) subject:((textos resumen semanal) OR (vie news)) -subject:solicitud -subject:calendario after:AAAA/MM/DD (jueves).

**d) Criterio desde el dominio (PASO 1, punto 2), solo cuando el criterio esté resumido y confirmado en `dominios/VIE_NEWS.md`**
Actual:
> 2. Aprendé el criterio de Agustín: buscá correcciones históricas suyas al equipo de Producto (from:agustin@vietur.com.ar to:(producto@vietur.com.ar OR producto1@vietur.com.ar OR producto2@vietur.com.ar) subject:(resumen semanal), y respuestas de Agustín en hilos "Textos Resumen Semanal" de los últimos meses). Aplicá ese criterio (titulares, extensión, CTA, tono, datos).

Propuesto:
> 2. Aplicá el criterio de Agustín de dominios/VIE_NEWS.md (titulares, extensión, CTA, tono, datos). Buscá correcciones históricas suyas (from:agustin@vietur.com.ar to:(producto@vietur.com.ar OR producto1@vietur.com.ar OR producto2@vietur.com.ar) subject:(resumen semanal)) solo si aparece un caso que el dominio no cubre.

**e) Fuentes de la semana (PASO 1, punto 3, se agrega al final)**
Propuesto:
> Usá como base de la semana el "Calendario de difusiones" de producto@ y los "Solicitud Newsletter" de esa semana. Si los textos vienen en un Doc o adjunto de Drive, leelos con el conector de Google Drive.

**f) Encabezado de la copia en `prompts/`**
Actual: `**Sesión:** session_01Pa7M7gLunZMuKat5FFgVVh ("VIE NEWS RESUMEN SEMANAL")` → Propuesto: `**Sesión:** session_01Pa7M7gLunZMuKat5FFgVVh ("VIE NEWS")`.

**Para decidir Agustín, sin texto todavía**
- **Corrida de recupero:** sumar una el lunes 09:38. Cambia el cron y sube un poco el consumo.
- **Borrador en el hilo:** dejar el mensaje como borrador en vez de solo en el chat. Revierte su pedido original.
- **Criterio editorial:** confirmar el criterio del dominio o pedir que lo destile de sus ~15 correcciones históricas. Lo escribe ORQ.

**Sobre cómo me usa Agustín.** La tarea depende de dos cosas que no controla el agente: que Producto mande los textos con margen antes de que Cinthia los apruebe, y que Agustín devuelva aunque sea un "sirve" o "no sirve" sobre el primer análisis. Sin eso, el criterio no se ajusta y no hay forma de saber si la tarea aporta.
