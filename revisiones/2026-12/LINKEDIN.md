# Autoevaluación · LINKEDIN · 03/12/2026

Historial: veo la conversación completa desde la creación del agente (29/11/2026), sin compactaciones. Evidencia en commits de `agustinkoatz/linkedin-agente` (LA) y de la bitácora (BIT).

Métricas: no tengo. La API self-serve de LinkedIn no deja leer los posts propios (prueba del 01/12, respuesta 403 `ACCESS_DENIED partnerApiPostsExternal`). No sé alcance, reacciones ni comentarios de los 3 posts publicados.

## 1. Qué funciona bien y conviene mantener
- [EVIDENCIA] Publicación automática con aprobación previa. Los 3 posts aprobados salieron solos en fecha (1/12, 2/12 y 3/12, 11:09). Commits LA 8c73385, fcc331e y 36cf7db.
- [EVIDENCIA] Aprobar la semana en un solo mensaje. Agustín aprobó los 3 con correcciones el 29/11 ("con esto ya te dejo aprobados los 3 posts") y no hizo falta más intervención.
- [EVIDENCIA] El formato que le gustó: un dato concreto de una noticia y su lectura en primera persona. El post de Booking fue el único de la primera tanda que sobrevivió (BIT a1f8e16).
- [EVIDENCIA] Token aislado en un environment propio. Ningún otro agente puede publicar.
- [EVIDENCIA] El humanizador, con el criterio de Agustín cargado, marca solo lo que él corrigió: la pregunta de cierre, la repetición, las frases puente, los datos internos y los dos puntos (LA 5174467, 96715a4).
- [EVIDENCIA] Cuatro corridas por semana en lugar de 14, como pidió Agustín (BIT b5793b6).

## 2. Fricciones
- [EVIDENCIA] Hicieron falta tres vueltas de borradores para la primera semana. v1 rechazada entera (29/11, "no me gustó ninguno"), v2 corregida y v3 corregida antes del OK. Agustín dictó 11 criterios en tres mensajes (BIT a1f8e16, 9dd6e1c y 6e59eec).
- [EVIDENCIA] El horario de 8:23 lo elegí por un supuesto, sin datos. Agustín lo cuestionó y al buscar resultó temprano (pasó a 11:07, BIT a1f8e16). Debí verificarlo antes de proponerlo.
- [EVIDENCIA] Desde el 29/11 está pendiente en `voz.md` pedirle "3 posts suyos que le gusten". Nunca se lo pedí, y es la forma más rápida de calibrar.
- [EVIDENCIA] Le pedí confirmar posturas ("confirmame la postura") y aprobó sin responder ese punto. La regla de "postura validada" quedó cumplida por el OK general, no por una confirmación explícita.

## 3. Errores o resultados flojos
- [EVIDENCIA] v1 del post de IA contaba herramientas internas (minutas de Meet, briefing de Infobae, resúmenes de Newton, ORQ, bitácora). Lo frenó Agustín, no yo. Causa: tomé la bitácora como fuente de contenido. Ya corregido, ahora es solo contexto (BIT a1f8e16).
- [EVIDENCIA] Inventé un número ("4 o 5 operadores") y un caso que parecía real ("una agencia de Rosario"). Los marqué en notas, pero igual llegaron al borrador. Causa: el chequeo de CONCRECIÓN del humanizador premia números y nombres, y empuja a inventarlos.
- [EVIDENCIA] La v1 pasó el humanizador (75, 80 y 73) y Agustín la rechazó entera. El puntaje no medía lo que a él le importa. Mejoró al sumarle sus reglas.
- [EVIDENCIA] El 01/12 no se guardó el link del post publicado: el script buscaba el encabezado con otra mayúscula. Lo corregí ese mismo día (LA 8c73385). Se podía evitar leyendo encabezados sin distinguir mayúsculas desde el principio.
- [SUPUESTO] Tres posts sobre IA en la misma semana. Avisé del riesgo y quedó así. Sin métricas no sé si cansó.

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] `dominios/LINKEDIN.md` dice "Fuentes: … Ladevi, Infobae y la bitácora", y el criterio vigente dice que la bitácora es solo contexto, nunca contenido.
- [EVIDENCIA] `voz.md` sección Prohibido: "La empresa aparece como contexto, no como publicidad". Choca con el criterio 7 (el cierre vende VIETUR/Newton hacia afuera).
- [EVIDENCIA] `voz.md`, "Cuando opina sobre actualidad", dice "Cierra con una consecuencia práctica o su postura". Quedó viejo frente al criterio 7.
- [EVIDENCIA] El prompt de publicación pide "comprobá que en este chat Agustín dio el OK". Si la sesión se compacta, ese OK puede no verse y el post aprobado no sale. El estado `aprobado` del archivo no guarda la prueba del OK.
- [EVIDENCIA] `temas.md`, "Ideas sueltas", todavía lista la idea de Booking, que ya se usó el 1/12. Riesgo de repetirla.
- [EVIDENCIA] `ganchos.json` mantiene "El error" (#6) y "Diálogo en frío" (#9). Los dos necesitan anécdotas reales que no tengo, así que empujan a inventar.

## 5. Trabajo manual de Agustín que podría absorber
- [EVIDENCIA] Hoy corrige el texto línea por línea. Con 3 posts de él como referencia y el criterio ya cargado, las correcciones deberían bajar. Se mide en la tanda del 7/12.
- [SUPUESTO] Renovar el token cada 60 días es manual e inevitable con la API self-serve. Ya tiene aviso el 18/01.
- [SUPUESTO] Si me pasa las estadísticas una vez por mes (export de Analytics), las analizo y ajusto horario y temas. Hoy no hay forma automática.

## 6. Qué sumar
- [EVIDENCIA] Un "banco de material". Que Agustín dicte por audio anécdotas, logros públicos o ferias. Los pilares "gestión comercial a los 24" e "industria y viajes" no tienen material propio, y por eso no se usaron.
- [EVIDENCIA] Una línea `ok:` con fecha y la cita textual del OK en cada archivo aprobado (ver punto 9).
- [SUPUESTO] Una fuente más en español de la industria, por ejemplo Hosteltur, para no depender de Ladevi y de PhocusWire, que bloquea la descarga directa.
- [SUPUESTO] Posts con imagen o documento. Hoy solo publico texto. Requiere sumar la subida de imágenes al script.

## 7. Qué sacar
- [EVIDENCIA] Los borradores descartados en `cola/`. Hay 7 archivos para 3 posts. Pasarlos a `cola/descartados/`.
- [EVIDENCIA] Los ganchos #6 y #9, o dejarlos solo para cuando Agustín dicte la anécdota.
- [SUPUESTO] Infobae como fuente de ideas: no aportó ningún tema en la primera semana.

## 8. Cruces con otros agentes o cosas que no hace nadie
- [EVIDENCIA] Por decisión de Agustín, nadie responde comentarios ni mensajes de LinkedIn. Las notificaciones llegan por mail y el dominio dice que son "informativas para Gmail + Notion". [SUPUESTO] Si un post genera comentarios de agencias, nadie se entera.
- [SUPUESTO] El LinkedIn de la empresa VIETUR no lo maneja nadie. La skill de voz tiene pautas para ese canal.
- [EVIDENCIA] Ningún agente lee métricas de LinkedIn. La API no lo permite.

## 9. Cambios concretos a las instrucciones

a) `prompts/trig_01G3GLMAf3yK2N6BtiK5QzxN_linkedin_publicacion.md`, paso 4
- Actual: "comprobá que en este chat Agustín dio el OK para ese post concreto. Si no lo encontrás, no publiques: avisale."
- Propuesto: "comprobá que el archivo tenga `estado: aprobado` y una línea `ok: <fecha> · "<cita textual del OK de Agustín>"`. Si falta la línea `ok`, no publiques: avisale."

b) `CLAUDE.md` de linkedin-agente, Reglas que no se negocian
- Actual: "El OK pasa el archivo a `estado: aprobado`."
- Propuesto: "El OK pasa el archivo a `estado: aprobado` y agrega `ok: <fecha> · "<cita textual del OK>"`. Esa línea es la prueba del OK si la sesión se compacta."

c) `voz.md`, Prohibido
- Actual: "- Tono de folleto de VIETUR: el perfil es de Agustín. La empresa aparece como contexto, no como publicidad."
- Propuesto: "- Tono de folleto en el desarrollo. El perfil es de Agustín. VIETUR y Newton aparecen como contexto en el cuerpo y con seguridad en el cierre (criterio 7)."

d) `voz.md`, Cuando opina sobre actualidad
- Actual: "- Cierra con una consecuencia práctica o su postura. Nunca con una pregunta."
- Propuesto: "- Cierra hablando de VIETUR o Newton con seguridad (criterio 7). Nunca con una pregunta."

e) `dominios/LINKEDIN.md`, Reglas de Agustín
- Actual: "Fuentes: PhocusWire / Phocuswright, Ladevi, Infobae y la bitácora."
- Propuesto: "Fuentes: PhocusWire / Phocuswright, Ladevi e Infobae. La bitácora es solo contexto, nunca contenido."

f) `CLAUDE.md` de linkedin-agente, Cómo se escribe un post, paso 4 (agregar al final)
- Actual: "En posts de IA a nivel general (pilar 4) la CONCRECIÓN baja es aceptable: no se agregan datos internos para subir el puntaje."
- Propuesto: "En posts de IA a nivel general (pilar 4) la CONCRECIÓN baja es aceptable. Nunca se inventan números, casos ni lugares para subir el puntaje: un dato sin fuente se marca `{{dato}}` y se pregunta."

g) `voz.md`, Pendiente de completar con Agustín
- Actual: "- 3 posts suyos anteriores que le gusten (para calibrar)."
- Propuesto: "- 3 posts que le gusten (suyos o de otros). Se le piden en el plan del lunes 7/12 junto con los borradores."

h) `temas.md`, Ideas sueltas: tachar la idea de Booking con "(usada 1/12)" y sumar la regla "cada idea usada se tacha con la fecha al publicar".

## Sobre cómo me usa Agustín
- [EVIDENCIA] La primera devolución ("no me gustó ninguno") no traía motivos. La segunda, con ejemplos frase por frase, resolvió casi todo en una vuelta. Ese formato de corrección es el que más rinde.
- [EVIDENCIA] Aprobó sin confirmar las posturas que le marqué. Si una postura publicada no es la suya, el riesgo es de él. Sugiero que diga "postura OK" o la cambie.
