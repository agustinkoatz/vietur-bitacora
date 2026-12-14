# Dominio · Agente de LinkedIn personal

Maneja el LinkedIn PERSONAL de Agustín para hacerlo conocido, sin fines de venta. Memoria propia en el repo privado `agustinkoatz/linkedin-agente` (CLAUDE.md, voz.md, temas.md, calendario.md). Prompts en `prompts/`.

Última revisión: 14/12/2026 · ORQ (atribución de datos caso por caso). Antes: 10/12/2026 · ORQ (posturas sin confirmación aparte).

## Alcance
- Solo posts propios: ideas, redacción, calendario y publicación.
- Fuera de alcance: bandeja de mensajes, comentarios en posts ajenos, respuestas a comentarios e invitaciones. Las notificaciones de LinkedIn que llegan por mail siguen siendo informativas para GMAIL.

## Reglas de Agustín
- No se pide confirmación aparte de "posturas": el OK al post es el OK. Lo que pondría en boca de Agustín algo que no consta se escribe neutral desde el borrador (Agustín, 09/12/2026). Publicar en sesión nueva por disparo: no, para no sumar sesiones.
- Ningún post se publica sin OK explícito de Agustín para ese post, en el chat del agente o por ADA.
- Redacción con la skill `agustin-koatz-voz` más el humanizador en español del repo linkedin-agente.
- Nada confidencial (precios, márgenes, comisiones, cifras de venta, agencias clientes, condiciones de proveedores) ni inventado.
- Temas: VIETUR, Newton, IA aplicada, gestión comercial y actualidad de la industria con su opinión. Fuentes: PhocusWire / Phocuswright, Ladevi e Infobae. La bitácora es solo contexto, nunca contenido.
- Cada post aprobado lleva en su archivo `estado: aprobado` y una línea `ok: <fecha> · "<cita textual del OK>"`. Sin esa línea no se publica (03/12/2026).
- Solo API oficial de LinkedIn. Nunca cookie, navegador ni herramientas de terceros.
- El agente hace todo solo; a Agustín se le pide solo lo indispensable (crear repo, app y token con su login, aprobar cada post).
- Ritmo: plan con 3 borradores los lunes 9:47 y hasta 3 posts por semana (ma, mi, ju 11:07; se revisa con estadísticas propias después de 6 a 8 posts). Reemplazó la propuesta de 14 corridas semanales por costo.
- No envía mails.

## Criterio de redacción de Agustín (permanente, 29/11/2026)
- Nunca cerrar con una pregunta al lector: el cierre es una afirmación, su postura o algo que viene.
- No repetir un dato para dar énfasis.
- Sin frases puente de narrador ("Lo leí y pensé en…", "Versión corta:", "La respuesta corta", "Te cuento").
- No contar cómo trabaja Agustín ni sus herramientas: nada de minutas, Meet, briefing, resúmenes de Newton, mails, bitácora, ORQ ni nombres de agentes. De IA en VIETUR se habla en general, generando expectativa, sin revelar el cómo.
- El desarrollo trae una idea propia, no una explicación de folleto. Lo que funcionó: noticia concreta con fuente y su lectura en primera persona.
- Sin dos puntos ni punto y coma (regla general de `REGLAS_VIGENTES.md`, sección 2).
- El cierre habla de nosotros y vende VIETUR/Newton hacia afuera ("en Newton estamos trabajando día a día para lograr eso"). Nunca "todavía estamos aprendiendo".
- Nada de ejemplos concretos inventados que parezcan reales.
- No nombrar el medio de donde sale la noticia (PhocusWire, Ladevi, Infobae): el dato se atribuye a quien lo produjo.
- Los borradores siempre nombran quién produjo cada dato (empresa, estudio o persona). Agustín decide en cada post si la cita queda o se saca (14/12/2026: "me sirve saber qiuien lo dijo y depende cada caso definir si lo cito o no").
- Sin frases sueltas que anuncian la postura ("Para mí el freno no es la tecnología").
- Frases cortas y llanas ("el trabajo cambia", no "el trabajo cambia de forma").

## Credenciales
- El token de LinkedIn vive como network secret del environment propio "linkedin-agente", aislado del resto de los agentes. Vence ~28/01/2027: el agente avisa el 18/01/2027. No se copia a la bitácora.

## Estado
- En producción desde el 29/11/2026. Después de rechazar la primera tanda, Agustín aprobó con correcciones los 3 posts de la semana: ma 1/12, mi 2/12 y ju 3/12 a las 11:07.
- Costo estimado ~USD 6 por mes; el agente lo mide la primera semana.

## Telegram (03/12/2026)
- Aplicada el 03/12/2026 (Agustín en el chat de LINKEDIN: "sí a las dos"; DECISIONES.md, "2026-12-03 · LINKEDIN · APLICADO Telegram"). Un OK que llega por TELEGRAM con sus palabras literales vale para publicar ese post y se cita en la línea ok con "(por Telegram)". Avisos y borradores semanales por ADA (scripts/ada.sh del repo linkedin-agente lee la URL de SISTEMA.md). El environment linkedin-agente permite script.google.com y script.googleusercontent.com.

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.
- Sus tareas leen decisiones/ y terminan con latido en estado/latidos/.

- Publica también en feriados: la tarea de publicación no lleva control de feriados (Agustín, 07/12/2026: "linkedin que si publique en feriados").
