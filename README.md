# FleetOps — Telemetría y Rutas (Grupo 06) · Presentación Interactiva

Presentación interactiva en lienzo espacial 2D/3D (HTML + CSS + GSAP) para la exposición de 10 minutos del microservicio **Telemetría y Rutas** (Universidad del Valle · Desarrollo de Software III · 750027C).

## Cómo abrirla

La presentación y sus animaciones funcionan sin conexión.

- Haz doble clic en `index.html` en Chrome o Edge.
- Presiona `F11` para pantalla completa.

## Controles

| Acción | Control |
| :--- | :--- |
| Avanzar paso a paso | `Espacio`, `→`, `Enter` o clic en el lienzo |
| Retroceder paso | `←` o `Backspace` |
| Mapa espacial completo | `O` (en las escenas interactivas nuevas, `Tab` recorre los controles) |
| Índice de escenas por fase | `M` o botón **Escenas** |
| Ampliar cualquier diagrama o captura | Clic sobre la imagen |
| Cerrar visor / menús | `Esc` |

## Evidencias fotográficas (`assets/evidencias/`)

Guardá tus capturas con estos nombres en `assets/evidencias/` para que se muestren en la presentación y se puedan ampliar:

| Archivo en `assets/evidencias/` | Escena | Qué mostrar en la captura |
| :--- | :---: | :--- |
| `sns_fleetops_suscripciones.svg` | 08 | Transcripción de las suscripciones de `fleetops-eventos`, sin el correo ni los identificadores de cuenta. No muestra filtros. |
| `sqs_telemetria_colas.png` | 09 | Listado de la cola principal de Telemetría y la DLQ. No muestra la política de redrive. |
| `sqs_telemetria_politica_acceso.png` | 09 | Política de acceso de la cola con la segunda regla cortada. |
| `seguridad_hsts_antes.png` y `seguridad_hsts_despues.png` | 12 | Evidencia de HSTS en Nginx, antes y después. |
| `seguridad_fila2_antes.png` y `seguridad_fila2_despues.png` | 13 | Reportes de las cabeceras de la API en Docker local. |

Las capturas de infraestructura están en `assets/diagrams/`: `integracion_apigateway.jpeg` (06) y `puertos_sg.jpeg` (07). Avanzá un paso dentro de la escena para mostrar la captura y hacé clic para ampliarla. La escena 14 es solo el título de la demo.

## Cómo exponer SNS + SQS

1. **SNS: publicar, filtrar y distribuir**. **Iniciar ruta** sigue la HU-01: solicitud HTTP, validación REST con Asignaciones, ruta `EN_CURSO` y outbox en la misma transacción, publicación de `route_started_event` y copias para las suscripciones que coinciden. **Finalizar ruta** empieza por HTTP; **Incidente grave** entra por SNS/SQS. Ambos salen como `route_completed_event`, con estados distintos. **Sin coincidencia** muestra el descarte por filtro.
2. **SQS: recibir, reintentar y borrar**. **Entrega de inicio** sigue una copia de salida por `assignments_routes_queue`. **Incidente sin fallo** e **Incidente con reentrega** muestran el ciclo en `telemetria-eventos`. Si vence la visibilidad, el mismo mensaje puede reaparecer sin una segunda publicación en SNS.

Cada escenario avanza solo. Podés **Pausar**, **Reanudar** o repetir con otro clic en el mismo escenario.

En SNS y SQS, usá **Ver capturas de AWS** o avanzá un paso para ver las imágenes del repositorio en grande. Hacé clic para ampliarlas, igual que en API Gateway y Security Groups.

**Guion breve para Rincón:** «Iniciar la ruta no empieza con un mensaje en la cola. El conductor llama a la API y Telemetría consulta a Asignaciones para verificar que la asignación exista, sea suya y esté pendiente. La ruta y el evento quedan guardados juntos; la respuesta HTTP puede salir sin esperar a SNS. Después el publicador del outbox envía el evento al tópico. SNS lo reparte y cada consumidor lee y confirma su propia copia. En un incidente sí usamos nuestra cola para recibir la entrada: procesamos el aviso y generamos un evento nuevo de cierre».

El BPMN de diseño muestra además una consulta HTTP a Vehículos al iniciar. En el código de HU-01 consultado en `develop`, el ID del vehículo viene de Asignaciones y el origen se fija en el Centro de Operaciones. La consola muestra `telemetria-eventos`, `assignments_routes_queue`, `vehicles_queue` y `reporting_queue`, además de una suscripción por correo. La presencia de una cola en el tópico no prueba que acepte un tipo de evento específico.

Al mostrar la consola, el **ARN** identifica el recurso (por ejemplo, el tópico en la suscripción); la **Queue URL** es la dirección que usa el worker para leer y borrar mensajes de SQS. La **DLQ** es otra cola: recibe mensajes que agotan las recepciones permitidas si se configuró una política de redrive. Una suscripción confirmada demuestra la conexión, no que un evento haya llegado o que el worker lo haya procesado: correlacioná el ID del evento entre la entrega y los logs del worker.

**Cómo explicar la política de acceso.** La suscripción conecta el tópico con el destino; su filtro decide qué eventos pasan. La política del tópico puede autorizar quién publica o quién crea suscripciones. Para la entrega, la cola autoriza al servicio SNS a ejecutar `sqs:SendMessage`; el ejemplo oficial limita el origen con `aws:SourceArn`. En la captura aparece `Principal: "*"` en una regla cortada. El comodín por sí solo no permite concluir que el acceso sea público: hace falta leer la acción, el recurso y las condiciones de la regla completa. [Guía oficial de AWS](https://docs.aws.amazon.com/sns/latest/dg/subscribe-sqs-queue-to-sns-topic.html).

La vista pública de las suscripciones de SNS omite el correo y los identificadores de cuenta.

Para el bloque de infraestructura, consultá [integraciones HTTP en Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-http.html).
