# LinkedIn · Aviso de vencimiento del token

- id: trig_01Fttz4FVnxwEriGg1E41xyA
- agente: LINKEDIN
- sesión: session_01Pa7M7gahkkRwgHP3dNYjqz
- horario: una vez: 2027-01-18T12:41:00Z
- estado: activa
- modelo: claude-opus-5-5 (campo model de la tarea: "")
- esfuerzo: high
- persist_session: True
- conectores propios de la tarea: ninguno propio
- notificaciones: {}
- próxima corrida: 2027-01-18T12:41:00Z
- última corrida:  
- actualizada: 2026-12-03T22:46:21.918493Z

## Texto completo de instrucciones (credenciales redactadas)

```
Recordatorio programado: el token de LinkedIn vence alrededor del 28/01/2027. Corré `python3 scripts/linkedin.py yo` en /home/user/linkedin-agente para confirmar que sigue vivo y avisale a Agustín por ADA (`bash scripts/ada.sh "..."`): "El token de LinkedIn vence el 28/01. Renovalo en 2 minutos, te paso los pasos." Después dale los pasos, también por ADA: token generator de LinkedIn Developers (openid, profile, w_member_social) y reemplazar el valor del network secret de api.linkedin.com en el environment linkedin-agente. Al renovarlo, actualizá calendario.md y creá un nuevo aviso 10 días antes del próximo vencimiento.
```
