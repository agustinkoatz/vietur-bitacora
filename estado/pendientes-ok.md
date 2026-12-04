# Pendientes de OK de Agustín · reestructuración del 04/12/2026

Preparado por ORQ, sin aplicar. Ordenado por urgencia. Nada de esto se toca sin un OK de Agustín registrado.

## 1. VENTAS y los feriados (urgente, antes del lunes 07/12)
- Lo que se encontró en la fase 0: VENTAS ya saltea feriados. El código (vietur/config.py, librería holidays 0.109 con el calendario oficial de Argentina) no manda "Tu día" ni el "Resumen de ventas" en feriados. La librería toma como feriado el 08/12, y también el 07/12/2026 (feriado con fines turísticos) y el Jueves Santo 25/03/2027. El 08/12 no hace falta pausarlo.
- Lo que sí hace falta decidir: si VIETUR trabaja el 07/12 (o el 25/03), VENTAS igual no va a mandar nada ese día. Para que mande hay que agregar la fecha a `NO_FERIADOS` en vietur/config.py, hacer push a main y disparar el workflow publicar-imagen. Es un cambio de una línea; ORQ lo deja listo si Agustín dice que se trabaja.
- "Tu día" no usa la voz de Agustín. Lo escribe "el gerente de ventas IA de Vietur" con un prompt propio (vietur/ia.py, SISTEMA_VENDEDOR): rioplatense, de vos, tono de compañero, sin dos puntos ni punto y coma. No carga la skill agustin-koatz-voz ni sale firmado por Agustín. Si quiere que suene a él, hay que cambiar ese prompt (VENTAS, con OK).

## 2. Candado del Sheet de Davetur (antes del jueves 10/12)
- Objetivo: que el Apps Script mande a las 11:00 solo si PRESUPUESTOS EM marcó "validado" ese día.
- Propuesta: PRESUPUESTOS EM, después de verificar la carga (paso 7), escribe en una pestaña "Control" del Sheet la celda A1 con "validado AAAA-MM-DD". `enviarMailsAutomatico` lee esa celda al empezar y, si no dice "validado" con la fecha de hoy, no manda nada y le avisa a Agustín por mail.
- Toca dos cosas: el código del Apps Script (vive en el Sheet, copia en respaldos/davetur_apps_script/Codigo.gs) y el texto de la tarea de PRESUPUESTOS EM (un paso más).

## 3. ADA: avisos sin clave
- Lo que llega de Agustín está bien: el script solo acepta su chat_id.
- Lo que sale hacia Agustín (doPost) no pide clave: cualquiera con la URL puede mandarle un mensaje que parezca de un agente. La URL solo está en este repo privado y en dos tareas.
- Opciones: (a) dejarlo así, el riesgo es bajo mientras la URL no salga del repo; (b) pedir una clave en cada aviso, guardada como propiedad del script y como secreto del environment (nunca en la bitácora), y cambiar el comando de todos los agentes.

## 4. Gastos
- Tope mensual de gasto en la API de Anthropic con alerta al 80% (lo configura Agustín en la Claude Console).
- Facturación de Google Cloud para VENTAS: decidir el 31/01/2027 (la prueba vence ~21/02/2027).

## 5. Filtros y etiquetas de Gmail para la tabla de dueños
- Filtros que etiqueten los textos de Producto y el reporte de Europamundo para que GMAIL no tenga que adivinar. Hoy la tabla está solo en SISTEMA.md.

## 6. GMAIL: pasadas en sesión nueva y renovación semanal del chat
- Correr las pasadas en sesiones nuevas (como el briefing) para que el chat de GMAIL no se llene, y renovar su chat cada semana en vez de cada 20 días.

## 7. REPORTE EM de Numbers a Sheets
## 8. Renombrar los agentes por su función
## 9. Respaldo y PRESUPUESTOS EM como scripts sin IA
## 10. Modo vacaciones por ADA

## Lo que la reestructuración no pudo aplicar y necesita a Agustín
- TELEGRAM (tarea por evento) sigue mandando lo de GMAIL a la sesión vieja y ORQ no la puede editar. Hay que cambiar su texto desde claude.ai o recrearla.
- PRESUPUESTOS EM tiene la push activada en la configuración de la tarea. Sacarla es un cambio de configuración (regla 1 de la reestructuración). Su texto ya avisa por ADA.
- PRESUPUESTOS EM y BRIEFING corren en sesiones nuevas sin la bitácora: no pueden leer los feriados ni escribir latidos. Para eso habría que darles acceso al repo (un permiso nuevo).
- Pregunta abierta: la cuenta del portal de Europamundo que usa PRESUPUESTOS EM, es de Davetur o de VIETUR? El manual no lo dice.
