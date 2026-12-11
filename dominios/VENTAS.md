# Dominio · Gerente de Ventas IA

La memoria completa de este agente es el `CLAUDE.md` del repo `agustinkoatz/vietur-gerente-ventas` y el documento de definición https://claude.ai/artifact/DHpYeCTN2KMU7A24h8fATs. Acá va solo el resumen que otros agentes necesitan.

Última revisión: 11/12/2026 · ORQ (canal de correcciones del Tu día).

## Qué hace
- Lee en solo lectura las casillas ventas@, ventas1@, ventas3@ y ventas5@, clasifica cada mail con IA y manda el "Resumen de ventas" diario a agustin@ a las 18:30 (L-V, sin feriados). Viernes: diario + semanal.
- Corre en Google Cloud (Cloud Scheduler + Cloud Run), no como tarea programada de Claude. Ver `SISTEMA.md`.

- El resumen de las 18:30 llena la PLANILLA COTIZACIONES, pestaña "2026 IA". Desde el 10/12/2026 es la única: los vendedores no cargan la pestaña "2026", VENTAS completa los campos vacíos y VENDIDA solo va con pase a Operaciones o señal fuerte de la agencia. Ver `SISTEMA.md`.

- Desde el 1/12/2026, L-V hábiles a las ~9:28, cada vendedor recibe "Tu día · <nombre>" con sus pendientes: Nicolás (ventas5@), Maribel (ventas1@), Aixa (ventas3@) y Lula (ventas@). En "lo que prometiste" va solo lo comercial, sin promesas administrativas. Se muestran todos los casos de cada bloque, seguimientos incluidos, cada uno con su link de Gmail en el formato que abre siempre, sin cortar con "y N más". El resumen de la tarde aclara que el detalle completo está en ese mail.
- Tu día, desde el 11/12/2026 (respuesta de Lula verificada caso a caso, decisiones/2026-12-10_1100_ventas.md): link con el formato de la API de Gmail; una promesa queda cumplida si el vendedor le escribió después a la misma agencia, en cualquier conversación; lo de post-venta (file, localizador, RVA, liquidación, voucher, seña, factura, emisión, prerreserva, rooming en el asunto) no va, salvo una aprobación que espera.
- Correcciones al Tu día (Agustín, 11/12/2026): el vendedor responde ese mismo mail aclarando el error en cada caso. CASILLA o GMAIL se lo pasan a VENTAS, que verifica caso a caso y, si el vendedor tiene razón, propone una regla dura; Agustín da el OK y GMAIL manda la respuesta. Desde el 14/12: una promesa que depende de que la agencia conteste ("si la agencia confirma") no es pendiente del vendedor.
- Descartes a mano: una conversación que Agustín manda sacar va a config.DESCARTADOS (queda PERDIDA en la planilla). Etiqueta "Perdida" para que los vendedores lo hagan solos: no por ahora, Agustín lo retoma más adelante (10/12/2026).
- Desde el 02/12/2026 el resumen de las 18:30 vuelve a ser solo para agustin@ y el párrafo arranca otra vez con "Mirá Agustín,". Lula sigue con su mail de las 9:28.

## Criterios de Agustín sobre ventas
- Viernes, bloque semanal: los destinos y los meses de viaje van en tablitas (desde el 4/12/2026).
- No exigir la comisión de la agencia en las cotizaciones: las agencias ya la conocen.
- Reenviar el PDF del operador con 1 o 2 líneas, sin resumen (total, salida, qué incluye), es mala práctica.
- "Las ventas se ganan como sea": "no encontré nada" sin alternativa concreta es un error grave. Si la agencia pide buscar en otro operador, hay que hacerlo.
- Detectar oportunidades abandonadas (el vendedor desiste sin precio ni alternativa).
- Por ahora, el pie estándar (tarifas sujetas a cambio + link a Condiciones Generales) alcanza para validez y cancelación.
- Liquidaciones, proformas y saldos no son cotizaciones.
- Una consulta cuenta como respondida si contestó otro vendedor o cualquier dirección de la misma agencia. Pedir datos para seguir cotizando u ofrecer otra modalidad (regular en vez de grupal) no es desistir. Si la agencia siguió escribiendo después del vendedor, nunca es perdida ni abandonada. La hora de cada mail se toma de Gmail (02/12/2026, quejas de Lula y Maribel, caso Kolek).
- Una cotización enviada por mail sin pedido previo por mail (la agencia la pidió por teléfono o WhatsApp) es cotización real: cuenta como cotización y como pedido nuevo, no se penaliza en la calidad y va a la planilla (30/11/2026).
- Horario hábil L-V 9:30-18:30 hora Argentina, sin feriados.
- Primera respuesta: menos de 30 minutos es bueno, menos de 1 hora es aceptable. Seguimiento de cotización: al día siguiente, a los 2 o 3 días y a la semana.
- Venta ganada: la agencia pide reservar, dice "avanzamos", manda seña o se pasa a Operaciones.
- 99% de las ventas son a agencias y por mail; los particulares escriben por WhatsApp.

## Decisiones que no se reabren
- Alertas de ventas en tiempo real: no por ahora, por costo (Agustín, 10/12/2026: "no, mucho costo x ahora").
- Planilla de cotizaciones: queda solo "2026 IA" (Agustín, 10/12/2026: "si decile que ok").
- "Cotización para mejorar" semanal por vendedor en el Tu día del viernes: no (Agustín, 09/12/2026).
- No armar plan de acción sobre las hipótesis de Agustín hasta que lo pida.
- No hacer política escrita para los vendedores. No volver a proponerla.
- WhatsApp en pausa hasta el final del proyecto, por costo.

## Ausencias
- Lula viajó del 20 al 29/11/2026 con el fam tour de agentes a Dubái: en esos días no se la juzga por sus números y se marca lo suyo sin cubrir (`vietur/config.py`, AUSENCIAS). Su casilla la cubren entre Maribel, Aixa y Nicolás, sin asignación fija.

## Revisión del 03/12/2026 (Agustín)
- Crédito de Anthropic: Agustín cargó USD 20 el 03/12/2026. VENTAS lleva el saldo estimado y le avisa en el resumen de las 18:30 cuando se está por acabar, para que cargue más.
- Antes de activar un cambio que vean los vendedores: vista previa a Agustín, links con formato de Gmail y un caso por vendedor revisado.
- Permiso de solo lectura en Google Cloud para ver si el job terminó: aprobado "si le sirve".

## Telegram (desde 03/12/2026, informado por VENTAS)
- Respuestas y avisos (lo que termina, verificaciones) por ADA firmados VENTAS. El resumen de las 18:30 y los mails de las 9:28 siguen por mail. Anotado también en el CLAUDE.md de vietur-gerente-ventas.

## Desde el 04/12/2026 (reestructuración, orden de Agustín)
- Roles: ORQ presidente, GMAIL CEO, cada uno de los demás solo su función (AGENTES.md → Roles).
- Arranque: REGLAS_VIGENTES.md + archivos de decisiones/ posteriores a decisiones/_consolidado_hasta.txt.
- Decisiones nuevas: un archivo en decisiones/ (AAAA-MM-DD_HHMM_agente.md, con origen, cita textual y tipo). DECISIONES.md quedó congelado.
- Pases a otro agente: send_message directo. Ningún aviso por push, todo por ADA.
- El 07/12/2026 se trabaja: agregado a NO_FERIADOS de vietur/config.py (commit b7ca8e4).
