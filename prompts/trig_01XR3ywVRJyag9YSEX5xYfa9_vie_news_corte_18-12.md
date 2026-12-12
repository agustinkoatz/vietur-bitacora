# Prompt · Control de corte VIE NEWS 18/12

- **Nombre:** Control de corte VIE NEWS 18/12
- **ID:** trig_01XR3ywVRJyag9YSEX5xYfa9
- **Horario:** una sola vez, 18/12/2026 19:00 (America/Argentina/Buenos_Aires)
- **Sesión:** session_01Pa7M7gLunZMuKat5FFgVVh ("VIE NEWS"), dispara en la misma sesión
- **Estado:** VIGENTE. Texto de la fase 2 aplicado el 04/12/2026; el 12/12 se corrigió quién pasa los textos (CASILLA) y el id de ORQ pasó a leerse de estado/sesiones.json, verificado con get_trigger

## Texto exacto

````text
[Control de corte VIE NEWS · 18/12 19:00 ART] Criterio nuevo de Agustín (reestructuración del 04/12/2026, SISTEMA.md → Vencimientos): "cantidad de correcciones que Producto aceptó". Desde el 04/12 VIE NEWS corre por evento (desde el 11/12 CASILLA le pasa los textos de Producto); ya no hay tarea de los viernes que pausar.
1. git pull en /home/user/vietur-bitacora (clonala desde https://github.com/agustinkoatz/vietur-bitacora si no existe). Además de REGLAS_VIGENTES.md, leé los archivos de decisiones/ con fecha posterior a la que figura en decisiones/_consolidado_hasta.txt.
2. Desde el 03/12, por cada edición que revisaste ("VIE NEWS – edición ..." en esta sesión o mensajes con la etiqueta "VIE NEWS-revisado" que traían textos): contá cuántas correcciones propusiste y cuántas aceptó Producto. Una corrección cuenta como aceptada si aparece en la versión final (respuesta posterior de Producto en el hilo, la pieza publicada o la confirmación de Cinthia). Si no podés verificarlo, contala como "sin dato", no como aceptada.
3. No cambies ninguna tarea. Mandale a Agustín por ADA (comando de SISTEMA.md, sección Telegram, from "VIE NEWS") una línea: "Corte VIE NEWS: N ediciones revisadas, M correcciones propuestas, K aceptadas por Producto (S sin dato)". Si K es 0, agregá "Decime si lo apago". Sin push.
4. Creá el archivo de decisión decisiones/AAAA-MM-DD_HHMM_vie-news.md (tipo solo esta vez) con el resultado, commit y push, y avisale a ORQ por send_message (id vigente en estado/sesiones.json).
````
