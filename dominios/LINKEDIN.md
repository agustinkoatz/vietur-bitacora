# Dominio · Agente de LinkedIn personal

Maneja el LinkedIn PERSONAL de Agustín para hacerlo conocido, sin fines de venta. Memoria propia en el repo privado `agustinkoatz/linkedin-agente` (CLAUDE.md, voz.md, temas.md, calendario.md). Prompts en `prompts/`.

Última revisión: 29/11/2026 · ORQ, con el informe del agente y el criterio de Agustín.

## Alcance
- Solo posts propios: ideas, redacción, calendario y publicación.
- Fuera de alcance: bandeja de mensajes, comentarios en posts ajenos, respuestas a comentarios e invitaciones. Las notificaciones de LinkedIn que llegan por mail siguen siendo informativas para Gmail + Notion.

## Reglas de Agustín
- Ningún post se publica sin OK explícito de Agustín para ese post, en el chat del agente.
- Redacción con la skill `agustin-koatz-voz` más el humanizador en español del repo linkedin-agente.
- Nada confidencial (precios, márgenes, comisiones, cifras de venta, agencias clientes, condiciones de proveedores) ni inventado.
- Temas: VIETUR, Newton, IA aplicada, gestión comercial y actualidad de la industria con su opinión. Fuentes: PhocusWire / Phocuswright, Ladevi, Infobae y la bitácora.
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

## Credenciales
- El token de LinkedIn vive como network secret del environment propio "linkedin-agente", aislado del resto de los agentes. Vence ~28/01/2027: el agente avisa el 18/01/2027. No se copia a la bitácora.

## Estado
- En producción desde el 29/11/2026. Agustín rechazó los 3 primeros borradores (semana del 1 al 3/12): se redefine el criterio con él antes de seguir.
- Costo estimado ~USD 6 por mes; el agente lo mide la primera semana.
