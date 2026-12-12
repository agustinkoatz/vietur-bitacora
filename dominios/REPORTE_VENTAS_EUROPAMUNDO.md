# Dominio · Reporte Ventas Europamundo

Carga mensual del reporte de ventas que Europamundo le manda a VIETUR en la solapa VENTA EUROPAMUNDO de la planilla Numbers. IDs en `SISTEMA.md`.

Última revisión: 12/12/2026 · ORQ (relevamiento de fin de semana: correcciones que marcó el agente).

## Proceso (sin tarea programada: lo dispara CASILLA cuando llega el reporte, o Agustín a pedido)
1. CASILLA lo detecta y avisa (su id, en estado/sesiones.json). En Gmail (agustin@vietur.com.ar), buscar "Reporte de Ventas VIETUR (ARGENTINA) del DD/MM/AAAA al DD/MM/AAAA". Lo manda comercial@europamundo.com a Alberto, Vanesa y Carmen Ramírez; Vanesa se lo reenvía a Agustín (lo habitual); Agustín pidió que Europamundo se lo mande directo, así que puede llegar de las dos formas. GMAIL lo detecta y avisa a REPORTE EM con remitente, asunto y mes. Una versión por mes.
2. El reporte viene en el cuerpo del mail. Trae, por Serie (Asia / Oceanía, Clásica, Concursos, Global Market, KANNAK, Land Cruise, Más Incluído, México / Caribe, Oriente Medio / África, Turista, USA / Canadá, Carta de Viajes), plazas vendidas, canceladas y total neto, más pax viajados en el mes y una columna "Año Anterior".
3. Cargar en la solapa VENTA EUROPAMUNDO:
   - Cuadro EUROPAMUNDO 2026 (B2:O44, comparación en B26:O44): plazas netas por Serie, TOTAL PLAZAS (NETO), VENDIDAS, CANCELADAS; pax viajados por Serie y TOTAL PAX VIAJADOS; al final, COMPARACIÓN VS MISMO MES 2025.
   - Cuadro EUROPAMUNDO 2025 (B46:O70): misma estructura, sin comparación.
   - Comparación: por métrica, filas 2026 / 2025 / VAR. % pegadas (plazas netas, vendidas, pax viajados, Clásica plazas netas y Clásica pax). Canceladas: filas 2026 / 2025 / DIF. (diferencia absoluta), porque las bases chicas dan porcentajes sin sentido (03/12/2026). Las series Concursos, KANNAK y Land Cruise (0 en 23 meses) no se muestran (03/12/2026). ACUM. COMP. suma solo los meses que existen en los dos años.
   - Todo por fórmula (SUM, IF/SUMPRODUCT), separador ";" por el locale es_ES.
4. Verificar releyendo la solapa: los totales por Serie tienen que cerrar con el TOTAL del reporte.
5. Registrar en `decisiones/` (archivo nuevo) el mes cargado y cualquier diferencia entre la columna "Año Anterior" y el cierre original ya cargado, y avisarle a Agustín en una línea por ADA, y devolverle a CASILLA el aviso de carga lista.
6. Un link de Gmail web (…#inbox/FMfcg…) no sirve para la API: buscar por asunto con el mes.
- Decidido que no (03/12/2026): tarea programada propia para buscar el reporte.
- Datos cargados: ene-2025 a nov-2026 (nov 2026: 40 plazas netas, 60 vendidas y 20 canceladas, 28 pax viajados; reenviado por Vanesa el 1/12). En el reporte nuevo, nov 2025 figura con 100 netas contra 99 del cierre original: se mantiene el original. Feb-jul y nov 2025 salen del Excel "Europamundo_Vietur_2025.xlsx" que mandó Vanesa el 27/11.
- Europamundo manda el reporte del mes anterior entre el día 1 y el 5.

## Criterios de Agustín
- Solapa "VENTA EUROPAMUNDO", en mayúscula, después de PAX VIAJADOS POR DESTINO. Las demás solapas no se tocan.
- Mismo formato que las solapas PAX: Calibri 10, sin cuadrícula, columna B de 242 px, meses de 70 px con formato "mmm yyyy", columna TOTAL, bordes negros finos.
- Dos cuadros, uno por año, con plazas y pax juntos.
- Encabezado azul #C9DAF8 (2026), naranja #FCE5CD (2025), subencabezados gris #E7E6E6.
- Tonos: fila 2026 blanca; fila 2025 #F3F3F3 con texto gris; VAR. %, TOTAL PLAZAS (NETO) y TOTAL PAX VIAJADOS en #D9D9D9 y negrita; VENDIDAS y CANCELADAS #F3F3F3 con texto gris; línea gruesa entre bloques.
- Sin notas al pie.
- Plazas = total neto (vendidas menos canceladas). Números como números.
- Si un mes aparece con valores distintos, vale el cierre original, no la columna "Año Anterior" corregida después.
- Gmail solo lectura. Los mails a nombre de Agustín los redacta y manda GMAIL; REPORTE EM le pasa el contexto. A Vanesa: "Hola" a secas, meses uno debajo del otro, sin mencionar la planilla.

## Pendientes y riesgos
- Cargar diciembre 2026 (principios de enero).
- Se le pidió a Vanesa (26/11) que Europamundo sume a Agustín al envío directo. Sin respuesta. Hoy los reportes dependen de que Vanesa los reenvíe.
- Europamundo corrige meses anteriores (diferencias de 1 a 7 plazas): se usa el cierre original.
- Si cambia el locale de la planilla, revisar las fórmulas.
- Sin tarea programada propia: desde el 03/12/2026 la carga arranca cuando CASILLA (desde el 11/12/2026; antes GMAIL) detecta el reporte y le avisa a REPORTE EM (paso 1).

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO (mesa de Agustín), CASILLA el fondo de la casilla, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.
