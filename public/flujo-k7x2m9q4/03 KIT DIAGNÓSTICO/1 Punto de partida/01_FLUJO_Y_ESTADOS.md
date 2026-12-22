# 01 · Flujo completo y estados

## Propósito
Dejar claro qué pasa, en qué orden, quién lo hace y con qué herramienta del kit, desde que alguien pide un diagnóstico hasta que recibe el Informe.

## Las tres variantes
| Variante | Quién | Pago | Formulario | Hoja y caja | Semáforo |
|---|---|---|---|---|---|
| **Transportista** | Dueño de 1 a 3 camiones | S/ 300 [Confirmado] | 02 | 04 (y 05 si quiere crecer) | 06 |
| **Inversor** | Quien aún no tiene camión | S/ 300 [Confirmado: mismo precio para cualquier perfil] | 03 | 05 | 07 |
| **Diagnóstico gratuito** | 1 persona de la red de Miguel (2 si hay tiempo) | Sin costo | 02 o 03 según el perfil | Igual que la variante que le corresponda | Igual |

El diagnóstico gratuito usa las mismas piezas que el diagnóstico de pago. Así se prueba el kit completo antes del primer cobro y se calibran los tiempos.

## Recorrido paso a paso (flujo actualizado, 22/12/2026)

Desde el lado del cliente son cuatro pasos: toca el botón, elige su día y hora en el calendario de reservas, paga y llena el formulario, y entra a la reunión. Hay un solo botón: lleva a WhatsApp, y desde ahí el agente manda el enlace del calendario.

| # | Paso | Quién | Herramienta | Salida |
|---|---|---|---|---|
| 1 | Llega a la landing y toca el **único botón**. Se abre WhatsApp con un mensaje ya escrito (1 hora por Meet, S/ 300). Después, también por videos | Cliente | Landing + WhatsApp | Conversación abierta |
| 2 | **Conversación corta.** El agente saluda, explica cómo funciona, resuelve dudas y envía el **enlace del calendario de reservas**. Ya no pregunta el caso ni ofrece horarios | Agente | Agente de WhatsApp (guion en `02 ENTREGABLES\4 Guiones\16`) | Cliente con el enlace del calendario |
| 3 | **Reserva en el calendario.** El cliente elige día y hora (solo horarios libres del calendario de Miguel), deja sus datos básicos (nombre, WhatsApp, correo) y **marca si es transportista o inversor**. Le llega un correo de confirmación con el **enlace de Meet**, que también se manda por WhatsApp | Cliente + sistema de reservas | Calendario de reservas propio, conectado a Google Calendar [FALTA: enlace] | Cita reservada a la espera del pago y perfil definido |
| 4 | **Un solo mensaje por WhatsApp, enviado por el sistema al terminar la reserva:** datos de Yape o transferencia + enlace del formulario que corresponde al perfil marcado. El cliente paga, manda la captura y llena el formulario en el orden que quiera. Se explica que llenarlo antes sirve para aprovechar la hora | Sistema + cliente | Yape / transferencia [FALTA: datos de pago] + `/formulario-transportista` o `/formulario-inversor` | Pago hecho y respuestas enviadas por WhatsApp (se pasan al Excel) |
| 5 | **Miguel confirma el pago** (le llega la notificación de Yape). El agente responde «Pago confirmado, tu espacio es el [día] a las [hora]» (el enlace de Meet ya lo recibió al reservar). Si no paga en 24 horas, se libera el espacio | Miguel + agente | Yape | Cita confirmada |
| 6 | **Preparación:** Miguel lee las respuestas y deja listo el material para proyectar | Miguel | Correo con las respuestas + Calculadora Diagnóstico | Todo listo antes de entrar |
| 7 | **Reunión por Meet** (1 hora), con contexto. Miguel comparte pantalla | Miguel + cliente | Guion (11), Calculadora de Costos por Ruta (versión Diagnóstico, archivo 04), Plan (14) | Costos completos, semáforo, 3 prioridades |
| 8 | **Después:** informe de 2 páginas, plan de 30 días y su Calculadora con sus números (copia sin columnas internas, ver 04), que Miguel aprueba y el agente envía; seguimiento a los 30 días | Miguel + agente | Informe (15), Plan (14) | Cliente sabe qué hacer |
| 9 | Invitación al acompañamiento constante en la plataforma Skool | Miguel | Skool [FALTA: precio y fecha de apertura] | Cliente decide si se une |

**El material se prepara antes de la reunión.** Lo que se proyecta (Calculadora de Costos por Ruta con la hoja de rentabilidad y el semáforo, plan, informe) tiene que estar listo antes de que el cliente entre, para mostrarlo sin buscar nada.

**Qué formulario se envía.** Lo define el perfil que el cliente marca en el calendario; el sistema manda el que corresponde. Si se equivocó de perfil, el agente le manda el enlace del formulario correcto.

**Agenda.** El calendario de reservas está conectado al Google Calendar de Miguel, muestra solo horarios libres y por eso no hay dobles reservas. La cita queda reservada a la espera del pago y se libera a las 24 horas si no llega.

**Facturas y cotizaciones.** No se piden antes de la reunión (en Perú casi nadie las manda por WhatsApp y genera fricción). Se piden y se miran durante la reunión.

**Pendientes de este flujo**
- [FALTA] Enlace del calendario de reservas (para el mensaje del agente y para la landing, si se quiere).
- [Confirmado 22/12] El sistema crea el Meet con cada reserva y lo manda por correo y por WhatsApp. [FALTA] Decidir qué pasa si el espacio se libera por falta de pago: la reserva debe cancelarse en el calendario para que el enlace deje de servir.
- [FALTA] Confirmar que el sistema valida el WhatsApp al reservar (un número mal escrito no recibe el formulario) y que avisa a Miguel de cada reserva.
- [FALTA] Datos de pago (número de Yape o cuenta).
- [FALTA] Cómo se avisa al agente de que Miguel confirmó el pago (a mano o automático).
- [FALTA] Texto del paso 9, que depende de que Skool abra.

Los tiempos son estimaciones. El diagnóstico gratuito da la primera medida (ver 12).

## Estados del cliente

| Estado | Significa | Pasa al siguiente cuando |
|---|---|---|
| `contacto_iniciado` | Escribió por WhatsApp | Recibe el enlace del calendario |
| `fecha_agendada` | Reservó en el calendario: eligió horario y marcó su perfil (transportista o inversor) | El sistema le manda datos de pago y formulario |
| `pago_pendiente` | Falta pagar (solo de pago); se libera a las 24 horas | Miguel confirma el pago |
| `formulario_enviado` | Tiene su enlace (el sistema lo manda junto con los datos de pago, al terminar la reserva) | Empieza a llenar |
| `formulario_en_curso` | Empezó pero no terminó | Envía el formulario |
| `formulario_completo` | Datos listos | Llega la reunión |
| `reunion_realizada` | Ya se hizo la sesión | Se arma el informe |
| `informe_en_revision` | Borrador listo, Miguel lo revisa | Miguel lo aprueba |
| `informe_enviado` | El cliente lo recibió | Pasan 30 días |
| `seguimiento_hecho` | Revisión del día 30 realizada | — |
| `cancelado` | Se canceló en cualquier punto | — |

En el diagnóstico gratuito se omite `pago_pendiente`.

## Reglas
1. **No hay reunión sin datos mínimos.** Mínimo para reunir (formulario 02): contacto y consentimiento (F1, F2, F4), número de camiones, carga, quién maneja y servicios al mes (F5 a F8), y kilómetros y tarifa del servicio típico (F10, F11). Si falta algo 24 horas antes, se manda el recordatorio (13). Los costos detallados, las 10 preguntas restantes del semáforo y las unidades 2 y 3 se completan en la reunión, con las facturas del cliente. Si aun así falta lo mínimo, Miguel decide si lo completa en la reunión (le toma más tiempo) o la reprograma.
2. **El Informe no se envía sin la revisión de Miguel.** El sistema genera el borrador; Miguel lo aprueba.
3. **El pago no da derecho a ningún descuento ni crédito** hacia otros productos [Confirmado].
4. **El formulario tiene un enlace público fijo** (`/formulario-transportista` y `/formulario-inversor`). No hay cuentas ni contraseñas para el cliente.
5. **Si el cliente marcó el perfil equivocado o llenó el formulario que no era**, el agente le manda el enlace del formulario correcto (en el futuro, Miguel podrá cambiar la variante desde el panel) sin perder los datos que ya sirven (contacto, zona).

## Qué pasa cuando no encaja
- Más de 3 unidades: se le avisa que el diagnóstico está pensado para 1 a 3. El formulario se responde sobre su camión principal y las demás se evalúan en la reunión, hasta 3 en total [Propuesta].
- Quiere contratar transporte o pedir trabajo (no es cliente): se pasa a una persona, como en el flujo de WhatsApp existente.
- Pide asesoría legal, tributaria o sanitaria: el diagnóstico no la incluye. No se da.
