'use client';
import { Texto, Area, Lista, Opciones, Casilla } from '../formulario-comun/campos';
import { ZONAS, OTRA_PROVINCIA, CAMIONES, QUIEN, CLIENTE, SITUACION, PAGO_DIAS, RESPUESTAS, PREGUNTAS } from './datos';

export function Contacto({ d, set, err, zonaLabel = '¿Dónde operas?' }) {
  const c = d.contacto;
  return (
    <>
      <Texto req filtro="letras" ruta="contacto.nombre" valor={c.nombre} set={set} err={err} label="Nombre completo" ayuda="Solo letras." auto="name" />
      <Texto req filtro="whatsapp" ruta="contacto.whatsapp" valor={c.whatsapp} set={set} err={err} label="Tu WhatsApp" prefijo="+51" ayuda="9 números como máximo, sin espacios ni signos. Ejemplo: 987654321" tipo="tel" modo="numeric" auto="tel-national" maxLength={9} placeholder="987654321" />
      <Lista req ruta="contacto.zona" valor={c.zona} set={set} err={err} label={zonaLabel} opciones={ZONAS} />
      {c.zona === OTRA_PROVINCIA && (
        <Texto req filtro="letras" ruta="contacto.zonaOtra" valor={c.zonaOtra} set={set} err={err} label="¿En qué provincia?" />
      )}
      <Casilla req ruta="contacto.acepto" valor={c.acepto} set={set} err={err}>
        Acepto que Miguel use estos datos solo para mi diagnóstico.
      </Casilla>
    </>
  );
}

function Operacion({ d, set, err }) {
  const o = d.operacion;
  return (
    <>
      <Opciones req ruta="operacion.camiones" valor={o.camiones} set={set} err={err} label="¿Cuántos camiones tienes?" lista={CAMIONES} />
      {o.camiones === 'mas' && (
        <p className="fm-aviso">El diagnóstico está pensado para 1 a 3 camiones. Responde pensando en tu camión principal; los demás los vemos juntos en la reunión.</p>
      )}
      <Texto req filtro="ruta" ruta="operacion.camion" valor={o.camion} set={set} err={err} label="¿Qué camión es el principal y de qué año?" ayuda="Ejemplo: Hino frigorífico 5 TM, 2019" maxLength={80} />
      <Texto req filtro="ruta" ruta="operacion.carga" valor={o.carga} set={set} err={err} label="¿Qué carga mueve tu camión principal?" ayuda="Ejemplo: pollo refrigerado, abarrotes, fruta" maxLength={80} />
      <Opciones req ruta="operacion.quien" valor={o.quien} set={set} err={err} label="¿Quién lo maneja?" lista={QUIEN} variante="columna" />
      <Texto req filtro="entero2" ruta="operacion.servicios" valor={o.servicios} set={set} err={err} label="¿Cuántos servicios hizo ese camión el último mes?" ayuda="Solo números. Cuenta cada vez que salió a trabajar de verdad." modo="numeric" sufijo="servicios" maxLength={2} />
    </>
  );
}

function Servicio({ d, set, err }) {
  const s = d.servicio;
  return (
    <>
      <p className="fm-intro">Piensa en el servicio que más repites con tu camión principal.</p>
      <Texto req filtro="ruta" ruta="servicio.ruta" valor={s.ruta} set={set} err={err} label="¿Cuál es la ruta?" ayuda="Ejemplo: Lima – Huaral, ida y vuelta" maxLength={120} />
      <Texto filtro="entero4" ruta="servicio.km" valor={s.km} set={set} err={err} ns label="¿Cuántos kilómetros son en total, contando el regreso? (opcional)" ayuda="Solo números, aproximado. Ejemplo: 180" modo="numeric" sufijo="km" maxLength={4} />
      <Texto req filtro="decimal" ruta="servicio.tarifa" valor={s.tarifa} set={set} err={err} label="¿Cuánto cobras por ese servicio?" ayuda="Solo números, sin IGV. Ejemplo: 900" modo="decimal" prefijo="S/" />
      <Texto
        req filtro="decimal" ruta="servicio.libre" valor={s.libre} set={set} err={err} ns modo="decimal" prefijo="S/"
        label="¿Cuánto crees que te queda libre en ese servicio, después de pagar todos los gastos?"
        ayuda="No te preocupes si no estás seguro: quiero tu primera impresión, no un cálculo. En la reunión lo comparamos con lo que salga de tus números."
      />
    </>
  );
}

function Clave({ d, set, err }) {
  const c = d.clave;
  return (
    <>
      <Opciones req ruta="clave.situacion" valor={c.situacion} set={set} err={err} label="¿Cómo está tu camión principal?" lista={SITUACION} variante="columna" />
      {(c.situacion === 'pagando' || c.situacion === 'alquilado') && (
        <Texto req filtro="decimal" ruta="clave.cuota" valor={c.cuota} set={set} err={err} ns modo="decimal" prefijo="S/" label={c.situacion === 'alquilado' ? '¿Cuánto pagas de alquiler al mes por ese camión?' : '¿Cuánto pagas de cuota al mes por ese camión?'} ayuda="Solo números. Ejemplo: 2500." />
      )}
      {c.situacion === 'pagado' && (
        <Texto req filtro="decimal" ruta="clave.valor" valor={c.valor} set={set} err={err} ns modo="decimal" prefijo="S/" label="¿Cuánto crees que vale hoy tu camión, más o menos?" ayuda="Un monto aproximado. Me sirve para calcular cuánto conviene apartar cada mes para renovarlo." />
      )}
      <Texto req filtro="decimal" ruta="clave.plata" valor={c.plata} set={set} err={err} ns modo="decimal" prefijo="S/" label="¿Con cuánta plata cuentas hoy para operar o para un imprevisto?" ayuda="Un monto aproximado. Si no tienes, escribe 0." />
      <Opciones req ruta="clave.cliente" valor={c.cliente} set={set} err={err} label="¿Tienes algún cliente fijo?" lista={CLIENTE} variante="columna" />
      <Opciones req ruta="clave.diasPago" valor={c.diasPago} set={set} err={err} label="¿En cuántos días te pagan normalmente?" lista={PAGO_DIAS} />
    </>
  );
}

function Empresa({ d, set, err }) {
  return (
    <>
      {PREGUNTAS.map((p) => (
        <Opciones req key={p.id} ruta={`semaforo.${p.id}`} valor={d.semaforo[p.id]} set={set} err={err} label={p.texto} lista={RESPUESTAS} variante="tres" />
      ))}
    </>
  );
}

export function Palabras({ d, set, err }) {
  const p = d.palabras;
  return (
    <>
      <Area req maxLength={1000} ruta="palabras.g1" valor={p.g1} set={set} err={err} label="¿Qué es lo que más te preocupa de tu operación hoy?" ayuda="Escríbelo como se lo dirías a un colega." />
      <Area req maxLength={1000} ruta="palabras.g2" valor={p.g2} set={set} err={err} label="¿Qué te gustaría lograr en los próximos 12 meses?" />
      {/* Campo trampa: las personas no lo ven; los robots sí lo llenan */}
      <div className="fm-trampa" aria-hidden="true">
        <label>No llenes este campo <input type="text" tabIndex={-1} autoComplete="off" value={d.web} onChange={(e) => set('web', e.target.value)} /></label>
      </div>
    </>
  );
}

export const COMPONENTES = {
  contacto: Contacto,
  operacion: Operacion,
  servicio: Servicio,
  clave: Clave,
  empresa: Empresa,
  palabras: Palabras,
};
