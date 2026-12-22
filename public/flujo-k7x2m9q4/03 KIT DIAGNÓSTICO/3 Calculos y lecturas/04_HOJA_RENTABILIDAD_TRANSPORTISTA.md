# 04 · Hoja de rentabilidad (transportista)

## Propósito
Calcular cuánto le deja realmente un servicio a una unidad y cuál es su tarifa mínima.

**Ya está armada en Excel:** hojas «Costos fijos» y «Calculadora de ruta» de `02 ENTREGABLES\3 Herramientas del servicio\04 Calculadora de Costos por Ruta - Diagnostico.xlsx`. Es la Calculadora gratuita (`04 Calculadora de Costos por Ruta.xlsx`, que no se toca) más lo que necesita el diagnóstico: la brecha y «lo que creías vs. lo que es». Miguel la comparte en pantalla durante la reunión y su resultado va al Informe (15).

## Principio de cálculo [Confirmado]
Miguel no calcula costo por km. Trata cada servicio como un proyecto: suma costos, asigna una utilidad esperada y de ahí sale la tarifa. El costo por km solo aparece como dato de referencia.

## Entradas
Del formulario 02 llegan cinco datos de la unidad principal: servicios al mes (F8), kilómetros (F10), tarifa (F11), situación del camión y cuota o valor (F13, F13a, F13b) y lo que creía que le quedaba (F12). Miguel los copia del correo con las respuestas del cliente a las celdas amarillas, antes de la reunión. El resto de los costos los carga en la reunión, con las facturas del cliente (que puede enviar por WhatsApp antes). Las celdas amarillas se pueden corregir en cualquier momento.

**Parámetro editable:** `margen_meta`. Valor inicial 25% (la referencia que dio Miguel; celda B29 de «Calculadora de ruta»). Miguel lo cambia en la reunión si hace falta.

## Módulo 1 · Costos fijos de una unidad (al mes)
| Variable | Qué es |
|---|---|
| `situacion_camion` | F13 (formulario): Ya está pagado / Lo estoy pagando / Alquilado |
| `cuota` | F13a (formulario). En 0 si el camión ya está pagado |
| `valor_camion` | F13b (formulario) o Miguel en la reunión. Valor de un camión equivalente hoy |
| `reventa` | Reunión. Lo que se recuperaría al venderlo (ejemplo: 30,000) |
| `vida_util_anios` | Reunión (ejemplo: 10 años) |
| `seguros` | Reunión (prorrateado al mes) |
| `permisos` | Reunión (prorrateado al mes) |
| `gps_telefonia` | Reunión |
| `cochera` | Reunión |
| `sueldo_chofer_fijo` | Reunión (solo si F7 = chofer fijo) |
| `administracion` | Reunión (administración y contador) |
| `otros_fijos` | Reunión |
| `servicios_mes` | F8 (veces que sale de verdad) |

**Cálculos**
- `reserva_renovacion = max(valor_camion − reventa, 0) / (vida_util_anios × 12)` (siempre se calcula)
- `reserva_que_cuenta = reserva_renovacion` solo si `situacion_camion` = «Ya está pagado»; si lo está pagando o es alquilado, 0 (la cuota o el alquiler ya cubren el camión)
- `fijo_total_mes = cuota + reserva_que_cuenta + seguros + permisos + gps_telefonia + cochera + sueldo_chofer_fijo + administracion + otros_fijos`
- `fijo_por_servicio = fijo_total_mes / servicios_mes` si `servicios_mes > 0`, si no 0
- Lectura: si la unidad sale menos veces, cada viaje carga más fijo.
- En «Calculadora de ruta» se muestra además la **tarifa mínima sin reserva** y lo que «parecería» ganar sin apartar para renovar, para que el cliente vea la diferencia.
- Comparativo en «Costos fijos»: costo de hoy, costo el día que termine de pagar (cuota 0 + reserva) y costo sin apartar nada.

## Módulo 2 · ¿Cuánto te deja este servicio?
| Variable | Qué es |
|---|---|
| `km` | F10 (formulario) |
| `tarifa` | F11 (formulario), sin IGV |
| `rendimiento_km_gal` | Reunión |
| `precio_galon` | Reunión |
| `frio_equipo` | Reunión (se omite si la carga es seca) |
| `peajes` | Reunión |
| `chofer_viaje` | Reunión (solo si F7 = chofer eventual) |
| `ayudante` | Reunión |
| `viaticos` | Reunión |
| `reserva_mant_km` | Lo ingresa Miguel en la reunión (reserva de mantenimiento por km) [FALTA: valor por defecto, definido por Miguel] |
| `otros_servicio` | Reunión |

**Cálculos (idénticos a la Calculadora gratuita)**
- `combustible = km / rendimiento_km_gal × precio_galon` si `rendimiento_km_gal > 0`, si no 0
- `mantenimiento_viaje = km × reserva_mant_km`
- `costo_total = combustible + frio_equipo + peajes + chofer_viaje + ayudante + viaticos + mantenimiento_viaje + otros_servicio + fijo_por_servicio`
- `utilidad = tarifa − costo_total` (antes de impuesto a la renta)
- `margen = utilidad / tarifa` si `tarifa > 0`, si no 0
- `tarifa_minima = costo_total / (1 − margen_meta)` si `margen_meta < 1`, si no 0
- `utilidad_mes = utilidad × servicios_mes` (supone que repite este mismo servicio)
- `costo_por_km = costo_total / km` si `km > 0` (solo referencia)
- `brecha = tarifa_minima − tarifa` (positivo = está cobrando de menos). Celda B34.

**Lo que creías vs. lo que es** (celdas B37 a B39)
- `creias` = F12, lo que el cliente creía que le quedaba en ese servicio. Se deja vacío si puso «No sé».
- `real = utilidad`
- `diferencia = real − creias`; negativo = ganaba menos de lo que creía. Si falta el dato, la hoja dice «Falta el dato».

**Semáforo del servicio**
| Condición | Color | Texto |
|---|---|---|
| `utilidad ≤ 0` | Rojo | "Pierdes" |
| `margen < margen_meta` | Amarillo | "Ganas menos de tu meta" |
| `margen ≥ margen_meta` | Verde | "Cumple tu meta" |

## Entrega al cliente (decisión del 21/12/2026)
El cliente recibe la Calculadora Diagnóstico **ya llena con sus números**, sin las columnas internas de Miguel. Se prepara a mano sobre una **copia** del archivo (el original no se toca):
1. En «Semáforo transportista» (o «Semáforo inversor»): pegar como valores el color final en la columna «Semáforo» y borrar «Ajuste de Miguel», «Color final» y «Motivo del ajuste». Borrar la hoja del otro perfil.
2. Cambiar los textos de «ejemplo» y «validar con Miguel» por textos para el cliente.
3. Guardarla como `[Cliente] - Calculadora de Costos por Ruta.xlsx` y revisar que no haya errores de fórmula antes de enviarla.

## Varias unidades
La hoja calcula **un servicio a la vez**. Para una flota de 2 o 3 unidades se repite el cálculo con el servicio de cada unidad y se anota el resultado en la tabla del Informe:

| Unidad | Tarifa actual | Costo total | Utilidad | Margen | Tarifa mínima | Utilidad al mes | Color |
|---|---|---|---|---|---|---|---|

La flota no tiene un único color. [FALTA] Decidir si se agrega a la Calculadora una hoja por unidad o si Miguel cambia los datos de la misma hoja en vivo.

## Cómo se usa en la reunión
1. Antes: Miguel copia a las celdas amarillas lo que llegó del formulario (F8, F10, F11, F12, F13).
2. En vivo: carga seguros, permisos, combustible, peajes y demás con las facturas del cliente. La utilidad, el margen, la tarifa mínima y el semáforo cambian solos.
3. Momento central: la sección «Lo que creías vs. lo que es».
4. Cierre: anota la brecha y los datos que quedaron por completar.

## Qué va al Informe (ver 09)
Tabla resumen por unidad, tarifa actual vs. tarifa mínima (con la brecha), utilidad al mes, el contraste entre lo que creía (F12) y lo que sale, y los datos que quedaron en "No sé" (marcados "Por completar"). Se copian a la plantilla `15 Informe Ruta Fija - plantilla.docx`.

## Caso de prueba (valores de ejemplo de la plantilla)
Entradas: cuota 2500, seguros 350, permisos 100, GPS 100, cochera 250, sueldo fijo 0, administración 200, otros 0, servicios al mes 12; km 180, tarifa 900, rendimiento 18, galón 17, frío 40, peajes 45, chofer 100, ayudante 60, viáticos 30, reserva 0.35 por km, otros 0, margen meta 25%.

Resultados esperados:
- `fijo_total_mes = 3500`; `fijo_por_servicio = 291.67`
- `combustible = 170`; `mantenimiento_viaje = 63`
- `costo_total = 799.67`
- `utilidad = 100.33`; `margen = 11.15%`
- `tarifa_minima = 1,066.22`
- `utilidad_mes = 1,204.00`
- `costo_por_km = 4.44`
- Semáforo: **Amarillo** (ganas menos de tu meta)

**Verificado en Excel (21/12/2026):** costo total 799.67, utilidad 100.33, margen 11.15% (la hoja lo muestra redondeado), tarifa mínima 1,066.22, brecha 166.22, utilidad al mes 1,204.00, costo por km 4.44 y semáforo amarillo. Con 250 como «lo que creías», la diferencia es −149.67.

## Pendiente
- [FALTA] Valor de la reserva de mantenimiento por km (lo define Miguel).
- [FALTA] Decidir si el IGV se maneja aparte. Por ahora todo va sin IGV.
- [FALTA] Si se agrega el punto de equilibrio (servicios necesarios para cubrir fijos): se aplaza hasta tener datos de los diagnósticos.
