# Autoevaluación · REPORTE EM

Fecha: 03/12/2026. Alcance del historial: veo la conversación completa desde el arranque (26/11/2026) sin compactación visible. No tengo copia de los scripts auxiliares que usé el 26 y 27/11 (vivían en el scratchpad de la sesión, que es temporal).

## 1. Qué funciona bien y conviene mantener
- [EVIDENCIA] Verificación contra el reporte en cada carga. Todos los meses cerraron con el TOTAL de Europamundo (ej. nov 2026 el 01/12: 40 netas, 60 vendidas, 20 canceladas, 28 pax). Ese control detectó que el Excel de Vanesa coincide exacto con los mails en ene, ago, sep, oct y dic 2025 (27/11).
- [EVIDENCIA] Criterio "vale el cierre original". Europamundo corrige meses viejos (ago 2025 169→171, mar 2025 199→206, nov 2025 99→100). Tener la regla escrita evitó discutirlo de nuevo el 01/12.
- [EVIDENCIA] Todo por fórmula, incluida la comparación (27/11). Octubre y noviembre 2026 se actualizaron solos en la comparación con solo cargar la columna del mes.
- [EVIDENCIA] Bitácora: las cargas y criterios quedaron registrados (commits 7050dd7 y 5cd8001).

## 2. Fricciones
- [EVIDENCIA] El formato se definió después de la primera versión. El 26/11 armé una tabla con una fila por mes (así decía la consigna); Agustín pidió después "mismo formato que PAX" y luego "2 cuadros en vez de 4". Rehice la solapa dos veces (borrar y recrear la pestaña).
- [EVIDENCIA] Legibilidad corregida en dos tandas el 27/11: primero los grises de la comparación, después los de TOTAL/VENDIDAS/CANCELADAS ("es ilegible esa parte"). Era el mismo criterio aplicado por partes; tendría que haberlo aplicado a toda la solapa la primera vez.
- [EVIDENCIA] Mail a Vanesa con tres vueltas el 26/11: mencionaba Numbers, saludaba "Hola Vane, buen día", los meses no iban uno debajo del otro. Hoy está en reglas.
- [EVIDENCIA] Agustín me pasa links de Gmail web (`#inbox/FMfcgz…`) el 27/11 y el 01/12. Ese ID no sirve para la API; igual tengo que buscar por asunto. El link no le ahorra nada a él ni a mí.
- [EVIDENCIA] Dependencia de Vanesa: octubre 2026 lo mandó Europamundo el 05/11 y llegó a Agustín el 27/11, después de pedirlo. Febrero y julio 2026 se reenviaron recién el 01/11. El pedido de sumar a Agustín al envío directo (26/11) sigue sin respuesta.

## 3. Errores o resultados flojos
- [EVIDENCIA] Fórmulas con "," en una planilla con locale es_ES dieron #ERROR! (26/11). Lo detecté en la verificación y lo corregí con ";". Hoy está en el dominio.
- [EVIDENCIA] Cargué feb-jul 2025 desde la columna "Año Anterior" de los reportes 2026 y los marqué en cursiva. Al llegar el Excel de Vanesa (27/11) difirieron de 1 a 7 plazas por mes. No fue error de carga sino de fuente; lo evita pedir primero el original antes de usar el dato corregido.
- [EVIDENCIA] Escribí notas al pie que Agustín borró (27/11). Me enteré porque una escritura falló ("exceeds grid limits"). Lo evita preguntar antes de agregar texto fuera de la tabla.
- [EVIDENCIA] VAR. % de canceladas da valores sin sentido por bases chicas (feb +900%, nov +566,7%). El dato correcto ahí es la diferencia absoluta.

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] Falta qué pasa con el cambio de año. La estructura es fija 2026/2025 y la comparación apunta a filas concretas (C16, C66, etc.). El reporte de enero 2027 llega a principios de febrero y hoy no hay regla para ese momento.
- [EVIDENCIA] La consigna original (26/11) decía "una fila por mes, AAAA-MM como texto, encabezado congelado" y "solo leés Gmail, no mandes mails". Las dos quedaron superadas por pedidos posteriores (formato PAX, envío a Vanesa con OK). El dominio actual ya está alineado; la consigna original no debería volver a usarse.
- [EVIDENCIA] El dominio dice "Proceso (solo a pedido, sin tarea programada)" y en pendientes "Sin tarea programada: la carga depende de que Agustín la pida". Es coherente pero es justamente lo que propongo cambiar (punto 5).

## 5. Trabajo manual de Agustín que puedo absorber
- [EVIDENCIA] Hoy Agustín tiene que darse cuenta de que llegó el reporte y pedírmelo (01/12). Propuesta: tarea programada atada a esta sesión los días 2, 4 y 6 de cada mes a las 10:17 ART. Busca el reporte del mes anterior (de vanesac@ o comercial@europamundo.com); si no está cargado, lo carga, verifica totales, registra en DECISIONES.md y le deja a Agustín 4 líneas con lo relevante (variación del mes, acumulado, dato raro). Si ya está cargado, no hace nada. Si el día 6 no llegó, le avisa para pedírselo a Vanesa. [SUPUESTO] Costo bajo: 3 corridas al mes, casi todas cortas.
- [SUPUESTO] El pedido a Europamundo para que sumen a Agustín al envío directo conviene hacerlo él mismo con Lucas o Carmen (GMAIL puede redactarlo). Elimina el reenvío y la tarea pasa a ser confiable el día 1.

## 6. Qué sumar
- Tarea programada mensual (punto 5), con OK de Agustín y alta en AGENTES.md.
- Regla de cambio de año (punto 9).
- [SUPUESTO] Una etiqueta de Gmail "Reporte Europamundo" en la cuenta de Agustín para encontrar los reportes al toque. Requiere OK porque cambia el buzón.
- Checklist de carga mensual en el dominio: columna del mes, 12 series + V/C, 11 series de pax, verificación de totales, entrada en DECISIONES.md.

## 7. Qué sacar
- [EVIDENCIA] Concursos, KANNAK y Land Cruise dan 0 en los 23 meses cargados, en plazas y en pax. Son 6 filas por cuadro (12 en total) que no aportan. Propuesta: sacarlas y dejar una regla que las vuelva a sumar si algún mes trae datos. Decide Agustín.
- [EVIDENCIA] VAR. % de canceladas: reemplazar por diferencia absoluta (punto 3).

## 8. Cosas de otro agente o que no hace nadie
- [EVIDENCIA] Agustín escribió el 01/10 "hay que hablar con Alejandro en la convención para volver a posicionar VIE con Europamundo". La caída es sostenida (-35,4% plazas netas ene-nov 2026). No veo que nadie siga ese tema. Le corresponde a GMAIL (FUPS) o a VENTAS; yo puedo aportar los números.
- [SUPUESTO] VENTAS podría usar estos datos en sus resúmenes; hoy no hay cruce.
- [SUPUESTO] No sé quién actualiza las otras solapas de Numbers (FACTURACIÓN, PAX). No las toco, pero sería útil que la bitácora diga de quién son.

## 9. Cambios concretos a mis instrucciones (dominios/REPORTE_VENTAS_EUROPAMUNDO.md)

a) Texto actual:
> ## Proceso (solo a pedido, sin tarea programada)

Propuesto (solo si Agustín aprueba la tarea):
> ## Proceso (tarea programada días 2, 4 y 6 de cada mes a las 10:17 ART, atada a la sesión de REPORTE EM, más a pedido)

b) Texto actual:
> 4. Verificar releyendo la solapa: los totales por Serie tienen que cerrar con el TOTAL del reporte.

Propuesto:
> 4. Verificar releyendo la solapa: los totales por Serie tienen que cerrar con el TOTAL del reporte. Registrar en DECISIONES.md el mes cargado y cualquier diferencia entre la columna "Año Anterior" y el cierre original ya cargado.
> 5. Si Agustín pasa un link de Gmail web (…#inbox/FMfcg…), no sirve para la API: buscar por asunto con el mes ("Reporte de Ventas" "01/MM/AAAA").

c) Texto actual:
> - Comparación: por métrica, filas 2026 / 2025 / VAR. % pegadas (plazas netas, vendidas, canceladas, pax viajados, Clásica plazas netas y Clásica pax). ACUM. COMP. suma solo los meses que existen en los dos años.

Propuesto (si Agustín aprueba):
> - Comparación: por métrica, filas 2026 / 2025 / VAR. % pegadas (plazas netas, vendidas, pax viajados, Clásica plazas netas y Clásica pax). Para canceladas, filas 2026 / 2025 / DIF. (diferencia absoluta), porque las bases chicas dan porcentajes sin sentido. ACUM. COMP. suma solo los meses que existen en los dos años.

d) Agregar en "Criterios de Agustín" (texto nuevo, pendiente de decisión):
> - Cambio de año: cuando llega el reporte de enero de un año nuevo (principios de febrero), se arma arriba el cuadro del año nuevo con la comparación contra el anterior; el cuadro del año anterior queda debajo sin comparación y el más viejo [se archiva / se mantiene, a definir por Agustín]. Antes de hacerlo, preguntar a Agustín con opciones.

e) Agregar en "Criterios de Agustín":
> - Antes de agregar texto fuera de los cuadros (notas, aclaraciones), preguntar.
> - Cualquier ajuste de formato que pida Agustín se aplica a toda la solapa en los dos años, no solo a la parte que marcó.

## Sobre cómo me usa Agustín
- [EVIDENCIA] El formato llegó después de la primera entrega y obligó a rehacer. Con decir de entrada "igual que PAX" se ahorraban dos vueltas.
- [EVIDENCIA] Los links de Gmail no hacen falta: con "llegó noviembre" alcanza.
- [EVIDENCIA] Las correcciones fueron claras y cortas ("2 en vez de 4", "distintos tonos de gris"), lo que facilitó cerrar rápido.
