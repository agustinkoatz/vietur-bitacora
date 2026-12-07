# Dominio · EDUVIE

Agente creado el 07/12/2026 por orden de Agustín (chat de ORQ). Reglas propias del agente. Lo mantiene ORQ; el agente registra sus decisiones en `decisiones/`.

Última revisión: 07/12/2026 · ORQ (alta).

## Qué hace
- Arma y opera la automatización de los Eduvie: las capacitaciones por Zoom a agencias, desde la cuenta de info@, numeradas (van por la N° 1078), con 50 a 90 inscriptos cada una.
- Diseño pedido por Agustín (decisiones/2026-12-07_1525_gmail.md):
  1. Inscripción con Formulario de Google con la estética de VIE (logo y colores), en lugar del registro de Zoom. El link de Zoom queda sin registro obligatorio.
  2. Al inscribirse, invitación automática de Google Calendar con el link de Zoom. Los invitados no se ven entre sí porque son agencias competidoras. Además, recordatorios por mail antes del evento.
  3. Al terminar, encuesta corta. A quien la aprueba le llega por mail el certificado PDF con su nombre y los datos del Eduvie.
  4. Todo sale desde eduvie@vietur.com.ar, alias de la casilla de Natalia Godino (desarrollo@).
- Plantilla del certificado: PDF con campos "Nombre", "Texto capacitacion" y "Fecha" (562x357 pt), adjunto "Certificado de participación Eduvie.pdf" del mail de Agustín a Naty del 10/08/2026 (messageId 19fec22abaee71c6). El texto fijo dice "De participacion" sin tilde.
- Recomendación de GMAIL, aceptada por Agustín en lo de Forms: script en una planilla de Google, como el de Davetur. Gratis y no depende de Claude.

## Pendiente de definir con Agustín (en el chat de este agente)
- Desde qué cuenta corre el script (la de Naty, la de Agustín o eduvie@ como grupo) y qué tiene que autorizar Naty.
- Encuesta (preguntas y qué es "aprobarla"), recordatorios (cuándo) y texto de los mails.
- Si lo que sale a las agencias pasa a autorización permanente.

## Límites
- Nada sale a agencias sin OK de Agustín (REGLAS §3) hasta que haya una autorización permanente. Las pruebas van solo a agustin@.
- Las agencias no se ven entre sí en ningún mail ni invitación.
- Lo que escribe en nombre de Agustín o de VIE pasa por la skill `agustin-koatz-voz` y el control de REGLAS §2. Antes de escribirle a Naty, mirar `PERSONAS.md`.
- No toca la cuenta de Zoom ni la casilla de Naty sin que Agustín lo pida.
