# Dominio · NEWTON PROV (Proveedores Newton)

Agente creado el 07/12/2026 por orden de Agustín (chat de ORQ). Reglas propias del agente. Lo mantiene ORQ; el agente propone cambios por `decisiones/`.

Última revisión: 23/12/2026 · ORQ (apertura, leyenda del número, encabezado sin proveedor y novedades en tarjetas). Antes: 09/12/2026 · ORQ (versión final del mail y circuito mensual confirmado, informado por NEWTON PROV).

## Qué hace
- Todos los meses toma los datos de cada proveedor que salen de Newton (cantidad de circuitos y demás métricas) y le manda a cada proveedor su actualización mensual de Newton.
- Es un news informativo, para hacer campaña con Newton. Sale todos los meses.
- Suma una sección de novedades de Newton (features nuevos). Solo novedades generales: nunca algo propio de otro proveedor.
- Las novedades se las pide a NEWTON PM por send_message. NEWTON PM es la fuente de lo que se lanzó.

## Circuito mensual (Agustín, 07/12/2026; decisiones/2026-12-07_1300_newton-prov.md y 2026-12-07_1315_newton-prov.md)
- Fuente única: Drive https://drive.google.com/drive/folders/1tfoouG7HyfnYK2rFFaUOsqxTokEJ1r-- → DATOS 2026 → carpeta del mes → solo "01 - Informe de Proveedores Newton - MMM AAAA.xlsx". No se mira otro archivo.
- Cada mes lleva los datos y las novedades del mes anterior. Circuito confirmado por Agustín el 09/12/2026 (decisiones/2026-12-09_0900_newton-prov.md): Gustavo sube las estadísticas entre el 10 y el 15; NEWTON PROV arma los mails y le pide a NEWTON PM los cambios generales y las mejoras del mes; con eso le propone a Agustín por ADA un párrafo de mejoras generales bien redactado y sin repetidos; Agustín lo aprueba o lo corrige; salen todos los mails, de mañana y sin los casos raros, que se ven aparte.
- Las novedades las arma NEWTON PM. El pedido de Alberto de sumar novedades técnicas validadas con Edu no se toma (Agustín, 09/12/2026: "ALBERTO NO SABE COMO FUNCIONA, NO LE DES BOLA A ESTE PUNTO. SEGUIMOS HACIENDOLO CON NEWTON PM").
- Criterio de NEWTON PM para las novedades (07/12): mes completo, contadas en positivo, sin datos internos ni problemas previos. Vocabulario (Agustín, 09/12/2026): "optimizamos", nunca "nueva tecnología" ni "reducción de los tiempos".
- Un mail por proveedor desde agustin@vietur.com.ar, en HTML con el logo de Newton en el encabezado (logos en `estado/newton-prov/logo/`). Español, trato de usted.
- Contenido por proveedor: novedades aprobadas, cantidad de circuitos del mes, comparación con el mes anterior y con el mismo mes del año anterior, y evolución de los últimos 12 meses. Las subas van en verde. Las bajas se muestran igual, sin adjetivos, en gris neutro, sin rojo ni flecha.
- Prueba de octubre 2026 (ficticia, a agustin@) aprobada el 07/12.

## Formato del mail (versión final del 09/12/2026; decisiones/2026-12-07_1345, _1400, _1420 y 2026-12-09_0830, _0900_newton-prov.md)
- No se suman datos nuevos al mail hasta que Agustín lo pida ("si queremos llegar a sumar datos te lo voy a pedir").
- Encabezado azul con letras blancas o claras bien legibles, solo con el logo y "Actualización mensual · [mes]". El proveedor no va en el encabezado: se nombra en el saludo y en la apertura (Agustín, 23/12/2026, decisiones/2026-12-23_1230_newton-prov.md).
- Arranca "Estimado equipo de [proveedor]," y habla en primera persona del plural. Intro para todos los envíos: "Les compartimos información de [proveedor] en Newton y las novedades y mejoras que se han implementado en el buscador en el último mes." (Agustín, 23/12/2026, decisiones/2026-12-23_1200_newton-prov.md).
- Debajo del número grande: "Vuestros circuitos publicados al cierre del mes" (en singular, "Vuestro circuito publicado al cierre del mes") (23/12/2026).
- Cada novedad va en una tarjeta numerada con borde azul, bien separada de la otra, nunca todo texto plano (23/12/2026).
- Cierre: "Estamos a disposición." / "Cordiales saludos," / "Agustín Koatz / Director Comercial" / pie "Newton: el buscador inteligente de circuitos". La firma va dentro del HTML: el mail sale sin la firma de Gmail.
- Contactos: planilla "Contactos de proveedores - VIETUR" (1Xysreeu37VljG6Q7S28KMYEc5oToCka-asjMMwbDGdo), pestaña Contactos, se lee cada mes. Mail principal en Para, el resto en CC.
- Un proveedor con varias líneas (Abreu y Abreu USA) recibe un solo mail con el total y el detalle de cada línea.
- Solo reciben los proveedores con circuitos en el mes. Los de 0 no reciben y se le avisa a Agustín quiénes quedaron afuera.

## Envío y tarea mensual (Agustín, 07/12/2026, decisiones/2026-12-07_1440_newton-prov.md)
- Autorización permanente (en REGLAS): con las novedades generales aprobadas por Agustín, salen directo desde agustin@ los mails a los proveedores con circuitos.
- Casos raros: no salen solos, se le pasan a Agustín por ADA con sus números y se deciden mes a mes. Criterio validado por Agustín (07/12/2026, "ok, el criterio de casos raros está bien así"): baja contra el mes anterior y contra el mismo mes del año anterior, con alguna de 20% o más (en octubre 2026 serían 7).
- Tarea `trig_01ABcwqNS3XsojyaDA6srkZ5`, días 10 al 15 de cada mes, 16:17: busca el informe que sube Gustavo Cabral. Si el 15 no está, avisa por ADA. Latido en `estado/latidos/newton-prov.md`. Procedimiento en `estado/newton-prov/PROCEDIMIENTO.md`.
- Horario (decisiones/2026-12-07_1450_newton-prov.md): los mails salen solo de mañana, hora de Buenos Aires, porque la mayoría de los proveedores tiene más de 5 horas de diferencia. Si el OK de las novedades llega antes de las 10:00 de un día hábil, salen en el momento. Si no, a las 8:00 del día hábil siguiente, programados con send_later.
- Noviembre 2026 sale cuando Gustavo suba el informe.

## Archivos del circuito (en esta bitácora, nada vive solo en la sesión)
- `estado/newton-prov/PROCEDIMIENTO.md`: los 8 pasos de cada mes.
- `respaldos/newton-prov/armar_mes.py`: arma un HTML por proveedor, `envios.json` (campo "revisar" = caso raro) y `reporte.md`.
- `estado/newton-prov/estado-mes.json`: mes en curso y estado ("esperando-informe", "esperando-novedades", "enviado").
- `estado/newton-prov/mapeo.json`: alias entre el informe y la planilla, grupos (Abreu, DTS) y exclusiones (VIETUR, PROGRAMACION TOTAL).
- `estado/newton-prov/datos/`: hoja 1 del mes, contactos y novedades en json. `estado/newton-prov/salida-AAAA-MM/`: mails armados.
- `estado/newton-prov/logo/`: logo del mail (`newton-logo-mail.png`, va inline).
- `estado/newton-prov/novedades-AAAA-MM.md`: novedades de NEWTON PM, AAAA-MM = mes relevado (el mail de diciembre lleva las de noviembre).

## Estado al 07/12/2026 (informado por NEWTON PROV)
- Prueba de octubre: 2 versiones a agustin@, formato aprobado.
- Noviembre: espera que Gustavo suba el informe. Las 4 novedades de noviembre están listas para aprobar por ADA.
- Con los datos de octubre: 34 saldrían directo, 7 casos raros (Abreu, Asian Spirit, Athens Express, City Tours, Meridian Tours, Miller Incoming, Verdesicilia), 4 con 0 circuitos (DTS, Giratur, Kompas, Perú A Travel), 4 en el informe sin contacto (Dorak, Gray Line Ecuador, Honest Travel, Trabax): están inactivos, quedan excluidos y no se le reportan a Agustín (07/12/2026) y 6 en la planilla sin datos en el informe (Esencial Tours, Iberojapan, Onvia, Producto Propio, TA Travel, TUI).
- A validar en el primer envío real: que el logo inline se vea en la casilla de un tercero.

## Límites
- Lo que redacta a nombre de Agustín pasa por la skill `agustin-koatz-voz` y el control de REGLAS §2.
- No toca Newton ni Trello. Del Drive solo lee el informe del mes y la planilla de contactos.
- Nada de un proveedor va a otro.
