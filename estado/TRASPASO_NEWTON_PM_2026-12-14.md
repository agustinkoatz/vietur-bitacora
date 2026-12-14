# Traspaso NEWTON PM · 14/12/2026 (renovación de sesión)

Lo de siempre está en dominios/NEWTON_PM.md y en prompts/. Esto es lo que no está escrito en otro lado.

## Tareas (las recrea ORQ en la sesión nueva, con los prompts de prompts/)
- Resumen semanal, viernes 17:30 ART. Copia en prompts/trig_016aycM1ajNRYeRc9SQyrvBU_newton_semanal.md, que también tiene las plantillas HTML y el ejemplo para Alberto.
- Envío a Alberto, viernes 18:30 ART. Copia en prompts/trig_01QgcieEgA7bALfzSVqeLh5e_newton_alberto_1830.md.
- Menciones en Trello, L-V 10:41 ART. Copia en prompts/trig_01QnYAGCrY9zKW3Zhan6fAcJ_newton_menciones.md.
- Los tres prompts nombran sus propios ids en las rutas de prompts/. Si cambian los ids, renombrar las copias.

## Última corrida
- Viernes 11/12: el resumen salió a Agustín a las 17:50. A Alberto salió a las 18:33, sin veto. La semana quedó en el Doc. Los latidos están ok.
- El archivo del borrador del 11/12 se borró porque ya se envió. El viernes la tarea crea el nuevo.

## Doc de historial (1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w)
- estado/newton/doc-fin.json guarda proximo_at=27349 y el revisionId de la última escritura, del 11/12. Está "verificado": true. El 11/12 el índice predicho coincidió con el real.
- respaldos/newton/html2docs.py imprime proximo_at. El script descuenta los tabs que borra createParagraphBullets.
- Si alguien edita el Doc a mano, requiredRevisionId falla. En ese caso se hace un solo read_doc y se toman endIndex-1 y la revisión real. El Doc entero ya pesa unos 230 KB en JSON.

## Menciones en Trello
- Las ya avisadas están en estado/newton/menciones-avisadas.md. Sudameria y Reservas TKT se dan por resueltas: Agustín las contestó por WhatsApp (decisiones/2026-12-10_1100_newton-pm.md).
- La de Digital Ocean del 09/12 no se avisa, porque Agustín ya está al tanto.
- Agustín no comenta en Trello. Las preguntas de Eduardo que lo mencionan seguido son copias ("@agustin…" en novedades) y no cuentan.

## Pendientes de Agustín que quedaron en el resumen del 11/12 (no son preguntas de NEWTON PM)
- Digital Ocean: migrar ya el entorno dev de Vietur (USD 48/mes) o hacerlo junto con la web nueva. Nico recomienda hacerlo junto con la web nueva. Eduardo se lo iba a consultar.
- Sudameria: el 10/12 Eduardo escribió en Trello "sin acceso por ahora". El 11/12 Nico armó el acceso de prueba con reservas habilitadas. Se le pidió a Agustín que confirme.
- Special Tours, noche pre-tour: no llega al sistema de Special. Tarjeta nueva en PRIORIDAD.
- Trabados: VPT 101 omitidos (espera a Producto desde 12/11) y ADMIN - Performance (espera a Gustavo desde 03/12).

## NEWTON PROV
- estado/newton-prov/novedades-2026-11.md: 5 ítems, con ONVIA como nuevo proveedor (punto 5). Ya se le avisó a NEWTON PROV.
- estado/newton-prov/mejoras-tecnicas-2026-10-11.md: borrador que pidió Alberto. Antes de usarlo hay 4 puntos para validar con Eduardo: el "3 veces" se midió en preprod, el dato de 7.700 circuitos, el uso de "optimizamos" en vez de "nueva tecnología", y que "reducción de tiempos" choca con el criterio de no decir que era lento. Sin respuesta de Agustín todavía.

## Otros
- Mails puntuales a nombre de Agustín: los hace GMAIL. El id vigente está en estado/sesiones.json.
- El 09/12 Agustín pidió y aprobó el mail a Diego por DigitalOcean (rol Member), y salió ese día. Diego ya le dio el rol a Nico el 10/12.
