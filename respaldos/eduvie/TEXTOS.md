# EDUVIE · Textos que salen a las agencias

Estado: diseño y textos revisados con Agustín el 07/12/2026 en el chat de EDUVIE. La aprobación final es al cerrar la prueba. Salen desde eduvie@vietur.com.ar, remitente "Eduvie VIETUR", firma "Equipo Eduvie | VIETUR". Viven en `Codigo.gs` (funciones `mail*_` y `plantilla_`). Si cambia un texto, vuelve a pasar por Agustín.

Diseño común (`plantilla_`): franja con degradado azul #0B3D91 a celeste #1E9BD7, logo blanco de VIETUR, etiqueta "EDUVIE · ...", título grande. Debajo, saludo, ficha del Eduvie (tema, cuándo, a cargo de, dónde), botón principal, recuadro amarillo "Importante" y pasos numerados cuando corresponde.

| Mail | Asunto | Etiqueta / título | Contenido |
|---|---|---|---|
| Confirmación | Inscripción confirmada · Eduvie {N°} | Inscripción confirmada / Te esperamos en el Eduvie | "Tu lugar quedó reservado. Estos son los datos." Ficha. Botón "Entrar al Zoom". Aviso de invitación al calendario. Qué sigue (recordatorios, palabra clave, encuesta y certificado). "Nos vemos ahí." |
| Recordatorio 24 h | Mañana es el Eduvie · {tema} | Recordatorio / Mañana a las {hora} te esperamos | Ficha. Botón "Entrar al Zoom". "Te sugerimos entrar unos minutos antes para chequear audio y conexión." Importante: anotar la palabra clave. |
| Recordatorio 1 h | En una hora arrancamos · Eduvie {N°} | Empieza en una hora / En una hora arrancamos | Ficha mínima (hoy, hora, disertante). Botón "Entrar al Zoom". Importante: anotar la palabra clave. "Te esperamos." |
| Encuesta | Tu certificado del Eduvie · completá la encuesta | Tu certificado / Gracias por sumarte | Botón "Completar encuesta". Importante: pide la palabra clave. Cómo sigue (encuesta, PDF por mail, fecha de cierre). |
| Certificado | Tu certificado · Eduvie {N°} | Certificado de participación / Acá está tu certificado | PDF adjunto. Agradecimiento por la encuesta. "Te esperamos en el próximo." |
| Clave incorrecta | Revisá la palabra clave · Eduvie {N°} | Revisá tu encuesta / La palabra clave no coincide | Botón "Completar de nuevo". Si participó, completar con la palabra correcta. Si no, "te esperamos en el próximo". |

Aviso interno "Formulario listo · Eduvie {N°} · {tema}" (`mailFormularioListo_`): a Naty y Cinthia (en modo prueba, solo a Agustín). Bloques con link de inscripción para el newsletter, palabra clave destacada, encuesta, planilla de inscriptos y estado del Zoom.

Formulario de inscripción: Nombre, Apellido, Mail, Celular, Agencia, Ciudad. Encuesta: Nombre (como figura en el certificado), Apellido, Mail, Agencia, puntaje 1 a 5, qué fue lo más útil, tema para el próximo, palabra clave.
