# ORQ · Consolidación diaria de la bitácora

**ID:** trig_01PzreCS4qRyNCJ37FZP17C6 · **Cuándo:** L-V 19:37 (Buenos Aires) · **Sesión:** ORQ (session_01Pa7M7eehZMCAGajqUgpcYP)
**Última actualización:** 14/12/2026 (control de VENTAS: "Tu día" diario y semanal del lunes; el resumen de las 18:30 puede no salir).

Lo que hace: control de latidos del día (aviso por ADA solo si falta algo), consolida las decisiones nuevas de `decisiones/` en REGLAS, dominios, PERSONAS, SISTEMA y AGENTES sin duplicar, pasa avisos entre agentes, actualiza ESTADO_ORQ, `_consolidado_hasta.txt`, mapa y wiki, los viernes sube el respaldo a Drive y termina con el latido `orq-consolidacion`. El texto completo está en la tarea (get_trigger).

Paso 6 (09/12/2026, texto literal en la tarea):
"Antes de cerrar, releé completo cada archivo que tocaste y buscá la misma regla dicha dos veces o de forma contradictoria. Si es la misma, dejá una sola. Si REGLAS_VIGENTES.md supera unas 1.800 palabras, recortala sin sacar ninguna regla vigente ni matiz que use un agente: lo propio de un agente va a su dominio, lo técnico a SISTEMA.md y lo que solo hace ORQ a ESTADO_ORQ.md. Si no se puede sin perder algo, no recortes y proponéselo a Agustín."

Control de VENTAS en el paso 2 (14/12/2026, texto literal en la tarea, decisiones/2026-12-14_1300_orq.md):
"VENTAS, con Gmail search_threads 'in:sent subject:"Tu día" newer_than:1d': en un día hábil de VENTAS tiene que haber "Tu día" de hoy (salen ~9:28); si no hay ninguno, es falla. El "Resumen de ventas" diario de las 18:30 sale solo si hay casos para Agustín (decisiones/2026-12-14_1300_ventas.md): que no haya mail ese día NO es falla. El primer día hábil de la semana, además, tiene que estar el resumen semanal de VENTAS a Agustín de las 9:28 (Gmail search_threads 'from:agustin@vietur.com.ar to:agustin@vietur.com.ar newer_than:1d', del remitente "Gerente de Ventas IA"); si falta, es falla. En feriado VENTAS no manda; usa su propio calendario, ver SISTEMA.md → Feriados."
