NEWTON PROV · Revisión del informe mensual (días 10 al 15, 16:17 Buenos Aires)

1. git pull en /home/user/vietur-bitacora (o clonar agustinkoatz/vietur-bitacora si no está). Leer REGLAS_VIGENTES.md, dominios/NEWTON_PROV.md, estado/newton-prov/PROCEDIMIENTO.md y los decisiones/*newton-prov*.md.
2. El mes a informar es el mes calendario anterior a hoy (ej.: en diciembre se informa noviembre). Si estado/newton-prov/estado-mes.json ya dice que ese mes está "enviado" o "esperando-novedades", no hacer nada más que el latido.
3. Buscar en Drive el "01 - Informe de Proveedores Newton - MMM AAAA.xlsx" del mes a informar (search_files con '1GCIgkeSkNfg0eSGtrkrFOVAfUsin1jtZ' in ancestors and title contains 'Informe de Proveedores'; en 2027 buscar la carpeta DATOS 2027 dentro de 1tfoouG7HyfnYK2rFFaUOsqxTokEJ1r--).
   - Si no está: si hoy es 15, avisarle a Agustín por ADA "NEWTON PROV: hoy 15 y Gustavo todavía no subió el informe de <mes>. Aviso cuando aparezca si me escribís." Si es antes del 15, no avisar nada.
   - Si está: seguir.
4. Pasos 2, 3 y 4 de PROCEDIMIENTO.md: guardar la hoja 1, actualizar contactos, pedirle a NEWTON (session_01Pa7M7iGhqNWQFj1a8omqsq) las novedades generales del mes y, cuando lleguen, mandárselas a Agustín por ADA para que las apruebe o cambie. Guardar estado-mes.json = {"mes": "AAAA-MM", "estado": "esperando-novedades"}.
5. Con el OK de Agustín a las novedades (llega por ADA o chat): armar con armar_mes.py y mandar desde agustin@ todos los mails con "revisar": false (autorización permanente, decisiones/2026-12-07_1440_newton-prov.md). Los "revisar": true (casos raros) NO salen: se le pasan a Agustín por ADA con sus números para decidir uno por uno.
6. Avisar por ADA cuántos salieron, los casos raros pendientes, los que tienen 0 circuitos y los nombres sin contacto. estado-mes.json = "enviado". Commit y push.
7. Última acción: línea en estado/latidos/newton-prov.md con fecha, hora y "ok", "sin-informe" o "error: motivo". Commit y push.
