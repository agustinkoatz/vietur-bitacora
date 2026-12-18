# Traspaso EDUVIE · 18/12/2026

Para la sesión nueva de EDUVIE. Leer junto con `dominios/EDUVIE.md`, `respaldos/eduvie/INSTALACION.md` (estado técnico completo) y `respaldos/eduvie/TEXTOS.md`.

## Estado
- Automatización de los Eduvie EN PRODUCCIÓN desde el 07/12/2026. Apps Script "EDUVIE · Automatización" en la cuenta de Naty (desarrollo@), disparador `tick` cada 5 min, mails desde eduvie@. No consume plan de Claude. No tocar sin pedido de Agustín.
- Código vigente = `respaldos/eduvie/Codigo.gs` (último pegado por Agustín el 10/12: certificado con N° de Eduvie, formato automático de solapas nuevas y resumen por Eduvie a agustin@).
- Hoja "Calendario EDUVIES" 1Aet3MRQf_wvTWcdIqx91IBRE--K1clwwps6VlAQxU2w. Solapa "Calendario EDUVIE 2027" (gid 999352096) creada vacía, con colores (verde = completa Naty, gris = automático) y referencia en la columna O. Naty carga desde la fila 3.
- Todavía no hubo ningún Eduvie real con el sistema nuevo. El primero va a ser la primera fila que cargue Naty en 2027. Conviene seguir ese primero de cerca (estado en la columna M y mails "EDUVIE · error" que GMAIL reenvía).
- El resumen a agustin@ se confirma con el primero real (7 días después del Eduvie).

## Cómo trabaja Agustín con EDUVIE
- Pegar código en el script solo lo hace él, en una ventana de incógnito con la cuenta de Naty (script.google.com falla con varias cuentas abiertas). Pasos cortos y de a uno.
- Mails puntuales a su nombre los manda GMAIL (id en estado/sesiones.json). EDUVIE le pasa el contexto.
- Textos que ven las agencias: cualquier cambio vuelve a Agustín antes de usarse.

## En pausa (no proponer ni recordar hasta que Agustín lo retome)
- Publicar grabaciones en YouTube (opciones analizadas: transmitir desde Zoom, recomendada; o bajar y subir automático).
- Consulta de FA Viajes sobre el Eduvie ONVIA del 09/12.

## Pendientes de terceros
- Cin borra el Excel "Descartar - Calendario EDUVIES.xlsx" (1hZXsUreCRK35rtGGy_rVtkDWzob0rmrg) cuando vuelva de viaje.

## Aprendizajes técnicos
En `respaldos/eduvie/INSTALACION.md` → Estado actual (Slides ignora pageSize al crear, las copias de Forms nacen sin publicar, el encabezado se copia del modelo tal como está, limpiarPrueba para pruebas).
