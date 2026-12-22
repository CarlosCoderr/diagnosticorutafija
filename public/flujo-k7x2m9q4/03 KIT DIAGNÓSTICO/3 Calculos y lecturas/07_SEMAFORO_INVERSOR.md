# 07 · Semáforo de las 5 etapas (inversor)

## Propósito
La misma herramienta de `06_SEMAFORO_TRANSPORTISTA.md`, con preguntas adaptadas a quien todavía no opera una unidad. Mantiene las 5 etapas de Ruta Fija y la misma regla de cálculo, así el motor es uno solo.

Todo este archivo es **[Propuesta]**. Miguel define la adaptación en la llamada (en TAB 4 figura como pendiente).

## Motor
Idéntico a 06: respuestas Sí / A medias / No con 1 / 0.5 / 0 puntos, mismos umbrales de color, mismo ajuste de Miguel con motivo y misma regla de "primera etapa en rojo, de arriba hacia abajo".

## Preguntas adaptadas (se responden en el formulario 03, sección F)
| ID | Etapa | Pregunta |
|---|---|---|
| M-I01 | Base | ¿Sabes cuánto te dejaría cada servicio con la unidad que piensas comprar? |
| M-I02 | Base | ¿Proyectaste tu caja de los primeros meses después de comprar? |
| M-I03 | Base | ¿Tu empresa está formalizada o sabes cómo formalizarla? |
| M-I04 | Unidad | ¿Sabes qué tipo de unidad necesita la carga que quieres mover? |
| M-I05 | Unidad | ¿Sabes qué mantenimiento preventivo necesita y cuánto cuesta? |
| M-I06 | Unidad | ¿Sabes qué permisos y seguros necesitas para operar? |
| M-I07 | Equipo | ¿Tienes definido quién manejaría la unidad? |
| M-I08 | Equipo | ¿Tienes reemplazo si falta el chofer? |
| M-I09 | Equipo | ¿Sabes cómo vas a supervisar al chofer y a los ayudantes sin estar tú? |
| M-I10 | Contratos | ¿Tienes al menos un cliente o compromiso de servicios antes de comprar? |
| M-I11 | Contratos | ¿Tienes una cotización formal lista para enviar? |
| M-I12 | Contratos | ¿Sabes qué requisitos pide la empresa a la que quieres entrar? |
| M-I13 | Sistema | ¿Sabes cómo liquidarías cada viaje? |
| M-I14 | Sistema | ¿Sabes cómo controlarías la temperatura de la carga? (si es seca: "No aplica") |
| M-I15 | Sistema | ¿Revisarías tus números cada mes, en una fecha fija? |

## En el Excel
Ya está armado en la hoja «Semáforo inversor» de `04 Calculadora de Costos por Ruta - Diagnostico.xlsx` (mismas fórmulas que «Semáforo transportista», con estas 15 preguntas y su «Por qué»). Muestra también la lectura de caja de «Flujo de caja». Las preguntas siguen **por validar con Miguel**.

## Segunda lectura: ¿la caja aguanta?
Aparte del semáforo, el diagnóstico del inversor muestra la lectura de la proyección de caja (05):
- **Rojo:** "Te quedas sin caja. No compres todavía."
- **Amarillo:** "Colchón menor a un mes de la nueva unidad."
- **Verde:** "La caja aguanta este escenario."

El Informe pone las dos lecturas lado a lado: **semáforo de las 5 etapas** (qué le falta aprender) y **lectura de caja** (si hoy le conviene comprar). Un inversor puede tener etapas en verde y caja en rojo, y eso hay que decírselo con claridad.

## Pendiente
- [FALTA] Validar con Miguel la adaptación de cada pregunta.
- [FALTA] Definir si M-I10 (cliente antes de comprar) pesa más que las demás, por la regla "primero el contrato, después el camión".
