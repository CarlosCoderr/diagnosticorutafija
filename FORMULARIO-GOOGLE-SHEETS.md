# Conectar el formulario a una hoja de Google

Con esto, cada respuesta del formulario cae como una fila nueva en una hoja que Miguel ve desde su celular. Tarda unos 10 minutos y se hace una sola vez.

Archivo del script: `google-sheets/Codigo.gs`

## Instalación

1. **Crea la hoja.** Entra a sheets.google.com con la cuenta de Miguel (o la tuya, y se la compartes) y crea una hoja nueva. Ponle de nombre «Diagnóstico Ruta Fija – Respuestas».
2. **Abre el editor.** Menú *Extensiones > Apps Script*.
3. **Pega el código.** Borra lo que haya, pega todo `Codigo.gs` y guarda (ícono del disquete).
4. **(Opcional) Aviso por correo.** En la línea `var EMAIL_AVISO = '';` escribe el correo de Miguel para que le llegue un aviso por cada respuesta nueva.
5. **Prueba.** En la barra superior elige la función `probarEnvio` y toca *Ejecutar*. Google pide permisos la primera vez: *Revisar permisos > tu cuenta > Configuración avanzada > Ir a (proyecto) > Permitir*. Vuelve a la hoja: debe haber una pestaña «Respuestas» con una fila «Prueba Ruta Fija». Bórrala después.
6. **Publica.** *Implementar > Nueva implementación* > engranaje > *Aplicación web*.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - Toca *Implementar* y copia la **URL de la aplicación web** (termina en `/exec`).
7. **Comprueba la URL.** Pégala en el navegador: debe mostrar `{"ok":true,"mensaje":"Formulario Ruta Fija activo"}`.
8. **Conéctala a la web.** En la carpeta `05 LANDING` crea el archivo `.env.production` con una sola línea:
   ```
   NEXT_PUBLIC_FORM_ENDPOINT=https://script.google.com/macros/s/XXXXXXXX/exec
   ```
   Si publicas en Vercel, en lugar del archivo agrega esa misma variable en *Project > Settings > Environment Variables* y vuelve a desplegar.
9. **Vuelve a desplegar** (`npx next build` o un nuevo deploy en Vercel). Llena el formulario real una vez y confirma que aparece la fila.

La política de seguridad de la web (`app/layout.js` y `public/_headers`) ya autoriza `script.google.com` y `script.googleusercontent.com`; no hay que tocarla.

## Qué hace la hoja

- **Dos formularios, dos pestañas:** las respuestas del transportista caen en «Respuestas» y las del inversor en «Respuestas inversor». Cada una se crea sola con su propio orden de columnas. Para probar, ejecuta `probarEnvio` (transportista) y `probarEnvioInversor` (inversor).
- Crea sola la pestaña «Respuestas» con encabezados azul noche, primera fila y dos primeras columnas fijas.
- Agrega al final dos columnas de trabajo para Miguel: **estado** (Nuevo, Contactado, Reunión agendada, Reunión hecha, Cobrado, Descartado) y **notas_miguel**.
- Los números (`servicios_mes`, `km`, `tarifa_sin_igv`, `cuota_mensual`, `valor_camion`, `cree_que_le_queda`) llegan como número; si el cliente puso «No sé», llega como texto.
- Rechaza envíos falsos: revisa nombre, WhatsApp (9 dígitos que empiecen con 9), consentimiento, ruta, kilómetros, tarifa y preocupación. También frena a un mismo número que envíe más de 5 veces en una hora.
- Protege la hoja de fórmulas maliciosas: un texto que empiece con `=`, `+`, `-` o `@` se guarda como texto.

## Cómo se relaciona con la hoja de rentabilidad (ficha 04)

| Columna de la hoja | Entrada de la ficha 04 |
|---|---|
| `servicios_mes` | servicios_mes |
| `km` | km |
| `tarifa_sin_igv` | tarifa |
| `situacion_camion` | Si el camión ya está pagado, lo está pagando o es alquilado (F13) |
| `cuota_mensual` | cuota o alquiler (F13a); 0 si ya está pagado |
| `valor_camion` | valor aproximado del camión, solo si ya está pagado (F13b) |
| `cree_que_le_queda` | se compara en la reunión con la utilidad calculada |

## Si algo falla

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| La pantalla final dice «Falta un último paso» | La variable `NEXT_PUBLIC_FORM_ENDPOINT` está vacía en esa versión de la web | Revisa el paso 8 y vuelve a desplegar |
| No aparecen filas | El acceso no es «Cualquier persona» | *Implementar > Administrar implementaciones*, edita y corrige |
| Cambié el código y no cambia nada | Una implementación vieja sigue activa | *Implementar > Administrar implementaciones > editar > Versión nueva > Implementar* (la URL no cambia) |
| Aparece «demasiados envios» en el registro | Un mismo número envió 5 veces en una hora | Es el freno anti-spam; sube `MAX_POR_HORA_POR_WHATSAPP` si hace falta |

## Límites que conviene saber

- El formulario envía con `no-cors`: el navegador no puede leer la respuesta del script, así que si el script rechaza un envío la persona igual ve «¡Listo!». Por eso el aviso por correo y mirar la hoja los primeros días son parte de la prueba.
- La URL del script queda visible en la web. Es normal y es lo que usa cualquier formulario así; el script solo sabe agregar filas y valida lo que recibe, pero no tiene contraseña.
- Los datos personales (nombre, WhatsApp, cifras de la operación) quedan en la cuenta de Google de quien creó la hoja. La autorización de uso de datos (Ley 29733) sigue sin validar con un abogado.
