# ORQ · Respaldo semanal de la bitácora en Drive

- id: trig_01FWjftHJtBMNJy7E5tK8BEV
- agente: ORQ
- sesión: session_01Pa7M7i8kbivcgUX2CUsG3j
- horario: CRON_TZ=America/Argentina/Buenos_Aires 7 19 * * 5
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2026-12-04T22:07:00Z
- última corrida: ROUTINE_RUN_STATUS_SUCCEEDED 2026-11-27T22:07:54.337619Z
- actualizada: 2026-11-27T22:32:06.806988Z

## Texto completo de instrucciones (credenciales redactadas)

```
[ORQ · RESPALDO SEMANAL DE LA BITÁCORA] Es viernes 19:07 (Buenos Aires). Trabajá solo, sin preguntar. Solo subís el respaldo: no cambies reglas, prompts ni nada más.

1. Repo: git pull en /home/user/vietur-bitacora (si no existe, clonalo desde https://github.com/agustinkoatz/vietur-bitacora, con add_repo si hace falta, acceso push).
2. En el scratchpad armá respaldo.md con todos los .md del repo (raíz, dominios/, respaldos/, ARCHIVO/), cada uno precedido por "===== ruta =====", y arriba "Respaldo de github.com/agustinkoatz/vietur-bitacora · commit <hash corto> · <fecha dd/mm/aaaa>". Antes de subirlo, buscá que no tenga credenciales (claves, tokens, usuario o clave del portal de Europamundo): si aparece alguna, no subas nada y avisá.
3. Subilo a Drive con create_file: title "BITÁCORA – respaldo DD/MM/AAAA" (fecha de hoy), parentId 1Gx0qqXyMI5CCXYqDcNx2-P6GqjRFRXLN (carpeta "Respaldos bitácora" dentro de "5. Agentes IA"), contentMimeType text/markdown y base64Content como referencia de archivo sha256:<hash>:<ruta absoluta> (no tipees el contenido).
4. Verificá con read_file_content (si el resultado se guarda en un archivo, revisalo con python) que el Doc tenga el encabezado con el commit de hoy y las secciones REGLAS VIGENTES, DECISIONES y dominios.
5. Si ya existe un respaldo con la fecha de hoy, no subas otro.
6. Nunca: borrar o mandar a la papelera respaldos viejos, compartir, copiar claves. Si algo falla, no improvises: dejalo dicho en una línea.
7. Respondé en una línea: commit respaldado, link al Doc y si quedó verificado. Sin mails ni notificaciones.
```
