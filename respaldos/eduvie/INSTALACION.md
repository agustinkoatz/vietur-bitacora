# EDUVIE · Instalación en la cuenta de Naty

## Estado actual (07/12/2026)
- Instalado en desarrollo@ (proyecto Apps Script "EDUVIE · Automatización", independiente). Disparador `tick` cada 5 minutos.
- **Modo PRODUCCION** desde el 07/12/2026, después de la prueba aprobada por Agustín (decisiones/2026-12-07_1935_eduvie.md). Prueba limpiada con `limpiarPrueba()`.
- Carpeta base "EDUVIE · Automatización" (1GCAlDZ76H9p7j6iIJ5_h3uuqSRySnsPP), compartida con agustin@ como editor. Modelos: inscripción 1CBFMLwzPEt0t9E4V9EhIz2uzlmroHrQ8fIqaGBg6Clw, encuesta 1dpSA69Q5qDJ7_we2NS0pKbaixN0vjJtYLQEGrRW1m0c (con encabezado y color VIE). Plantilla del certificado con N° de Eduvie 1y_-afV9K43MQ3E6-LsB0DvVCXVeqkxmf4fyb0lkvt5Y (CFG.TPL_CERT_ID, desde el 09/12/2026).
- Propiedades del script: MODO, FOLDER_ID, TPL_INSC, TPL_ENC, TPL_CERT, PRUEBA_MAILS (casilla personal de Agustín para pruebas) y un estado `EDU|...` por Eduvie.
- Aprendizajes: script.google.com falla con varias cuentas abiertas (usar incógnito); la API de Slides ignora el tamaño de página al crear (por eso la plantilla viene de un .pptx); las copias de un formulario nacen sin publicar y hay que publicarlas antes de configurarlas; el encabezado se copia del modelo tal como está al momento de crear el Eduvie.

## Instalación desde cero

Lo hace Agustín entrando a la cuenta de Naty (desarrollo@vietur.com.ar). Lleva unos 10 minutos. Mientras no se apruebe la prueba, el script queda en **modo prueba**: solo procesa filas con "PRUEBA" en la columna Edición y solo manda mails a agustin@vietur.com.ar y a las casillas de la propiedad PRUEBA_MAILS.

1. **Alias.** En Gmail de Naty, Configuración > Ver toda la configuración > Cuentas > "Enviar como". Tiene que figurar eduvie@vietur.com.ar. Si no está, el paso 7 frena con un aviso.
2. **Fondo y plantilla del certificado.** Ya están en la carpeta del Calendario EDUVIES (Naty los puede leer): `EDUVIE - fondo certificado.jpg` (1wBkJzgQ8D7e0wdscAfdYuMY5ffeL1fZn) y "MODELO · Certificado Eduvie con N° (no tocar)" (1y_-afV9K43MQ3E6-LsB0DvVCXVeqkxmf4fyb0lkvt5Y, copia de la convertida de `EDUVIE - plantilla certificado.pptx` más el marcador {{NUM}}). Si se pierden, se vuelven a subir desde esta carpeta del repo.
   Ojo: script.google.com falla con varias cuentas abiertas. Hacer todo en una ventana de incógnito con solo la cuenta de Naty.
3. **Proyecto nuevo.** Entrá a https://script.google.com > Nuevo proyecto. Ponele de nombre "EDUVIE · Automatización".
4. **Manifiesto.** Configuración del proyecto (engranaje) > tildar "Mostrar el archivo de manifiesto appsscript.json en el editor". Volvé al Editor, abrí `appsscript.json` y reemplazá todo por el contenido de `appsscript.json` de esta carpeta.
5. **Código.** Abrí `Código.gs`, borrá lo que tenga y pegá todo `Codigo.gs`. Guardá (Ctrl+S).
6. **Instalar.** Arriba, en el desplegable de funciones, elegí `instalar` y tocá Ejecutar. Te pide permisos: Revisar permisos > cuenta de Naty > Permitir (si aparece "Google no verificó esta app", Configuración avanzada > Ir a EDUVIE).
7. En el "Registro de ejecución" aparecen tres links. Abrí los dos **modelos de formulario** (inscripción y encuesta) y en cada uno tocá el ícono de paleta (Personalizar tema): Encabezado > subir el banner o logo de VIE, y Color > azul VIETUR. Eso define la estética de todos los formularios que se generen.
8. **Certificado de muestra.** Elegí la función `probarCertificado` > Ejecutar. Te llega a agustin@ un certificado de muestra para revisar el diseño.
9. Avisale a EDUVIE. EDUVIE carga la fila de prueba en "Calendario EDUVIE 2026" y seguís la prueba desde tu mail.

## Funciones
- `instalar()`: una sola vez. Crea la carpeta "EDUVIE · Automatización", los dos modelos de formulario, la plantilla del certificado, las columnas J a M de la Hoja y el disparador cada 5 minutos.
- `tick()`: la corre el disparador. No hace falta tocarla.
- `probarCertificado()`: certificado de muestra a agustin@.
- `pasarAProduccion()`: solo después de que Agustín apruebe la prueba. Desde ahí procesa todas las filas nuevas y los mails salen a las agencias.
- `volverAPrueba()`: vuelve al modo prueba.
- Para sumar casillas de prueba: Configuración del proyecto > Propiedades del script > `PRUEBA_MAILS` con mails separados por coma.

## Cómo lo usa Naty
Cuando coordina un Eduvie, carga una fila en la solapa del año ("Calendario EDUVIE 2027"), debajo de la última, sin dejar filas vacías en el medio: Fecha (dd/mm), Hora, Edición (N° 1079), Temática, Disertante y, cuando lo tenga, el Link de Zoom. En hasta 5 minutos el script completa el link del formulario, la planilla de inscriptos, la palabra clave, el link de la encuesta y el texto del certificado (este último lo puede corregir). Le llega un mail con todo. La palabra clave la dice durante el Eduvie.
