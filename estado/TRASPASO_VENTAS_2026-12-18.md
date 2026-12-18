# Traspaso de VENTAS · 18/12/2026 (renovación de sesión por ORQ)

Memoria completa de dominio: CLAUDE.md de agustinkoatz/vietur-gerente-ventas (main, todo mergeado; main-cehd0a = main).

## Pendiente de Agustín (preguntado en el chat, sin respuesta)
- Activar el ajuste "queja derivada" del resumen 18:30 (pedido de Agustín vía MAILS VIE, decisiones/2026-12-18_1849_mails-vie.md).
  Código ya en main (vietur/resumen_nuevo.py, _derivado). Vista previa mostrada: Martesa sale como "Queja de una agencia ·
  derivada a administracion@vietur.com.ar, falta avisar a la agencia". 15-17/12 sin cambios. Con su OK: disparar
  publicar-imagen.yml y anotar en CLAUDE.md que está activo. Sin OK, no se publica.

## Abierto / a vigilar
- Primer semanal nuevo: lunes 21/12 a las 9:28, después de los Tu día (semana 14-18/12). Revisar que salga.
- Formato de link de Gmail del Tu día ("mail/?authuser=<casilla>#all/thread-f:<dec>"): Agustín todavía no confirmó que abre.
- Caso Turismo Springfield (file 20175): mail a Vanesa quedó en Borradores de agustin@ (lo arma GMAIL); Agustín le suma la
  captura y lo manda él. Correcciones de redacción en decisiones/2026-12-16_1200_ventas.md (no ofrecer devolución, solo
  créditos; nunca decir lo que cobró o no el operador). Agustín iba a llamar a Juan (dueño) antes de la visita de Narella.
- Pendientes viejos: número CTZ y cotizado por WhatsApp en la planilla; Jueves Santo (preguntar en marzo 2027); fin de
  prueba GCP ~21/02/2027 (avisar antes); cargas nuevas de Anthropic a config.CREDITO_CARGAS.

## Hechos en esta sesión (ya registrados)
- 16/12: arreglo Tu día para consultas pasadas por otra casilla @vietur (activo, imagen a05eb70; decisiones/2026-12-16_1015_ventas.md).
- 16/12: MAILS VIE creado; VENTAS lee solo las 4 casillas de ventas (otras casillas -> MAILS VIE).
- Herramientas de pedidos: pedidos/buscar_agencia.py, hilo_completo.py, vista_casos.py.

## Para la renovación
- No necesita conectores (todo va por GitHub Actions con gh api) ni permisos nuevos. Hace falta el repo
  vietur-gerente-ventas con push y la bitácora. Cloud Scheduler no se toca.
