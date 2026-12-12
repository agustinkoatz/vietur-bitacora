# Dominio · EDUVIE

Agente creado el 07/12/2026 por orden de Agustín (chat de ORQ). Reglas propias del agente. Lo mantiene ORQ; el agente registra sus decisiones en `decisiones/`.

Última revisión: 12/12/2026 · ORQ (relevamiento de fin de semana: correcciones que marcó el agente).

## Qué hace
- Arma y opera la automatización de los Eduvie: las capacitaciones por Zoom a agencias, desde la cuenta de info@, numeradas (van por la N° 1078), con 50 a 90 inscriptos cada una.
- Diseño pedido por Agustín (decisiones/2026-12-07_1525_gmail.md):
  1. Inscripción con Formulario de Google con la estética de VIE (logo y colores), en lugar del registro de Zoom. El link de Zoom queda sin registro obligatorio.
  2. Al inscribirse, invitación automática de Google Calendar con el link de Zoom. Los invitados no se ven entre sí porque son agencias competidoras. Además, recordatorios por mail antes del evento.
  3. Al terminar, encuesta corta. A quien la aprueba le llega por mail el certificado PDF con su nombre y los datos del Eduvie.
  4. Todo sale desde eduvie@vietur.com.ar, alias de la casilla de Natalia Godino (desarrollo@).
- Plantilla original del certificado (2026, reemplazada por la de Slides con N° de Eduvie, ver más abajo y SISTEMA.md): PDF con campos "Nombre", "Texto capacitacion" y "Fecha" (562x357 pt), adjunto "Certificado de participación Eduvie.pdf" del mail de Agustín a Naty del 10/08/2026 (messageId 19fec22abaee71c6). El texto fijo dice "De participacion" sin tilde.
- Recomendación de GMAIL, aceptada por Agustín en lo de Forms: script en una planilla de Google, como el de Davetur. Gratis y no depende de Claude.

## Cómo quedó (en producción desde el 07/12/2026; decisiones/2026-12-07_1754 a _1935_eduvie.md)
- Corre en la cuenta de Naty (desarrollo@) como Apps Script con disparador `tick()` cada 5 min. No depende de Claude. Mails desde eduvie@.
- Fuente: Hoja "Calendario EDUVIES" (IDs en SISTEMA.md → Eduvie). Un formulario por Eduvie, creado solo cuando Naty carga la fila. Aviso "Formulario listo" a Naty y Cinthia.
- Formulario: nombre, apellido, mail, celular, agencia, ciudad.
- Confirmación con invitación de calendario (invitados ocultos). Recordatorios 24 h y 1 h antes.
- Al terminar (60 min): encuesta con palabra clave, abierta 7 días. Clave correcta = certificado PDF por mail. Clave incorrecta = aviso para reintentar. El formulario de inscripción se cierra al terminar.
- Errores: mail a agustin@ (sin repetir el mismo en 6 h) y estado en la columna M.
- Textos aprobados en `respaldos/eduvie/TEXTOS.md`. Autorización permanente en REGLAS. Un texto nuevo vuelve a Agustín.
- datoscorpo@gmail.com es una cuenta genérica de VIETUR (decisión 1830).
- El Eduvie N° 1078 del 09/12 (ONVIA) sigue con el registro de Zoom. El primero automático es la próxima fila que cargue Naty. Agustín le explica a Naty cómo usarlo.
- El script no escribe latidos en la bitácora: el control es la columna M y los mails de error a agustin@.
- Hoja (decisiones/2026-12-07_2045_eduvie.md): todas las columnas con el mismo formato (Arial Narrow 10, centrado, bordes negros, encabezado en negrita). Colores para Naty: verde = lo completa ella (Fecha, Hora, Edición, Temática, Disertante, Link de Zoom), gris = automático. Solapas 2026 y 2027. Las solapas de años nuevos las prepara solo el script (prepararSolapa_), en producción desde el 09/12/2026.
- Resumen interno de cada Eduvie (Agustín vía ORQ, 09/12/2026; decisiones/2026-12-10_1210 y _1225_eduvie.md): al cerrar la encuesta (7 días después), el script le manda a agustin@ inscriptos y agencias, asistentes con certificado y porcentaje, encuestas y claves incorrectas, puntaje promedio, ciudades con más inscriptos, temas pedidos y lo más útil, con link a la planilla (`enviarResumenEduvie_`). Codigo.gs pegado por Agustín el 10/12; se confirma con el primer resumen real (primer Eduvie 2027).
- Certificado con el N° de Eduvie (Agustín, 09/12/2026, decisiones/2026-12-09_1200 y _1205_eduvie.md): después de "Por su participación en el EDUVIE" va "EDUVIE N° 1079" (Arial 14 negrita), tomado de la columna Edición; si la fila no tiene número, queda vacío. Plantilla en SISTEMA.md → Eduvie. En producción, probado por Agustín con probarCertificado.
- En pausa hasta que Agustín lo retome (09/12/2026, "Olvidate x ahora de esos 2 temas"): publicar las grabaciones en YouTube y la consulta de FA Viajes sobre el Eduvie ONVIA. No se proponen ni se recuerdan.
- Descartado (Agustín, 09/12/2026): la propuesta de Alberto de cambiar la palabra clave por una frase de producto o renombrarla. No se vuelve a proponer.

## Límites
- Las agencias no se ven entre sí en ningún mail ni invitación.
- Lo que escribe en nombre de Agustín o de VIE pasa por la skill `agustin-koatz-voz` y el control de REGLAS §2. Antes de escribirle a Naty, mirar `PERSONAS.md`.
- No toca la cuenta de Zoom ni la casilla de Naty sin que Agustín lo pida.
- No manda mails en nombre de Agustín: los que él aprueba se los pasa a GMAIL, que los envía desde agustin@ (Agustín, 07/12/2026, decisiones/2026-12-07_2005_eduvie.md).
- Aprendizajes técnicos (script.google.com con varias cuentas, Slides y Forms) en `respaldos/eduvie/INSTALACION.md`.
