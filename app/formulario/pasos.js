'use client';
import { Texto, Area, Lista, Opciones, Casilla } from './campos';
import { ZONAS, OTRA_PROVINCIA, CAMIONES, CARGAS, QUIEN, CLIENTE, RESPUESTAS, PREGUNTAS } from './datos';

function Contacto({ d, set, err }) {
  const c = d.contacto;
  return (
    <>
      <Texto ruta="contacto.nombre" valor={c.nombre} set={set} err={err} label="Nombre completo" auto="name" maxLength={80} />
      <Texto ruta="contacto.whatsapp" valor={c.whatsapp} set={set} err={err} label="Tu WhatsApp" ayuda="Ejemplo: 987 654 321" tipo="tel" modo="tel" auto="tel-national" />
      <Lista ruta="contacto.zona" valor={c.zona} set={set} err={err} label="¿Dónde operas?" opciones={ZONAS} />
      {c.zona === OTRA_PROVINCIA && (
        <Texto ruta="contacto.zonaOtra" valor={c.zonaOtra} set={set} err={err} label="¿En qué provincia?" />
      )}
      <Casilla ruta="contacto.acepto" valor={c.acepto} set={set} err={err}>
        Acepto que Miguel use estos datos solo para mi diagnóstico.
      </Casilla>
    </>
  );
}

function Operacion({ d, set, err }) {
  const o = d.operacion;
  return (
    <>
      <Opciones ruta="operacion.camiones" valor={o.camiones} set={set} err={err} label="¿Cuántos camiones tienes?" lista={CAMIONES} />
      {o.camiones === 'mas' && (
        <p className="fm-aviso">El diagnóstico está pensado para 1 a 3 camiones. Responde pensando en tu camión principal; los demás los vemos juntos en la reunión.</p>
      )}
      <Opciones ruta="operacion.carga" valor={o.carga} set={set} err={err} label="¿Qué carga mueve tu camión principal?" lista={CARGAS} />
      <Opciones ruta="operacion.quien" valor={o.quien} set={set} err={err} label="¿Quién lo maneja?" lista={QUIEN} variante="columna" />
      <Texto ruta="operacion.servicios" valor={o.servicios} set={set} err={err} label="¿Cuántos servicios hizo ese camión el último mes?" ayuda="Cuenta cada vez que salió a trabajar de verdad." modo="numeric" sufijo="servicios" />
    </>
  );
}

function Servicio({ d, set, err }) {
  const s = d.servicio;
  return (
    <>
      <p className="fm-intro">Piensa en el servicio que más repites con tu camión principal.</p>
      <Texto ruta="servicio.ruta" valor={s.ruta} set={set} err={err} label="¿Cuál es la ruta?" ayuda="Ejemplo: Lima – Huaral, ida y vuelta" maxLength={120} />
      <Texto ruta="servicio.km" valor={s.km} set={set} err={err} label="¿Cuántos kilómetros son en total, contando el regreso?" ayuda="Aproximado. Ejemplo: 180" modo="decimal" sufijo="km" />
      <Texto ruta="servicio.tarifa" valor={s.tarifa} set={set} err={err} label="¿Cuánto cobras por ese servicio?" ayuda="Sin IGV. Ejemplo: 900" modo="decimal" prefijo="S/" />
      <Texto
        ruta="servicio.libre" valor={s.libre} set={set} err={err} ns modo="decimal" prefijo="S/"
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
      <Texto ruta="clave.cuota" valor={c.cuota} set={set} err={err} ns modo="decimal" prefijo="S/" label="¿Cuánto pagas de cuota al mes por ese camión?" ayuda="Si ya lo terminaste de pagar, escribe 0." />
      <Opciones ruta="clave.cliente" valor={c.cliente} set={set} err={err} label="¿Tienes algún cliente fijo?" lista={CLIENTE} variante="columna" />
    </>
  );
}

function Empresa({ d, set, err }) {
  return (
    <>
      {PREGUNTAS.map((p) => (
        <Opciones key={p.id} ruta={`semaforo.${p.id}`} valor={d.semaforo[p.id]} set={set} err={err} label={p.texto} lista={RESPUESTAS} variante="tres" />
      ))}
    </>
  );
}

function Palabras({ d, set, err }) {
  const p = d.palabras;
  return (
    <>
      <Area maxLength={1000} ruta="palabras.g1" valor={p.g1} set={set} err={err} label="¿Qué es lo que más te preocupa de tu operación hoy?" ayuda="Escríbelo como se lo dirías a un colega." />
      <Area maxLength={1000} ruta="palabras.g2" valor={p.g2} set={set} err={err} label="¿Qué te gustaría lograr en los próximos 6 meses? (opcional)" />
      <Area maxLength={1000} ruta="palabras.g3" valor={p.g3} set={set} err={err} label="¿Quieres preguntarle algo a Miguel? (opcional)" />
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
