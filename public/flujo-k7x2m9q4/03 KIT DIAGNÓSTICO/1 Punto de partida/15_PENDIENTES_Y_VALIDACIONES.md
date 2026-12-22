# 15 · Pendientes, validaciones y orden de construcción

## Propósito
Un solo lugar con lo que falta, lo que valida Miguel y en qué orden se construye. Se actualiza cuando se cierra cada punto.

## Estado de construcción (21/12/2026)

| Fase | Qué | Estado |
|---|---|---|
| **Captación y reserva** | Landing con un solo botón, agente de WhatsApp (guion 16) | Landing lista. Guion listo; falta activar el agente y el número real |
| **Formularios** | Transportista e inversor; las respuestas llegan por correo a contacto@miguelchinchay.com | Formularios listos. Falta conectar el envío al correo (`ENDPOINT_RESPUESTAS`) |
| **Reunión** | Guion (11), Calculadora Diagnóstico (hoja de rentabilidad, semáforo, flujo de caja) | Listos |
| **Después** | Plan de 30 días (14) e Informe (15) | Listos como plantilla |
| **Aplazado** | Panel de reunión (10), mensajes automáticos | Se hace a mano hasta que haya volumen |
| **Diagnóstico gratuito** | Ficha de asesoría (12) | Lista |

## Qué valida Miguel (en la llamada)
| # | Qué | Archivo |
|---|---|---|
| 1 | Las 5 etapas y las 15 preguntas del semáforo | 06 |
| 2 | Margen meta de 25% como valor inicial | 04 |
| 3 | Valor por defecto de la reserva de mantenimiento por km | 04 |
| 4 | Meses de retraso de pago por defecto y horizonte de 12 meses | 05 |
| 5 | Las preguntas del formulario corto (23 respuestas), cuál de las 3 de cada etapa del semáforo va en el formulario y qué conceptos de costo faltan o sobran | 02, 04, 06 |
| 6 | Cada tarea de la biblioteca de 30 días | 08 |
| 7 | Adaptación de las preguntas del inversor | 03, 07 |
| 8 | Los textos de los mensajes con su forma de hablar | 13 |
| 9 | Qué se puede mostrar de San Fernando, Redondos y Norquis | 09 |
| 10 | El giro de su historia (para el guion y el contenido) | TAB 1 |
| 11 | Reserva para renovar el camión pagado: vida útil (ejemplo 10 años), reventa (ejemplo 30% del valor) y valor de reemplazo. Cómo lo calcula hoy | 02, 04 |

## Qué falta del lado del proyecto
| # | Qué | Archivo |
|---|---|---|
| 1 | Datos de pago del diagnóstico (número de Yape o cuenta) | 01, 13, Word 16 |
| 2 | Texto de "Cómo seguir" cuando la comunidad exista, y su precio | 09, 11 |
| 4 | Decisiones técnicas (tecnología, hosting, PDF) | 14 |
| 5 | Validación legal de datos personales | 14 |
| 6 | El nombre para el diagnóstico gratuito | 12 |
| 7 | Plantillas por etapa, solo cuando los diagnósticos digan cuál | 08 |
| 9 | Enlace de Meet: ya se crea con cada reserva y llega por correo y WhatsApp (confirmado). Falta decidir que se cancele la reserva si se libera el espacio por falta de pago | 01, Word 16 |
| 10 | Cómo se avisa al agente de que Miguel confirmó el pago | 01, Word 16 |
| 11 | Si se puede pagar después, cuánto se guarda un espacio sin pago y la política de devolución | Word 16 |
| 12 | Número real de WhatsApp (hoy hay uno de relleno en la landing) | `05 LANDING\app\config.js` |

## Cómo se calibra con los diagnósticos
Después del diagnóstico gratuito y de los primeros pagados (ver 12):
- Tiempos reales de preparación, reunión e informe → cuántos diagnósticos por semana puede hacer Miguel con sus 6 horas.
- Preguntas del formulario que confundieron o sobraron → se ajustan 02 y 03.
- Preguntas del semáforo que no se entendieron → se ajustan 06 y 07.
- Si pagaría S/ 300 → se valida el precio.
- Qué etapa falla más → qué plantilla se construye primero.

## Diferencias con otros documentos del proyecto (resueltas el 17/12/2026)

Este kit se apoya en `02 ENTREGABLES` (15/12/2026). Los TAB 1, 2, 3 y 4 se actualizaron el 17/12/2026 para coincidir con él en los puntos 1 a 3 de la tabla. La tabla queda como registro de lo que cambió:

| # | Tema | En `02 ENTREGABLES` | En los TAB (`01 SEGUNDO CEREBRO`) | Qué hace el kit |
|---|---|---|---|---|
| 1 | Recurso gratis | Calculadora de Costos por Ruta (decidida) | TAB 1 y TAB 2: test semáforo "¿Tu camión gana o pierde?" como propuesta | Usa la calculadora. Los TAB deberían actualizarse |
| 2 | Unidad de cálculo | Utilidad por servicio, con costos fijos por unidad | TAB 4: "hoja de rentabilidad por unidad" | Usa utilidad por servicio y por unidad. TAB 4 debería decirlo así |
| 3 | Semáforo | 15 preguntas Sí / A medias / No | TAB 4: criterios descriptivos por etapa | Usa las 15 preguntas. La tabla del TAB 4 queda como descripción de lo que significa cada color |
| 4 | Redes | Instagram como red principal del Mes 1 | TAB 1: Instagram, TikTok y YouTube se crean desde cero | Sin impacto en el kit |
| 5 | Diagnóstico "se descuenta" del Skool | (presentación y PDF anteriores) | TAB 4: sin descuento | El kit sigue sin descuento |

## Fuera del kit, por si se pregunta
Recurso gratis para captar contactos, video de venta, brochure, plantillas por etapa, comunidad Skool y SaaS. Ver `00_LEEME.md`.
