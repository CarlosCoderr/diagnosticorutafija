# 03 · Formulario previo del inversor

## Propósito
Para quien todavía no tiene camión o quiere comprar su primera unidad (o la siguiente). Alimenta la proyección de caja (Flujo de caja de la Calculadora de Costos por Ruta) y el semáforo adaptado (07). Es la variante del formulario 02: mismo diseño, mismas reglas de tono y los mismos campos validados.

**Ya está armado como página web:** `/formulario-inversor` en la landing (código en `05 LANDING\app\formulario-inversor`). Al enviar, las respuestas llegan por correo a contacto@miguelchinchay.com (igual que el transportista; el correo indica que es del inversor). Falta conectar el envío al correo (`ENDPOINT_RESPUESTAS`).

Las preguntas son **[Propuesta]**: Miguel las valida en la llamada. El precio (S/ 300) ya está confirmado.

## Reglas de diseño (iguales al formulario 02)
- 6 pasos, unos 5 minutos, celular primero, una sección por pantalla.
- Se guarda solo y se retoma. «No sé» permitido en los montos que el cliente puede ignorar.
- Soles sin IGV. Preguntas obligatorias con asterisco rojo; las opcionales dicen «(opcional)».
- Cada campo acepta solo lo que corresponde: nombre solo letras, WhatsApp 9 números, montos solo números, servicios solo números.
- Cada paso explica para qué se pregunta.
- Se envía con el enlace público fijo, no hay enlace único por cliente.

## Los 6 pasos (26 respuestas)

**1 · Contacto.** Igual al transportista: nombre, WhatsApp, zona («¿Dónde piensas operar?») y consentimiento.

**2 · Tu punto de partida**
| ID | Pregunta | Tipo | Obligatoria |
|---|---|---|---|
| IB1 | ¿Cuál es tu situación? | Aún no tengo camión / Manejo para otro y quiero independizarme / Ya tengo uno y quiero comprar otro | Sí |
| IB2 | ¿Cuánto conoces del transporte de carga? | Nada / Algo / Trabajo en el rubro | Sí |
| IB6 | ¿En qué plazo piensas comprar? | Menos de 1 mes / 1 a 3 / 3 a 6 / Sin fecha | Sí |
| IB3 | ¿Con cuánto dinero cuentas hoy para esto? | S/ (0 si no tiene) | Sí |
| IB4 | ¿Cuánto puedes poner de inicial? | S/ (no puede pasar de IB3) | Sí |

**3 · La unidad que evalúas**
| ID | Pregunta | Tipo | Obligatoria |
|---|---|---|---|
| IC1 | ¿Qué tipo de carga quieres mover? | Refrigerada / Congelada / Seca / Mixta / No sé | Sí |
| IC2 | ¿Qué tipo de unidad estás evaluando? | Isotermo / Frigorífico / Furgón / Otro / No sé | Sí |
| IC5 | ¿Cuál es el precio aproximado de la unidad? | S/ o «No sé» | Sí |
| IC6 | ¿Cómo la pagarías? | Al contado / Financiada / Leasing | Sí |
| IC7 | ¿Cuánto sería la cuota mensual aproximada? | S/ o «No sé». Solo aparece si IC6 no es contado | Sí, si aparece |

**4 · Tu primer cliente**
| ID | Pregunta | Tipo | Obligatoria |
|---|---|---|---|
| ID1 | ¿Tienes algún cliente o compromiso de servicios antes de comprar? | Ninguno / En conversaciones / Compromiso firmado o por escrito | Sí |
| ID2 | ¿Cuántos servicios al mes esperas hacer? | Número (0 a 99) o «No sé» | Sí |
| ID3 | ¿Qué tarifa por servicio esperas cobrar? | S/ sin IGV o «No sé» | Sí |

**5 · Tu preparación (semáforo, una pregunta por etapa; Sí / A medias / No)**
| Etapa | Pregunta | ID del semáforo (07) |
|---|---|---|
| Base | ¿Sabes cuánto te dejaría cada servicio con la unidad que piensas comprar? | M-I01 |
| Unidad | ¿Sabes qué mantenimiento preventivo necesita y cuánto cuesta? | M-I05 |
| Equipo | ¿Tienes definido quién manejaría la unidad? | M-I07 |
| Contratos | ¿Tienes una cotización formal lista para enviar? | M-I11 |
| Sistema | ¿Sabes cómo liquidarías cada viaje? | M-I13 |

**6 · En tus palabras**
| ID | Pregunta | Obligatoria |
|---|---|---|
| IG1 | ¿Qué es lo que más te preocupa de tu operación hoy? (en el inversor, adaptado a «de comprar») | Sí |
| IG2 | ¿Qué te gustaría lograr en los próximos 6 meses? | No |
| IG3 | ¿Quieres preguntarle algo a Miguel? | No |

## Lo que pasa a la reunión
Lo que ya no se pregunta en el formulario se completa con Miguel en la reunión, para que el formulario sea corto:
- Las otras 10 preguntas del semáforo adaptado (07).
- Costos fijos de la unidad que evalúa: seguros, permisos, chofer fijo y otros (antes IC8 e IC9).
- Capacidad en TM y si es nueva o usada (antes IC3 e IC4).
- Meses que tarda el cliente en pagar (antes ID4); el valor sugerido lo define Miguel.
- Costos de un servicio: kilómetros, combustible, peajes, ayudante, viáticos y mantenimiento (antes sección E).

## Salidas
- **Hacia el Flujo de caja:** IB3, IB4, IC5 a IC7, ID1 a ID3.
- **Hacia el semáforo (07):** las 5 respuestas del paso 5.
- **Hacia el informe (09):** IB1, IB2, IB6, IG1, IG2, IG3.

## Pendiente
- [FALTA] Confirmar con Miguel si el diagnóstico del inversor mantiene las mismas 5 etapas.
- [Confirmado 21/12/2026] El diagnóstico cuesta S/ 300 para cualquier perfil. La landing ya recibe a este público.
- [FALTA] Si el inversor necesita su propia versión del plan de 30 días (las tareas de inversor están en la ficha 08).
