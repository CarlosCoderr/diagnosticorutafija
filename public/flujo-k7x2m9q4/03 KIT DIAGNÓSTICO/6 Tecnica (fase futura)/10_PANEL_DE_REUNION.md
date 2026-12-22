# 10 · Panel de reunión

> **Estado (21/12/2026): el panel web no está construido y se aplaza.** Hoy Miguel hace la reunión con la Calculadora de Costos por Ruta - Diagnóstico (Excel), el guion de la reunión (11) y el Excel de respuestas. Este archivo queda como especificación para cuando se construya el panel.

## Propósito
La pantalla que Miguel comparte por Meet durante los 60 minutos. Junta en un solo lugar los datos del formulario, la hoja, la proyección, el semáforo y el plan, para que no abra ocho archivos distintos. Es una página web con acceso solo para Miguel (y quien él autorice).

## Modos
| Modo | Para qué | Qué se ve |
|---|---|---|
| **Preparación** | Los 20 a 30 minutos antes de la reunión | Todo: datos, cálculos, alertas de datos por completar y notas privadas |
| **Reunión (pantalla compartida)** | Durante la sesión | Solo lo que el cliente debe ver. Las notas privadas quedan ocultas |
| **Cierre** | Después de la sesión | Revisar el borrador del Informe, corregir y enviar |

## Pantallas de la reunión (siguen la guía de 60 minutos, archivo 11)

| Min | Pantalla | Qué hace | Controles de Miguel |
|---|---|---|---|
| 0–5 | **Apertura** | Muestra nombre, motivo y qué se va a llevar | Temporizador del bloque |
| 5–20 | **Su operación** | Resume el formulario (F5 a F8, F14, F20 y F21) | Editar cualquier dato; caja "Frases literales" (hasta 3, se guardan tal cual) |
| 20–35 | **Rentabilidad** | Hoja (04) en vivo: cambia un dato y se recalculan costo, utilidad y tarifa mínima. Aquí se cargan los costos con las facturas del cliente y se compara F12 (lo que creía que le quedaba) con la utilidad calculada. Solo para el inversor: proyección de caja (05) | Cambiar `margen_meta`; duplicar escenario; agregar un servicio |
| 35–45 | **Semáforo** | Las 5 etapas con su color y motivo (06 o 07). Las 5 preguntas del formulario ya vienen respondidas; Miguel hace aquí las otras 10 | Ajustar un color con motivo obligatorio |
| 45–55 | **Prioridades y plan** | Las 3 prioridades y las tareas por semana (08), ya propuestas | Reordenar, cambiar o quitar tareas; mover entre semanas |
| 55–60 | **Cómo seguir** | Resume qué hace solo y qué se trabaja acompañado | Ver texto antes de cerrar |

## Funciones transversales
- **Temporizador por bloque**, que avisa 1 minuto antes de terminar. No corta; solo avisa.
- **Guardado automático** de cada cambio, con historial (quién y cuándo).
- **Notas privadas** de Miguel por pantalla. Nunca aparecen en el Informe ni en el modo reunión.
- **Alerta de datos por completar:** cuenta los "No sé" y los muestra en la preparación.
- **Cambiar variante** (transportista, inversor) sin perder contacto y zona.
- **Botón "Terminar reunión":** pasa el estado a `reunion_realizada` y genera el borrador del Informe (09).

## Cierre
Pantalla donde Miguel ve el Informe en borrador, corrige lo que quiera, agrega una nota personal opcional y lo envía. Al enviar se pasa a `informe_enviado` y se prepara el mensaje de WhatsApp (13).

## Reglas
1. El modo reunión no muestra notas privadas ni datos de otros clientes.
2. Un cambio en un dato recalcula todo lo que depende de él al instante.
3. El panel es solo para Miguel. El cliente no entra; solo ve su Informe con su enlace.
4. Todo se guarda aunque la conexión se caiga unos segundos (autoguardado).

## Qué debe hacer especialmente bien
- Que los números cambien rápido mientras Miguel y el cliente conversan (es el momento "ah, mira").
- Que se lea bien en una pantalla compartida por Meet (texto grande, pocos elementos por pantalla).
- Que Miguel nunca pierda el hilo: siempre visible el bloque actual y el tiempo.

## Pendiente
- [FALTA] Quién más tiene acceso al panel (por ejemplo, un asistente).
- [FALTA] Si el panel funciona también en tablet o solo computadora.
- [FALTA] Diseño visual.
