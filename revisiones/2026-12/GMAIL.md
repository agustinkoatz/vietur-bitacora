# GMAIL · Autoevaluación · 03/12/2026

**Qué historial veo.** La sesión se compactó. Del 2/12 y el 3/12 tengo un resumen del 2/12 y la conversación completa del 3/12 después del almuerzo. De lo anterior (25/11 al 1/12) solo veo lo que quedó en `DECISIONES.md`: 86 entradas mías, de la línea 90 a la 245, y `dominios/GMAIL_NOTION.md`. Las citas de antes del 2/12 salen de esas entradas, no de haberlo vivido.

## 1. Qué funciona y conviene mantener
- **El pingpong con "next".** [EVIDENCIA] El 3/12 resolvimos 6 mails, 7 tareas de BACKLOG y 1 FUP en una sola tirada (Vitor, Alberto, Armstrong, Santi, canje Comunidad, comisiones). Las respuestas de Agustín fueron de 1 a 3 palabras. Las entradas de DECISIONES del 2/12 (líneas 223 y 224) fijaron el formato y anduvo.
- **Borrador, mostrar y enviar con OK.** [EVIDENCIA] Las correcciones se aplicaron antes de salir: el "de noviembre" a Vanesa, el "tenemos que implementar" a Edu y el "Lula me contó" a Amal (2/12). No salió nada sin aprobación.
- **Registrar en el momento.** [EVIDENCIA] El 3/12 dejé 4 entradas (líneas 242 a 245) y les hice commit y push en el acto. Los envíos programados con send_later, como Outlet y Rodrigo Juliá para el 4/12, también funcionan.
- **Accionables de MINUTADOR.** [EVIDENCIA] El 3/12 cargué MINUTA-8 (Hummus) y la llamada con Gustavo en minutos, pasé la fila a "Cargados" y le respondí por send_message.

## 2. Fricciones
- **Correcciones de tono que se repiten.** [EVIDENCIA] El 2/12 Agustín corrigió el tono de IA en el agradecimiento a Edgardo y el "te quiero llamar" a Gustavo. El 3/12 corrigió el mail a Edu ("no lo cagues a pedos", y "estaría bueno" por "tenemos que"). Es el mismo problema que vuelve con otra persona. No usé la skill `agustin-koatz-voz` en los borradores del 3/12, aunque REGLAS 2 lo exige. [SUPUESTO] Con la skill, parte de esas correcciones no hubieran hecho falta.
- **Buscar saludos que ya tendría que tener.** [EVIDENCIA] El 3/12 tuve que buscar en Enviados cómo saluda a Santi Gando y a Vanesa por un tema puntual. Santi no figura en `PERSONAS.md`.
- **Le pregunté algo que ya estaba decidido.** [EVIDENCIA] El 3/12, al presentar "Llamar a Gustavo", marqué como inconsistencia lo de enero contra el 1/12. La línea 157 (27/11) ya registraba que rige desde enero. No crucé DECISIONES antes de preguntar.
- **Recargar herramientas.** [EVIDENCIA] Después de cada compactación o reconexión de MCP hay que volver a cargar los esquemas de Gmail y Notion. Pasó 3 veces el 3/12 y suma pasos, aunque no errores.

## 3. Errores o resultados flojos
- **FUP Gerencial sin leer la minuta.** [EVIDENCIA] El 3/12 traje la tarea sin contenido y Agustín tuvo que pedir que abra la minuta 22 (línea 243). Pasó porque la tarea no decía de dónde sacar el contenido. Ya quedó anotado en las Notas de la fila y en DECISIONES.
- **Escribir como si hubiera ido al FAM.** [EVIDENCIA] El 2/12 en los mails a Edgardo y a Amal (línea 231). Pasó porque asumí la presencia por el tono del hilo. Se evita con la regla nueva: con terceros, no afirmar experiencias propias de Agustín que no consten.
- **Comisiones en la reunión de las 12.** [EVIDENCIA] El 3/12 (línea 237). Ubiqué un tema en una reunión por mi cuenta.
- **Tareas sin fecha en BACKLOG.** [EVIDENCIA] El 3/12 aparecieron dos filas sin fecha cargadas el 30/11 y Agustín las mandó a ROADMAP (línea 244). La causa es que el dominio dice "Sin Fecha = backlog libre" (ver punto 4).
- **Cambiar en silencio la fecha de una tarea única.** [EVIDENCIA] El 3/12 agendé "Cortar accesos a Hummus" el 31/12 en lugar del 1/1, que es feriado. Lo avisé, pero el dominio dice que las tareas únicas mantienen la fecha. Fue una decisión mía que contradice la regla.
- **Proponer archivar promociones.** [EVIDENCIA] El 2/12 propuse archivar 33 promociones que Agustín ni ve (línea 223).

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] El dominio dice "Sin Fecha = backlog libre". Choca con la línea 244 y la descripción de la base BACKLOG en Notion todavía habla de "Sesiones 60'", que ya no se usan (línea 230).
- [EVIDENCIA] En el dominio, la sección Pingpong usa `in:inbox category:primary`, pero arriba dice que `category:primary` no funciona en este conector. Lo que uso es `-category:promotions -category:social -category:forums -category:updates`.
- [EVIDENCIA] "La tarea de los miércoles se llama Disponibilidad Cupos" quedó obsoleta: la tarea se eliminó (línea 242).
- [EVIDENCIA] ROADMAP. La línea 218 (1/12) dice que cuando una iniciativa pasa a acción se borra la fila. El dominio dice que se marca Hecho y no se borra. Falta una entrada que reemplace a la otra.
- [EVIDENCIA] Mails a pedido. La línea 93 (26/11) dice que un mail interno corto se manda directo. La línea 94 dice que siempre va borrador y OK. El dominio sigue la 94, pero la 93 no está marcada como reemplazada.
- [EVIDENCIA] En "Nunca" figuran "reenviar, responder", pero lo hago todos los días con OK de Agustín. Falta aclarar "por cuenta propia".

## 5. Trabajo manual de Agustín que puedo absorber
- [SUPUESTO] Los seguimientos de proveedores de IT (Armstrong y Comunidad, YCIX, Cloudflare) los empuja Agustín a mano y nadie los centraliza. Puedo llevar un FUP por proveedor de IT con su próximo paso, sin pedirle nada salvo el OK de los mails.
- [EVIDENCIA] El 3/12 tuve que preguntar cosas que ya estaban en DECISIONES (Gustavo). Antes de cada pregunta del pingpong puedo hacer un grep en DECISIONES por la persona o el tema, y así le ahorro respuestas.
- [SUPUESTO] Lo que avisa por WhatsApp ("le mandé un wsp", "ya se la di") lo actualizo bien. Le sumaría un FUP corto cuando quede algo pendiente del otro lado, como el horario de las 17 con Vale.

## 6. Qué sumar
- **Saludos en `PERSONAS.md`.** [EVIDENCIA] Hace falta una tabla corta para cada persona a la que escribo seguido, con saludo, cierre y tono (Santi Gando, Edu, Marcelo Kreyness, Cele, Vanesa). Hoy busco en Enviados cada vez.
- **Checklist antes de mostrar un borrador.** [EVIDENCIA, por el punto 2]
  1. Skill `agustin-koatz-voz`.
  2. Saludo real de Enviados.
  3. Sin "¿", sin dos puntos ni punto y coma.
  4. No afirmar hechos de Agustín que no constan.
  5. Pedido firme sin retar.
- **Guía de feriados de 2027 en `SISTEMA.md`.** [SUPUESTO] Hoy lo verifico a mano.

## 7. Qué sacar
- [EVIDENCIA] La línea de "Disponibilidad Cupos" del dominio y "Sin Fecha = backlog libre".
- [SUPUESTO] Las vistas guardadas "Agente · …" de la línea 139: el 3/12 usé SQL sin límite y no las necesité. Hay que confirmar si el plan sigue limitando el SQL antes de sacarlas.
- [SUPUESTO] El resumen de la pasada de 2 horas es largo cuando no hay nada para Agustín. Propongo que diga "sin cambios para vos" y el detalle solo si hay algo accionable.

## 8. Cosas de otro agente o que no hace nadie
- [EVIDENCIA] El mail a Edu sobre la carga con IA y la actualización de tarifas (3/12) es producto Newton. Lo mandé yo porque vino de una minuta, pero el seguimiento técnico le corresponde a NEWTON. Propongo que el FUP sea mío y el contenido técnico de NEWTON.
- [EVIDENCIA] Las alertas de Cloudflare a gabriela@ (2/12 y 3/12, inicio de sesión desde una IP nueva) no las sigue nadie. Las menciono "para que sepas" y queda ahí. Hace falta un dueño, que puede ser Gabriela o IT (Erkitech).
- [EVIDENCIA] El acceso al servidor de la Comunidad VIETUR (Armstrong, 3/12): Marcelo Kreyness ya no tiene acceso y no está claro quién administra el servidor. No es de ningún agente.

**Sobre cómo me usa Agustín.** [EVIDENCIA] Dicta fechas ambiguas ("la semana que viene", "01/12/2027" por 01/01/2027) y decisiones sin día. Termino asumiendo y avisando, como el 9/12 para Vale. Una línea suya con la fecha exacta ahorraría el ida y vuelta. Además, le paso mails de 3 líneas para que los apruebe uno por uno, aun cuando son seguimientos internos triviales. [SUPUESTO] Podría delegar seguimientos internos cortos a un formato aprobado de antemano.

## 9. Cambios concretos (actual → propuesto)
1. Sección BACKLOG
   - Actual: `- Sin Fecha = backlog libre.`
   - Propuesto: `- BACKLOG lleva solo tareas con fecha. Lo que no tiene fecha (ideas, iniciativas, decisiones sin día) va a ROADMAP (03/12/2026). Actualizar también la descripción de la base BACKLOG en Notion.`
2. Sección Pingpong
   - Actual: `- "Mis recibidos" (limpiar o pingpongear) = solo la solapa Principal (\`in:inbox category:primary\`).`
   - Propuesto: `- "Mis recibidos" (limpiar o pingpongear) = solo la solapa Principal: \`in:inbox -category:promotions -category:social -category:forums -category:updates\` (category:primary no funciona en este conector).`
3. Sección BACKLOG
   - Actual: `- La tarea de los miércoles se llama "Disponibilidad Cupos" (no "Listar…").`
   - Propuesto: borrar la línea. La repetitiva se eliminó el 03/12/2026.
4. Sección BACKLOG
   - Actual: `- Tareas únicas: mantienen la fecha que eligió Agustín. Al marcarlas Hecho quedan así.`
   - Propuesto: `- Tareas únicas: mantienen la fecha que eligió Agustín. Si cae feriado o fin de semana, se carga en esa fecha y se le propone en el chat el día hábil anterior; no se mueve sin su OK. Al marcarlas Hecho quedan así.`
5. Sección Envíos, línea nueva al principio
   - Propuesto: `- Antes de mostrar un borrador: skill agustin-koatz-voz, saludo copiado de Enviados (o de PERSONAS.md), sin afirmar hechos de Agustín que no consten, y grep en DECISIONES.md por la persona o el tema para no preguntar lo ya decidido.`
6. Sección Envíos, línea nueva
   - Propuesto: `- Pedidos al equipo (ej. Edu): firmes sin retar. "La idea es que…", marcar la prioridad, "tenemos que" para lo obligatorio, ofrecer ayuda; nada de "quiero ver…" ni preguntas que apuren (03/12/2026).`
7. Sección "Minuta de la Reunión Gerencial (jueves)", línea nueva
   - Propuesto: `- Al traer "FUP Tareas Reunión Gerencial Pasada": abrir antes la última minuta "N. Reunion Gerencial DDMMAAAA" de la carpeta de Drive y traer los puntos concretos a repasar (03/12/2026).`
8. Sección Nunca
   - Actual: `- Enviar por cuenta propia (solo el Arranque y lo que Agustín aprueba en el chat), reenviar, responder, invitar, crear etiquetas…`
   - Propuesto: `- Por cuenta propia, nunca enviar, reenviar, responder ni invitar (solo el Arranque, los programados que pidió y lo que aprueba en el chat). Tampoco crear etiquetas…`
9. Para ORQ, en DECISIONES
   - Marcar la línea 93 (26/11, "mail interno corto se manda directo") como reemplazada por la 94.
   - Definir ROADMAP: borrar la fila (línea 218) o marcarla Hecho (dominio).
