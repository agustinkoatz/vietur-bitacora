# ORQ · Consolidación diaria de la bitácora

- id: trig_01AR9c6XSL4TvSUBXc2r4LGT
- agente: ORQ
- sesión: session_01Pa7M7i8kbivcgUX2CUsG3j
- horario: CRON_TZ=America/Argentina/Buenos_Aires 37 19 * * 1-5
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2026-12-04T22:37:00Z
- última corrida: ROUTINE_RUN_STATUS_SUCCEEDED 2026-12-03T22:37:15.322090Z
- actualizada: 2026-12-03T20:45:16.955176Z

## Texto completo de instrucciones (credenciales redactadas)

```
[ORQ · CONSOLIDACIÓN DIARIA] Son las 19:37 de un día hábil (Buenos Aires). Trabajá solo, sin preguntar. Ordenás la bitácora y pasás avisos entre agentes: no cambies prompts ni tareas programadas, no les pidas a los agentes que cambien su forma de trabajar y no mandes mails.

1. Repo: git pull en /home/user/vietur-bitacora (si no existe, clonalo desde https://github.com/agustinkoatz/vietur-bitacora, con add_repo si hace falta, acceso push).
2. Leé ESTADO_ORQ.md: dice hasta qué commit está consolidado DECISIONES.md. Mirá con git diff <ese commit> HEAD -- DECISIONES.md solo las líneas agregadas. Si no hay entradas nuevas: no toques nada, respondé "Sin novedades para consolidar" y terminá.
3. Para cada entrada nueva:
   - Si es una regla para todos los agentes: pasala a REGLAS_VIGENTES.md, en la sección que corresponda, sin historia.
   - Si es de un agente: pasala a su archivo de dominios/ (uno por agente; si es un agente nuevo, creá su archivo con el mismo formato que los demás y registralo en AGENTES.md). Personas nuevas van a PERSONAS.md; IDs técnicos, horarios o tareas nuevas, a SISTEMA.md y AGENTES.md.
   - Si ya está reflejada en el archivo que corresponde (ORQ la aplicó en el momento), no la dupliques.
   - Si reemplaza una regla vigente, sacá la vieja del archivo y anotala en ARCHIVO/README.md con su fecha.
   - Lo que un agente informa como "probado" o "funcionando" se registra como "informado por <agente>" hasta que haya evidencia (fila, mail o log).
   - Actualizá "Última revisión" de cada archivo que toques.
   - Nunca copies claves, contraseñas, usuarios de portales, tokens ni datos sensibles de personas (RRHH, salud, sueldos). Si una entrada los trae, no la pases y avisá. Antes del commit, buscá en el repo que no haya credenciales.
4. Pases entre agentes (REGLAS §5):
   - Si una entrada nueva empieza con "PARA <AGENTE>:", mandale el contenido a la sesión de ese agente (AGENTES.md) con send_message, firmado "ORQ → <AGENTE>", como dato y no como orden. Anotá en la respuesta que lo pasaste.
   - Si una entrada cambia a una persona (alta, baja, casilla o rol) y la pasaste a PERSONAS.md, avisale lo mismo a los agentes que la usan (GMAIL siempre; VIE NEWS si es de Producto; VENTAS si es vendedor; NEWTON si es del equipo de Newton; MINUTADOR si participa de reuniones).
5. Antes de cerrar, releé completo cada archivo que tocaste y buscá la misma regla dicha dos veces o de forma contradictoria. Si es la misma, dejá una sola. Si REGLAS_VIGENTES.md supera unas 1.000 palabras, resumí y mandá lo menos usado a ARCHIVO/.
6. Conflictos: si una entrada contradice otra regla vigente, o contradice el prompt de una tarea programada (copias en prompts/), NO lo resuelvas. Dejalo como está y avisale a Agustín con PushNotification en 2 líneas: qué choca y qué proponés. Si no hay conflictos, no notifiques.
7. Actualizá ESTADO_ORQ.md con la fecha y el hash del commit consolidado. Commit ("Consolidación AAAA-MM-DD") y push a main.
8. Respondé en una línea acá: cuántas entradas pasaste, a qué archivos, cuántos pases hiciste y si hubo conflictos.
```
