# 02 · Formulario previo del transportista (versión corta)

Versión del 21/12/2026. Todo es **[Propuesta]**: Miguel valida las preguntas y la redacción.

## Para qué sirve
No recoge todos los números. Solo hace cuatro cosas:
1. Confirmar que el cliente encaja (1 a 3 camiones).
2. Dejar sus datos de contacto y su consentimiento.
3. Darle a Miguel lo mínimo para preparar la sesión (20 a 30 min) con una primera lectura.
4. Guardar al cliente hablando con sus propias palabras.

Los costos detallados y la mayor parte del semáforo se completan en la reunión, con las facturas delante.

## Reglas
- Celular primero. Una sección por pantalla. Se guarda y se retoma.
- 23 respuestas (22 más una según el caso del camión: cuota o valor), la mayoría de un toque. Tiempo estimado: 5 a 7 minutos [calibrar en el diagnóstico gratuito].
- Soles (S/), tarifas **sin IGV**. «No sé» permitido donde se indica; nunca bloquea.
- Español peruano, tuteo, sin jerga.

## Texto de bienvenida
> Este formulario toma unos 5 minutos. Sirve para que Miguel llegue a tu diagnóstico con tu situación ya leída. No necesitas tener todos los números: lo que no sepas, ponlo como «No sé» y lo vemos juntos en la reunión.

Aviso para quien responda sobre varios camiones: *«Responde pensando en tu camión principal (el que más trabaja). Los demás los vemos en la reunión.»*

## Sección 1 · Contacto
| ID | Pregunta | Tipo | Oblig. | Para qué sirve |
|---|---|---|---|---|
| F1 | Nombre completo | Texto | Sí | Saber quién es |
| F2 | WhatsApp | Teléfono | Sí | Enviarle enlace de la reunión y el informe |
| F3 | ¿Dónde operas? | Lista: Lima (Lurín, Ate, Callao, Puente Piedra u otro distrito), Huaral, Chincha, Trujillo, Arequipa, otra provincia (con texto) | Sí | Lima vs. provincia: Miguel aún no valida provincia |
| F4 | Acepto que Miguel use estos datos solo para mi diagnóstico | Casilla | Sí | Consentimiento (Ley 29733) |

## Sección 2 · Tu operación
| ID | Pregunta | Tipo | Oblig. | Para qué sirve |
|---|---|---|---|---|
| F5 | ¿Cuántos camiones tienes? | 1, 2, 3, más de 3 | Sí | Encaje. Si responde «más de 3»: «El diagnóstico está pensado para 1 a 3. Responde pensando en tu camión principal.» |
| F6 | ¿Qué carga mueve tu camión principal? | Refrigerada, congelada, seca, mixta | Sí | Define si aplican preguntas de frío |
| F7 | ¿Quién lo maneja? | Yo, chofer fijo, chofer eventual (por viaje) | Sí | Qué costos de chofer aplican; etapa Equipo |
| F8 | ¿Cuántos servicios hizo ese camión el último mes? | Número. Ayuda: «Cuenta cada vez que salió a trabajar de verdad.» | Sí | Con pocos servicios cada viaje carga más costo fijo |

## Sección 3 · Un servicio típico
Texto de entrada: *«Piensa en el servicio que más repites con tu camión principal.»*

| ID | Pregunta | Tipo | Oblig. | Para qué sirve |
|---|---|---|---|---|
| F9 | ¿Cuál es la ruta? | Texto. Ej.: Lima–Huaral, ida y vuelta | Sí | Contexto del cálculo |
| F10 | ¿Cuántos kilómetros son en total, contando el regreso? | Número aproximado | Sí | Combustible y mantenimiento por servicio |
| F11 | ¿Cuánto cobras por ese servicio? (sin IGV) | S/ | Sí | Tarifa actual |
| F12 | ¿Cuánto crees que te queda libre en ese servicio, después de pagar todos los gastos? | S/ o «No sé». Ayuda: «No te preocupes si no estás seguro: queremos tu primera impresión, no un cálculo.» | Sí | **Pregunta clave.** En la reunión se compara con el resultado real |

## Sección 4 · Tu camión y tus clientes
| ID | Pregunta | Tipo | Oblig. | Para qué sirve |
|---|---|---|---|---|
| F13 | ¿Cómo está tu camión principal? | Ya está pagado, es mío / Lo estoy pagando (cuotas o leasing) / Es de otra persona y le pago alquiler | Sí | Decide qué se pregunta después y cómo se hace la cuenta (ver abajo) |
| F13a | ¿Cuánto pagas de cuota al mes por ese camión? (si es alquilado: «de alquiler») | S/ o «No sé» | Solo si F13 es «Lo estoy pagando» o «Alquilado» | Costo fijo más grande de ese caso |
| F13b | ¿Cuánto crees que vale hoy tu camión, más o menos? | S/ o «No sé» | Solo si F13 es «Ya está pagado» | Base de la reserva para renovar el camión |
| F14 | ¿Tienes algún cliente fijo? | Sí, con contrato o acuerdo por escrito / Sí, pero sin nada escrito / No, solo servicios sueltos | Sí | Etapa Contratos |

## Sección 5 · Tu empresa hoy (5 preguntas del semáforo)
Respuestas: **Sí / A medias / No**. Una por etapa. Las otras 10 de las 15 (`06_SEMAFORO_TRANSPORTISTA.md`) se hacen en la reunión.

| ID | Etapa | Pregunta | Viene de |
|---|---|---|---|
| F15 | Base | ¿Sabes cuánto te deja cada servicio? | M01 |
| F16 | Unidad | ¿Haces mantenimiento preventivo con fechas? | M05 |
| F17 | Equipo | ¿La operación funciona si tú no estás? | M07 |
| F18 | Contratos | ¿Tienes una cotización formal lista para enviar? | M11 |
| F19 | Sistema | ¿Liquidas cada viaje? | M13 |

[Propuesta] La pregunta elegida por etapa es la que mejor refleja su etapa: Miguel puede cambiarla.

## Sección 6 · En tus palabras
| ID | Pregunta | Tipo | Oblig. | Uso |
|---|---|---|---|---|
| F20 | ¿Qué es lo que más te preocupa de tu operación hoy? | Texto libre | Sí | Se guarda tal cual como frase literal (TAB 3) |
| F21 | ¿Qué te gustaría lograr en los próximos 6 meses? | Texto libre | No (opcional) | Se muestra en el Informe |
| F22 | ¿Quieres preguntarle algo a Miguel? | Texto libre | No | Prepara la reunión |

## Pantalla final
> ¡Listo, [nombre]! Recibimos tu formulario. Voy a revisar tus respuestas antes de la reunión para que aprovechemos la hora completa. No tienes que mandarme nada antes: en la reunión te pediré ver tus facturas o estado de cuenta del último mes (combustible, cuota, mantenimiento). Si las tienes a la mano, avanzamos más rápido.

No hay botón para enviar documentos: pedir facturas por WhatsApp antes de la reunión genera demasiada fricción (decisión del 21/12/2026). Las facturas se piden y se miran durante la reunión.

## Qué pasa con lo que se quitó
| Antes | Ahora |
|---|---|
| 8 costos fijos (C1 a C8) | Solo la situación del camión y su cuota o valor (F13, F13a, F13b). El resto se completa en la reunión con las facturas |
| 12 datos del servicio (D2 a D14) | Solo ruta, km y tarifa (F9 a F11). El resto se completa en la reunión |
| 15 preguntas del semáforo | 5 aquí (F15 a F19), 10 en la reunión |
| Unidades 2 y 3 | Se ven en la reunión |

## Qué entra a cada pieza
- **Hoja de rentabilidad (04):** F8 → `servicios_mes`; F10 → `km`; F11 → `tarifa`; F13 → `situacion_camion`; F13a → `cuota`; F13b → `valor_camion`. El resto de los costos los carga Miguel en vivo.
- **Brecha «lo que creías vs. lo que es»:** F12 contra la `utilidad` calculada en la reunión.
- **Semáforo (06):** F15 a F19 (M01, M05, M07, M11, M13). Las otras 10 en la reunión.
- **Panel (10) e Informe (09):** F3, F14, F20, F21, F22.

## Mínimo para reunirse (reemplaza la regla de 01)
Contacto (F1, F2), consentimiento (F4), F5, F6, F7, F8, F10 y F11. Si falta algo 24 horas antes, se manda el recordatorio. La reunión puede hacerse sin F12, F13a ni F13b: Miguel los pregunta.

## Camión pagado o en cuotas (decisión del 21/12/2026)
Un camión pagado no es un camión gratis: se desgasta y hay que cambiarlo. Por eso F13 cambia la cuenta:

| Caso | Cuota | Reserva para renovar | Qué se conversa |
|---|---|---|---|
| Ya está pagado | 0 | Sí: (valor − reventa) ÷ (vida útil × 12) | Si aparta algo cada mes y si le conviene crecer |
| Lo está pagando | La del formulario | No (la cuota ya cubre el desgaste) | Si la cuota cabe aunque se caigan servicios |
| Alquilado | El alquiler | No | Si el alquiler deja margen |

Los datos de reventa y vida útil (valores de ejemplo: S/ 30,000 y 10 años) los pone Miguel en la reunión; **están pendientes de validar con Miguel** (ver 15).

## Entrega de datos
Sin Apps Script (decisión del 21/12/2026). Al terminar, el cliente toca «Enviar mis respuestas» y las respuestas llegan por correo a contacto@miguelchinchay.com (aclarado el 22/12/2026); el cliente no manda nada por WhatsApp. Falta conectar el servicio que reenvía el envío al correo (`ENDPOINT_RESPUESTAS` en `05 LANDING\app\config.js`). Miguel las revisa en ese correo antes de la reunión.

## Impacto en otras fichas
Ya actualizadas el 21/12/2026 para coincidir con este formulario: **00**, **01** (datos mínimos), **04** (entradas, cálculo por unidad y brecha F12), **06** (5 preguntas aquí y 10 en la reunión), **09** (informe), **10** (panel), **11** (guion), **13** (mensaje 2), **14** (entidades) y **15** (pendientes). Si cambia una pregunta de este formulario, revisar esas fichas.

## Tiempos de reunión
Con costos y semáforo en vivo, el bloque de rentabilidad (min 20 a 35) depende de que el cliente tenga sus facturas. Se calibra con el diagnóstico gratuito. Si no alcanza, se pasan 10 minutos de la preparación a la reunión.

## Pendiente
- [FALTA] Que Miguel valide las preguntas y las 5 del semáforo.
- [FALTA] Medir si 5 a 7 minutos es real.
- [FALTA] Plazo de caducidad del enlace.
- [FALTA] Validación legal de datos personales (Ley 29733).
