# NEWTON PROV · procedimiento mensual

Reglas: decisiones/2026-12-07_1300, _1315, _1345 y _1400_newton-prov.md y dominios/NEWTON_PROV.md.

1. **Disparador.** Gustavo Cabral sube "01 - Informe de Proveedores Newton - MMM AAAA.xlsx" a Drive, en la carpeta 1tfoouG7HyfnYK2rFFaUOsqxTokEJ1r-- → DATOS AAAA → carpeta del mes. Se busca con search_files: `'1GCIgkeSkNfg0eSGtrkrFOVAfUsin1jtZ' in ancestors and title contains 'Informe de Proveedores'`. La carpeta DATOS 2026 es 1GCIgkeSkNfg0eSGtrkrFOVAfUsin1jtZ; en 2027 hay que buscar la carpeta DATOS 2027.
2. **Datos.** Con read_file_content del archivo, se copia la hoja 1 (desde "1 ,,Cantidad de programación" hasta "PROGRAMACION TOTAL…") en `estado/newton-prov/datos/AAAA-MM_hoja1.txt`.
3. **Contactos.** Se lee la planilla 1Xysreeu37VljG6Q7S28KMYEc5oToCka-asjMMwbDGdo (Contactos!A5:G) y se actualiza `datos/contactos.tsv` con proveedor, mail principal y otros mails. Si aparece un nombre nuevo en el informe que no matchea, se suma a `mapeo.json` (alias o grupo).
4. **Novedades y mejoras.** Se le piden a NEWTON PM (session_01Pa7M7iGhqNWQFj1a8omqsq) los cambios generales y las mejoras del mes informado. Con eso se arma un texto de mejoras generales bien redactado, sin repetidos, con el formato de la versión final (título y texto por mejora, decisiones/2026-12-09_0830 y _0900_newton-prov.md). Se le propone a Agustín por ADA y se espera su ok o sus cambios. Después se guarda en `datos/novedades-AAAA-MM.json`.
5. **Armado.** `python3 respaldos/newton-prov/armar_mes.py datos/AAAA-MM_hoja1.txt datos/contactos.tsv mapeo.json datos/novedades-AAAA-MM.json salida-AAAA-MM` (desde estado/newton-prov). Revisar el reporte.md con los que no tienen circuitos, los que no tienen contacto y los nombres sin cruzar.
6. **Horario.** Los mails salen solo a la mañana. Con el ok de las novedades antes de las 10:00 de un día hábil, salen en el momento. Si no, se programa con send_later para las 8:00 del siguiente día hábil (sin sábados, domingos ni feriados de SISTEMA.md). Decisión: decisiones/2026-12-07_1450_newton-prov.md.
7. **Envío.** Un send_message de Gmail por proveedor de envios.json. Para va en Para, cc en CC, con htmlBody, body = texto, includeSignature=false y el logo `logo/newton-logo-mail.png` (240 px, 5 KB) como adjunto inline (cid:att0). Con las novedades aprobadas salen directo los que tienen "revisar": false (autorización permanente, decisiones/2026-12-07_1440_newton-prov.md). Los casos raros ("revisar": true) se le pasan a Agustín por ADA y salen solo con su ok, uno por uno.
8. **Cierre.** Se le avisa a Agustín por ADA cuántos se mandaron, quiénes quedaron afuera y por qué. Se registra en decisiones/ si hubo cambios y se hace commit y push.

Tarea programada: trig_01ABcwqNS3XsojyaDA6srkZ5, días 10 al 15 a las 16:17 (Buenos Aires), en esta sesión. Prompt en prompts/newton-prov-revision-mensual.md.

Pendiente tras el primer envío real: borrar estado/newton-prov/salida-2026-10 y datos/novedades-prueba-2026-12-09.json, y avisarle a ORQ que salió (decisiones/2026-12-09_1830_orq.md).
Onvia: proveedor nuevo de circuitos (Agustín, vía NEWTON PM). Ya está en contactos.tsv. Cuando aparezca en el informe, cruza solo por nombre.
