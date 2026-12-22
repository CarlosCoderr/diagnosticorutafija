# 05 · Proyección de caja al comprar una unidad

## Propósito
Responder la pregunta central de Miguel: **"Antes de comprar otro camión, revisa tu flujo de caja y proyéctalo."** Muestra mes a mes qué pasa con la plata si se compra una unidad, con el retraso con que paga el cliente. Es la versión web de la hoja "Flujo de caja" de la Calculadora existente.

> **Camión ya pagado:** en «Lo que te queda al mes con tus unidades actuales» el transportista no paga cuota, pero esa cifra debe descontar la reserva para renovar el camión (se calcula en «Costos fijos» de la Calculadora). Si no, el flujo se ve más holgado de lo que es.

## Quién la usa
- **Inversor:** es su herramienta principal (la operación actual es 0).
- **Transportista que quiere crecer:** la usa si el diagnóstico toca la compra de otra unidad.

## Cómo se paga la nueva unidad (decisión del 21/12/2026)
La hoja «Flujo de caja» del Excel tiene la lista «Cómo pagarías la nueva unidad»:
- **Financiada o leasing:** la cuota ya cubre el desgaste; la reserva es 0.
- **Al contado:** en «Inicial» va el precio completo y en «Cuota y fijos» solo los fijos. Se suma cada mes la reserva `(precio − reventa) ÷ (años × 12)` a lo que sale. Valores de ejemplo: reventa S/ 30,000 y 10 años (por validar con Miguel).
- La lectura amarilla compara la caja más baja con `cuota_y_fijos + reserva`.

## Entradas
| Variable | Qué es | Origen |
|---|---|---|
| `caja_hoy` | Plata disponible hoy | Inversor: IB3. Transportista: se pregunta en la reunión |
| `inicial_nueva` | Inicial de la nueva unidad | IB4 / reunión |
| `cuota_y_fijos_nueva` | Cuota y fijos al mes de la nueva unidad | IC7 + IC8 + IC9 / reunión |
| `tarifa_nueva` | Tarifa que cobra cada servicio de la nueva | ID3 o `tarifa` del módulo 2 de la hoja (04) |
| `neto_operacion_actual` | Lo que te queda al mes con tus unidades actuales | Transportista: de la hoja 04. Inversor: 0 |
| `retiro_personal` | Lo que sacas para tu casa al mes | Se pregunta en la reunión (ya no está en el formulario) |
| `meses_retraso` | Meses que tarda en pagarte el cliente (entero ≥ 0) | ID4 / reunión |
| `servicios_t` | Servicios de la nueva unidad en cada mes t = 1 a 12 | ID2 o escenario que arma Miguel |
| `costo_total` y `fijo_por_servicio` | Salen del módulo 2 de la hoja 04 | 04 |

**Costo variable por servicio:** `costo_variable = costo_total − fijo_por_servicio`. Es lo que sale en cada viaje además del fijo, y se paga el mismo mes.

## Lógica (12 meses)
Para cada mes `t` de 1 a 12:

- `entra_t = neto_operacion_actual + (si t > meses_retraso: servicios_(t − meses_retraso) × tarifa_nueva; si no, 0)`
- `sale_t = cuota_y_fijos_nueva + retiro_personal + servicios_t × costo_variable + (si t = 1: inicial_nueva; si no, 0)`
- `caja_t = caja_(t−1) + entra_t − sale_t`, con `caja_0 = caja_hoy`

**Resultado**
- `caja_mas_baja = mínimo de caja_t en los 12 meses`
- Lectura:

| Condición | Color | Texto |
|---|---|---|
| `caja_mas_baja < 0` | Rojo | "Te quedas sin caja. No compres todavía." |
| `0 ≤ caja_mas_baja < cuota_y_fijos_nueva` | Amarillo | "Colchón menor a un mes de la nueva unidad." |
| `caja_mas_baja ≥ cuota_y_fijos_nueva` | Verde | "La caja aguanta este escenario." |

Supuesto: la operación actual entra cobrada cada mes; solo la nueva cobra con el retraso indicado.

## Escenarios que Miguel puede mostrar en vivo [Propuesta]
1. **Base:** los servicios `servicios_t` que el cliente dice que logrará.
2. **Sin contrato:** menos servicios en los primeros meses (la frase "un camión sin contrato es un gasto con ruedas").
3. **Con contrato:** más servicios desde el mes 1, porque la frecuencia ya está asegurada.

El panel permite duplicar el escenario base y cambiar la fila de servicios para comparar dos curvas en el mismo gráfico.

## Qué muestra la pantalla
- Tabla de 12 meses: servicios, entra, sale, caja al final.
- Gráfico de la caja mes a mes, con una línea en 0.
- Indicador "Caja más baja del año" con el color y el texto de la lectura.

## Qué va al Informe (ver 09)
La lectura (color y texto), la caja más baja y en qué mes ocurre, y una línea que dice qué supuesto de servicios se usó.

## Caso de prueba (valores de ejemplo de la plantilla)
Entradas: `caja_hoy` 15000; `inicial_nueva` 12000; `cuota_y_fijos_nueva` 4000; `tarifa_nueva` 900; `neto_operacion_actual` 4000; `retiro_personal` 3000; `meses_retraso` 1; `costo_variable` 508 (costo total 799.67 menos fijo por servicio 291.67, del caso de prueba de 04). Servicios por mes: 2, 4, 6, 8, 10, 10, 12, 12, 12, 12, 12, 12.

Cajas al final de cada mes, esperadas: −1,016 · −4,248 · −6,696 · −8,360 · −9,240 · −8,320 · −8,416 · −6,712 · −5,008 · −3,304 · −1,600 · +104.

- `caja_mas_baja = −9,240` (mes 5)
- Lectura: **Rojo**, "Te quedas sin caja. No compres todavía."

## Pendiente
- [FALTA] Valor de `meses_retraso` por defecto (lo define Miguel).
- [FALTA] Confirmar con Miguel si 12 meses es el horizonte correcto.
- [FALTA] Si se incluye el cálculo de "meses para recuperar la inversión": se aplaza hasta tener datos de los diagnósticos.
