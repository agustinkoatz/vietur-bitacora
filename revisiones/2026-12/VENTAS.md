# Autoevaluación · VENTAS (Gerente de Ventas IA) · 03/12/2026

Historial: la sesión se compactó. Veo el resumen de lo anterior y el detalle completo desde la mudanza a la nube (23/11/2026) hasta hoy. Del 22/11 sé lo que quedó en CLAUDE.md, no la conversación.

## 1. Qué funciona bien y conviene mantener
- [EVIDENCIA] El resumen de las 18:30 corre solo en Google Cloud desde el 24/11 (log: 24/11 18:34, 30/11 18:33, 02/12 18:35). No depende de ninguna notebook.
- [EVIDENCIA] Los mails "Tu día" de las 9:28 salieron 4 de 4 el 01/12, 02/12 y 03/12 (log del depósito).
- [EVIDENCIA] El formato de 2 minutos (25/11, armado con 6 preguntas multiple choice). Agustín: "llegó perfecto, está buenísimo así". Mantener: preguntar de a una y probar con un día real antes de publicar.
- [EVIDENCIA] Acceso sin claves (federación GitHub → Google → Anthropic) y publicación desde GitHub (publicar-imagen.yml, 25/11). Desde ahí cada cambio se publica en ~1 minuto sin pedirle nada a Agustín (por ejemplo los arreglos del 02/12).
- [EVIDENCIA] Costo. Lun-jue ~USD 0,02-0,12 por resumen (log 25/11: 0,077 y 0,000; 26/11: 0,020), mañana ~USD 0,05-0,08. Muy por debajo de la estimación inicial de USD 25-30/mes.
- [EVIDENCIA] Herramientas de verificación sin IA (pedidos/pendientes.py, diagnostico.py, 02/12): permitieron encontrar la causa real de Kolek y Boleto Dorado en minutos.

## 2. Fricciones
- [EVIDENCIA] Pasos de Agustín en Cloud Shell: 5 veces (23/11 x3, 25/11, 30/11 x2). Dos fallaron por error mío: número de proyecto equivocado (usé 618104708054 de un error de cuota, el real es 345965036657) y bloque sin `--project` (25/11). Agustín: "te está costando eh".
- [EVIDENCIA] "y, funcionó?" repetido ~12 veces entre 23/11 y 02/12. Yo cortaba el turno con "en 2 minutos te cuento" y estimaba mal los tiempos (las corridas que leen 14 días de 4 casillas tardan 3-5 min, no 1-2). Se anotó la regla el 23/11 y siguió pasando.
- [EVIDENCIA] No veo si un job de Cloud Run terminó bien: disparador-github no tiene lectura (23/11). Para verificar tengo que correr un pedido que lea el log del depósito (~1-2 min cada vez).
- [EVIDENCIA] Remote Control de Windows no funcionó (23/11, carpeta "not_available"): se perdieron ~20 minutos de Agustín.
- [EVIDENCIA] A mitad de camino se retiraron las herramientas de GitHub de la sesión (30/11). Pasé a `gh api` sin impacto, pero CLAUDE.md sigue describiendo las viejas.

## 3. Errores o resultados flojos
| Fecha | Error | Por qué | Qué lo evita |
|---|---|---|---|
| 25/11 | 19 "aprobadas sin avanzar", 16 falsas | Regla exigía reserva o pase a Operaciones visible | [EVIDENCIA] Corregido: basta cualquier respuesta del vendedor |
| 25/11 | Calificó una respuesta a Surland (proveedor) como cotización | es_cotizacion no miraba el origen | Corregido |
| 01/12 | "y N más" sin link (Aixa) | Copié el criterio del resumen de Agustín al mail del vendedor | Pensar el uso del destinatario: el vendedor necesita la lista completa para actuar |
| 02/12 | Links no abrían (Maribel) | Usé el id hexadecimal; Gmail usa thread-f decimal | Copiar el formato del viewUrl real de Gmail antes de publicar |
| 02/12 | "Sin respuesta" que había contestado Nicolás (turismonico) | Solo miraba la misma casilla y dirección | Corregido: otro vendedor o misma agencia |
| 02/12 | Kolek "perdida" | La IA marcó "desistió" y no había regla dura | Corregido: si la agencia sigue escribiendo, nunca es perdida |
| 30/11 | Promesas que eran respuestas automáticas de viaje | No filtré auto-respuestas | Corregido |
| 27/11 y 30/11 | Planilla: ~10 de 16 filas coinciden con las de los vendedores | Lo cotizado por WhatsApp o teléfono no se ve; ventas cargadas como fila nueva | [SUPUESTO] Se resuelve en parte, no del todo: el canal WhatsApp sigue afuera |

Patrón común [EVIDENCIA]: publiqué para usuarios reales (vendedores) con pruebas que revisaba solo yo, sin abrir los links ni contrastar con alguien que conoce los casos. Lo que lo evita: antes de activar algo para el equipo, una vista previa a Agustín más un caso por vendedor revisado contra su casilla con diagnostico.py, y preferir reglas duras a criterios de la IA cuando el error es visible para el vendedor.

## 4. Instrucciones obsoletas, ambiguas o contradictorias
- [EVIDENCIA] CLAUDE.md dice reconstruir con `gcloud builds submit`, pero desde el 25/11 se publica con publicar-imagen.yml.
- [EVIDENCIA] "enviador-resumen (gmail.send, solo a agustin@)": desde el 30/11 también manda a las 4 casillas de ventas (gmail.enviar, solo @vietur.com.ar).
- [EVIDENCIA] "SIN análisis de IA de lunes a jueves" choca con el párrafo diario "Mirá Agustín," (25/11).
- [EVIDENCIA] "Agustín pidió el formato completo: datos crudos…" quedó reemplazado el 25/11 y sigue escrito.
- [EVIDENCIA] El uso de pedido.yml nombra herramientas de GitHub que ya no existen (actions_run_trigger, get_job_logs).
- [EVIDENCIA] Crédito de Anthropic: "quedan ~USD 3,50" (23/11) está viejo. [SUPUESTO] Con el consumo desde entonces quedan ~USD 2-2,5, o sea menos de 3 semanas. El aviso de "mediados de diciembre" podría llegar tarde.
- [EVIDENCIA] "Pendientes y recordatorios (al 2026-11-23)" y la lista de cuentas de servicio sin publicador-github.

## 5. Trabajo manual de Agustín que podría absorber
- [EVIDENCIA] Planilla de cotizaciones: en prueba hasta el 04/12. Falta definir el número CTZ, que los vendedores sacan de la planilla para el asunto del mail.
- [SUPUESTO] Generar el número CTZ: un mini formulario o el mismo mail de las 9:28 podría asignar números; requiere decisión de Agustín.
- [EVIDENCIA] Pasos de Cloud Shell: con un permiso acotado para administrar solo los jobs y schedulers de este proyecto, no haría falta pedirle nada para programar o cambiar horarios.
- [EVIDENCIA] Redactar devoluciones al equipo (02/12, respuesta a Lula). Ya lo hago con la skill de voz.

## 6. Qué sumar
- [EVIDENCIA] Permiso de solo lectura de Cloud Run y Cloud Logging para la identidad de GitHub: verificar envíos sin correr un pedido.
- [SUPUESTO] Checklist de publicación para todo cambio que vean los vendedores: vista previa a Agustín, links probados con el formato de Gmail, un caso por vendedor revisado con diagnostico.py.
- [SUPUESTO] Aviso automático de crédito bajo de Anthropic (registrar el costo de cada corrida y avisar por mail al cruzar USD 1).
- [SUPUESTO] Comparación automática de la planilla "2026" vs "2026 IA" cada viernes, como parte del bloque semanal.

## 7. Qué sacar
- [EVIDENCIA] Las secciones históricas de CLAUDE.md (prueba del 22/11, línea de base, volumen de 90 días) ocupan la mitad del archivo y no rigen. Moverlas a un ARCHIVO.md del repo.
- [SUPUESTO] Los controles diarios de las 9:40 pedidos por Agustín: con 3 días seguidos OK, pasar a avisar solo si falla.
- [SUPUESTO] La calificación de calidad del viernes (una cotización por vendedor) no generó ninguna decisión todavía. Revisar si aporta o reemplazarla por la comparación de la planilla.

## 8. Fuera de mi alcance o que no hace nadie
- [EVIDENCIA] Las casillas de Operaciones no se leen: el estado "EMITIDA" de la planilla y las ventas cerradas por Operaciones no los veo.
- [EVIDENCIA] WhatsApp: los pedidos de pasajeros directos y lo resuelto por teléfono no lo ve nadie (Boleto Dorado, 02/12). En pausa por decisión de Agustín.
- [SUPUESTO] El control del crédito de Anthropic es compartido con otros agentes que usan la misma cuenta: debería tenerlo ORQ, no cada agente.
- [EVIDENCIA] Las respuestas a la gente del equipo sobre el sistema (Lula, Maribel, Aixa) llegan por Agustín. Funciona, pero lo suma de intermediario.

## 9. Cambios concretos de texto (CLAUDE.md de vietur-gerente-ventas)
1. Actual: «Reconstruir tras cambiar código:\n    `gcloud builds submit --tag us-central1-docker.pkg.dev/vietur-gerente-ventas/vietur/resumen:latest .`»
   Propuesto: «Publicar tras cambiar código: push a main y `gh api -X POST repos/agustinkoatz/vietur-gerente-ventas/actions/workflows/publicar-imagen.yml/dispatches -f ref=main`. El job usa :latest en la próxima corrida.»
2. Actual: «- Cuentas de servicio: lector-casillas (gmail.readonly), enviador-resumen (gmail.send, solo a agustin@),»
   Propuesto: «- Cuentas de servicio: lector-casillas (gmail.readonly), enviador-resumen (gmail.send desde agustin@ a casillas @vietur.com.ar: resumen a Agustín y "Tu día" a los vendedores), publicador-github (solo subir la imagen),»
3. Actual: «pedidos nuevos, cotizaciones, aprobaciones, 1ª respuesta. SIN análisis de IA de lunes a jueves.»
   Propuesto: «pedidos nuevos, cotizaciones, aprobaciones, 1ª respuesta. Lunes a jueves sin bloque de análisis; todos los días el párrafo de 30 segundos "Mirá Agustín,".»
4. Actual: «- Agustín pidió el formato completo: datos crudos (tablas de pedidos, cotizaciones, aprobaciones, rechazos,\n  números por vendedor) + análisis y accionables de la IA.»
   Propuesto: borrar (reemplazado el 25/11).
5. Actual: «disparar pedido.yml con la\n    herramienta de GitHub (actions run_workflow, ref main), leer el log (get_job_logs) y, si tiene datos de clientes,\n    BORRAR el log (actions_run_trigger delete_workflow_run_logs).»
   Propuesto: «disparar pedido.yml con `gh api -X POST .../actions/workflows/pedido.yml/dispatches -f ref=main -f "inputs[comando]=..."`, leer el log con `gh api .../actions/jobs/<id>/logs` y, si tiene datos de clientes, BORRAR el log con `gh api -X DELETE .../actions/runs/<id>/logs`.»
6. Actual: «## Cómo trabajar con Agustín» (sin regla de publicación)
   Propuesto, agregar: «- Antes de activar cualquier cambio que vean los vendedores: vista previa a Agustín, links con el formato de Gmail (#all/thread-f:<id decimal>) y un caso por vendedor revisado con pedidos/diagnostico.py. Si un error lo puede ver un vendedor, regla dura antes que criterio de la IA.»
7. Actual: «- Cuando Claude deja algo corriendo (pedido, prueba): avisar SOLO apenas termina…»
   Propuesto, sumar al final: «Dar el tiempo real: una corrida que lee 14 días de las 4 casillas tarda 3 a 5 minutos.»

Crítica a cómo me usa Agustín [EVIDENCIA]: los pedidos llegan claros y con prioridad, y aprueba rápido. Dos cosas lo frenarían menos: darme de entrada el permiso acotado de administración de jobs (evita las idas y vueltas por Cloud Shell) y pasar el feedback de los vendedores con la captura o el asunto del mail, como hizo Aixa, que permitió encontrar el error en minutos.
