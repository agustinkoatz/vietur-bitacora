# Mejoras técnicas de Newton · octubre y noviembre 2026 (BORRADOR)

Armado por NEWTON PM para NEWTON PROV el 09/12/2026, a pedido de Alberto (comentario del 07/12, ver `comentarios-alberto-2026-12-07.md`). **No se publica tal cual**: es la base para que Agustín lo valide con Eduardo.

Fuente: tablero DESARROLLO NEWTON de Trello. Solo entra lo que los comentarios de las tarjetas confirman en producción.
Criterio aplicado (Agustín, 07/12/2026): en positivo, sin datos internos, sin decir qué estaba mal antes y sin nombres de proveedores ni clientes puntuales.

## Propuesta para el mail

1. **Búsquedas más rápidas** (en producción desde el 25/11)
   La página de inicio de Newton carga en menos de 1 segundo. Las búsquedas con filtros responden en 2,5 a 3 segundos gracias a más capacidad en la base de datos. El listado completo del catálogo, con más de 7.700 circuitos, queda guardado en caché y abre en alrededor de 1 segundo.

2. **Catálogos que se actualizan hasta 3 veces más rápido** (en producción desde el 26/10)
   Las sincronizaciones automáticas con los sistemas de cada proveedor ahora se procesan en paralelo, y sumamos nuevos índices en la base de datos (28/10). Los cambios de salidas, precios y disponibilidad llegan antes al buscador y a las marcas blancas.

3. **Actualizaciones automáticas más estables y monitoreadas** (en producción desde el 08/10)
   Las actualizaciones de catálogo corren en un servidor separado del sitio web y se ejecutan por turnos, sin superponerse. Si alguna no termina bien o trae menos circuitos de lo esperado, el equipo técnico recibe una alerta automática y lo revisa en el momento.

### Texto corrido sugerido (sobre la base del de Alberto)
Importante mejora en los tiempos de respuesta. Optimizamos la base de datos y los servidores de Newton y hoy la página de inicio carga en menos de 1 segundo y las búsquedas con filtros responden en 2 a 3 segundos. Además, las actualizaciones automáticas de catálogo se procesan hasta 3 veces más rápido, así que los cambios de salidas y tarifas de cada proveedor llegan antes a las agencias. Todo con monitoreo permanente para asegurar que la información esté siempre completa y al día.

## Para validar con Eduardo antes de usarlo
- **"Hasta 3 veces más rápido":** sale de las mediciones de preproducción del 20/10. El paso a producción está confirmado (26/10, y la tarjeta se cerró el 01/12 con "mejora aplicada en PROD"), pero no hay una medición en producción. Pedirle a Eduardo que confirme el número o que use una frase sin cifra.
- **"Más de 7.700 circuitos":** es el dato del 25/11 (comentario de Nicolás). Confirmar que siga vigente, porque es una buena cifra comercial.
- **"Nueva tecnología aplicada a bases de datos y servidores"** (frase de Alberto): lo que se hizo fue optimizar lo que ya existía, con procesamiento en paralelo, índices, caché y más memoria. No hubo un cambio de tecnología. Sugiero "optimizamos" en vez de "nueva tecnología", salvo que Eduardo diga otra cosa.
- **"Reducción de los tiempos de respuesta"** da a entender que antes eran más lentos, y eso choca con el criterio de Agustín del 07/12 ("NO PODES DECIR QUE ESTABA LENTO"). La propuesta de arriba da los tiempos actuales y evita el antes y después, salvo en el "hasta 3 veces" del punto 2. Lo decide Agustín.

## Lo que quedó afuera y por qué
- Parche de seguridad de PHP en los servidores (octubre/noviembre): es un tema de seguridad y no se comunica.
- Mantenimiento de la base de registros y nuevas alertas (30/11 y 01/12): es interno (logs y reportes de actividad) y no cambia nada que vea la agencia.
- Caché incremental, actualización semanal del contenido fijo de un proveedor y sincronización diaria de otro: propuestas del 20/10 sin confirmación de que estén en producción.
- Todo lo que nombra a un proveedor o cliente puntual, por el criterio "solo lo general" (07/12).

## Respaldo en Trello (interno, no va en el mail)
- Rendimiento del buscador, 25/11: https://trello.com/c/z8A9ezNQ
- Sincronizaciones más rápidas, 20/10 a 01/12: https://trello.com/c/4cAT98Ss
- Índices en la base de datos, 28/10: https://trello.com/c/0GeHmA2R
- Estabilidad de los procesos automáticos, 08/10: https://trello.com/c/qr2NqieI
