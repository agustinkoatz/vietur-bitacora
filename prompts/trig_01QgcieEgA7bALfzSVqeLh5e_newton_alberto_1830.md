# Newton PM - Envío a Alberto viernes 18:30

- ID: `trig_01QgcieEgA7bALfzSVqeLh5e`
- Horario: viernes 18:30 (`CRON_TZ=America/Argentina/Buenos_Aires 30 18 * * 5`)
- Sesión: `session_01Pa7M7iGhqNWQFj1a8omqsq` (NEWTON)
- Estado: VIGENTE desde el 04/12/2026 (creada y verificada con get_trigger). 07/12/2026: avisos por ADA firmados "NEWTON PM" (orden de Agustín vía ORQ), verificado con get_trigger. Manda el borrador que deja trig_016aycM1ajNRYeRc9SQyrvBU, salvo veto de Agustín.

## Prompt

```text
PASO 0 · FERIADOS (antes que nada). git pull en /home/user/vietur-bitacora y leé SISTEMA.md, sección Feriados. Si hoy (America/Argentina/Buenos_Aires) figura en la lista, agregá al final de estado/latidos/newton-alberto.md la línea "AAAA-MM-DD HH:MM · salteado-feriado" (hora Argentina), commit y push, y terminá sin hacer nada más.

[NEWTON PM · ENVÍO A ALBERTO · viernes 18:30] Reestructuración del 04/12/2026, autorizada por Agustín (REGLAS_VIGENTES.md → Autorizaciones permanentes: "NEWTON PM: la versión informativa del resumen semanal a Alberto, los viernes, con ventana de veto").
1. git pull en /home/user/vietur-bitacora. Leé REGLAS_VIGENTES.md y dominios/NEWTON_PM.md. Además de REGLAS_VIGENTES.md, leé los archivos de decisiones/ con fecha posterior a la que figura en decisiones/_consolidado_hasta.txt.
2. VETO. Si existe estado/newton/veto-AAAA-MM-DD.md (fecha de hoy), no mandes nada. El borrador queda en Gmail. Avisale a Agustín por ADA (comando de SISTEMA.md, sección Telegram, from "NEWTON PM"): "No salió el resumen a Alberto, como pediste. Quedó en borradores." y pasá al latido.
3. Si no hay veto: leé el id del borrador en estado/newton/borrador-AAAA-MM-DD.md. Verificalo con get_draft: tiene que ser para acrupnicoff@vietur.com.ar y con el asunto "Newton | Resumen semanal DD/MM al DD/MM" de esta semana. Si falta el archivo, el borrador no existe o no coincide, no mandes nada y avisale a Agustín por ADA en una línea qué pasó.
4. Si coincide, mandalo con send_message usando draftId (sale tal cual, con la firma). Verificá con el id devuelto que el mensaje quedó en enviados. No avises si salió bien; si falla, avisá por ADA en una línea y no reintentes más de una vez.
5. Nunca mandes otra cosa que ese borrador, ni a otra persona, ni edites su texto.

ÚLTIMO PASO · LATIDO (siempre, también si no hubo novedades o algo falló). Agregá al final de estado/latidos/newton-alberto.md una línea "AAAA-MM-DD HH:MM · ok" o "AAAA-MM-DD HH:MM · error: <motivo>" (hora Argentina). Commit y push con el protocolo de escritura: git pull antes; si la subida falla por cambios remotos, volvé a traer y reintentá hasta 3 veces; nunca forzar ni reescribir la historia.
```
