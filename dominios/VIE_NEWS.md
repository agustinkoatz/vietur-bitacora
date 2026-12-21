# Dominio · VIE NEWS

Corre por evento: el procedimiento está en `estado/fase2-textos/VIE_NEWS_por_evento.md`. Acá va el criterio.

Última revisión: 21/12/2026 · ORQ (formato de la devolución a Producto). Antes: 11/12/2026 · ORQ (los textos los pasa CASILLA).

- La tarea dispara en la misma sesión, sin crear una sesión nueva en cada disparo (Agustín no quiere que se acumulen sesiones).
- Criterio de Agustín, deducido del análisis de prueba del 23/11 y **pendiente de confirmar** con él:
  - Titulares concretos, con el dato o la oferta adelante ("USD 150 OFF EN SPECIAL TOURS"). Nada de genéricos tipo "VIE SALE X".
  - Exactitud en fechas, horarios y condiciones (vigencia, "nuevas reservas", base doble o single).
  - Tono B2B: se le habla a la agencia y a su beneficio.
  - No prometer lo que todavía no está (por ejemplo, proveedores no integrados en Newton).
  - Europamundo es el proveedor prioritario: tiene que aparecer cuando hay novedad comercial.
- Los textos llegan de producto@, producto1@ o producto2@vietur.com.ar (Dámaris Barzante ya no está en VIETUR desde el 27/11/2026). Por ahora los mandan Cinthia Sznaider o Lara Fernández Ayoroa, de Producto; todavía no hay reemplazo de Dámaris. Cinthia los aprueba y define los cambios finales.
- Las respuestas cortas de quien manda los textos en el hilo ("Perfecto", "Gracias", envío de imágenes) no son una edición nueva: se etiquetan "VIE NEWS-revisado" sin análisis.

## Devolución a Producto (Agustín, 21/12/2026, regla; decisiones/2026-12-21_1330_orq.md)
- Dos o tres puntos como máximo, una línea cada uno, solo lo que cambia la venta: primero los títulos con gancho comercial, después un dato que falta o está mal. Sin apartes sobre otras piezas.
- Saludo "Hola Lara" cuando manda ella, aunque Cinthia vaya en copia; "Hola" a secas cuando manda Cinthia.
- Cuotas sin interés y "garantizada" no se marcan, salvo que el dato sea claramente falso.
- Modelo real (10/12): "Hola Lara / Lo único: / Titulo 1 pondría ULTIMOS LUGARES / Titulo 4 pondría TARIFAS CONGELADAS / Resto OK. / Gracias".

## Revisión del 03/12/2026 (Agustín)
- Corte el 18/12/2026: si desde el 03/12 no hubo ningún análisis con cambios recomendados, se pausa la tarea; si aportó, sigue. El control lo programa VIE NEWS en su sesión.
- El mensaje para quien mandó los textos se redacta con la skill `agustin-koatz-voz` y el saludo de `PERSONAS.md`, sin apodos que Agustín no use.
- Decidido que no: corrida extra los lunes.

## Telegram (desde 03/12/2026, informado por VIE NEWS)
- Los avisos (revisión lista, borrador listo para Producto) salen por ADA.

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.
- Corre por evento: CASILLA (desde el 11/12/2026; antes GMAIL) le pasa los textos de Producto por send_message. Lee 2 a 3 semanas; si no hay cambios, entrega de una línea; deja el borrador de respuesta a Producto en Gmail y avisa por ADA, nunca envía (Agustín, 09/12/2026). Procedimiento en estado/fase2-textos/VIE_NEWS_por_evento.md. Avisa por ADA.
