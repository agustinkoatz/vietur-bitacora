# Traspaso REPORTE EM · 18/12/2026

Sesión vieja: session_01Pa7M7iN7GeaRqEvm1b6nBL (activa desde el 26/11/2026). Las reglas y el proceso completo están en `dominios/REPORTE_VENTAS_EUROPAMUNDO.md`. Acá queda lo que no está escrito en otro lado.

## Estado de la carga
- Solapa VENTA EUROPAMUNDO de Numbers (`1SMn0HxPXJbPnh9jfFzmwfnXF1hQ5AnGC1olis3M7yIs`, sheetId 905120001) con datos completos de **ene-2025 a nov-2026**.
- Noviembre 2026 se cargó el 01/12, a pedido de Agustín en el chat de esta sesión: 40 plazas netas, 60 vendidas, 20 canceladas y 28 pax viajados. Totales verificados contra el reporte. En ese reporte, nov 2025 aparece con 100 netas, pero se mantuvo el 99 del cierre original.
- Esa carga no quedó registrada en `DECISIONES.md` ni en `decisiones/`: este traspaso es su registro. Nada a medio hacer. No hay mails pendientes ni preguntas abiertas a Agustín.

## Estructura actual de la solapa (después del cambio 21, 03/12)
- Cuadro 2026, B2:O44:
  - fila 2 encabezado; fila 3 subencabezado de plazas;
  - filas 4 a 12, series de plazas netas: Asia / Oceanía, Clásica, Global Market, Más Incluído, México / Caribe, Oriente Medio / África, Turista, USA / Canadá, Carta de Viajes;
  - fila 13 TOTAL PLAZAS (NETO); fila 14 VENDIDAS; fila 15 CANCELADAS;
  - fila 16 subencabezado de pax; filas 17 a 24, series de pax (las mismas, sin Carta de Viajes); fila 25 TOTAL PAX VIAJADOS;
  - fila 26 subencabezado de la comparación; filas 27 a 44, comparación en grupos de 3 filas (2026 / 2025 / VAR. %). Las canceladas van en las filas 33 a 35 y usan DIF. en lugar de VAR. %.
- Cuadro 2025, B46:O70, con la misma estructura y sin comparación.
- Columnas C a N son enero a diciembre; O es TOTAL. Para cargar un mes se escribe solo su columna:
  - 2026: filas 4 a 12 (plazas netas por serie), 14 y 15 (vendidas y canceladas), 17 a 24 (pax por serie);
  - 2025: las mismas posiciones más 44 filas.
  - Las filas 13, 25 y la comparación son fórmulas; no se tocan.

## Trampas conocidas
- Locale es_ES: las fórmulas se escriben con ";" como separador. Con "," dan #ERROR!.
- Un link de Gmail web (…#inbox/FMfcg…) no sirve para la API: hay que buscar por asunto con el mes.
- Europamundo corrige meses viejos en la columna "Año Anterior" (de 1 a 7 plazas). Siempre vale el cierre original ya cargado.
- Concursos, KANNAK y Land Cruise no se muestran. Si algún mes traen datos distintos de 0, avisar a Agustín antes de agregarlas.

## Pendientes
- **Diciembre 2026:** llega entre el 1 y el 5 de enero. Lo detecta CASILLA y avisa. Al cargar: verificar totales, archivo nuevo en `decisiones/`, aviso a Agustín por ADA y aviso de carga lista a CASILLA.
- **Cambio de año (antes de principios de febrero 2027, cuando llegue el reporte de enero 2027):** la solapa está armada fija para 2026 contra 2025 y no hay regla para el año nuevo. Hay que preguntarle a Agustín con opciones (por ejemplo, cuadro 2027 arriba con comparación contra 2026, y qué hacer con 2025: archivar o dejar debajo) antes de tocar la estructura.
- **Envío directo:** el 26/11 se le pidió a Vanesa que Europamundo sume a Agustín al envío directo del reporte. Sigue sin respuesta. Si hace falta insistir, lo hace GMAIL; REPORTE EM le pasa el contexto.
- **Dominio:** el paso 1 de `dominios/REPORTE_VENTAS_EUROPAMUNDO.md` todavía dice "GMAIL lo detecta y avisa a REPORTE EM". Lo correcto es que lo detecta CASILLA. Lo corrige ORQ (REPORTE EM no edita dominios).
