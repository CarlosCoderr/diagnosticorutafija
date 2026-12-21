'use client';
import { Texto, Opciones } from '../formulario-comun/campos';
import { Contacto as ContactoTransportista, Palabras } from '../formulario-transportista/pasos';
import { SITUACION, CONOCE, PLAZO, CARGAS, UNIDADES, PAGO, CLIENTE, RESPUESTAS, PREGUNTAS } from './datos';

function Contacto(props) {
  return <ContactoTransportista {...props} zonaLabel="¿Dónde piensas operar?" />;
}

function Partida({ d, set, err }) {
  const p = d.partida;
  return (
    <>
      <Opciones req ruta="partida.situacion" valor={p.situacion} set={set} err={err} label="¿Cuál es tu situación?" lista={SITUACION} variante="columna" />
      <Opciones req ruta="partida.conoce" valor={p.conoce} set={set} err={err} label="¿Cuánto conoces del transporte de carga?" lista={CONOCE} />
      <Opciones req ruta="partida.plazo" valor={p.plazo} set={set} err={err} label="¿En qué plazo piensas comprar?" lista={PLAZO} />
      <Texto req filtro="decimal" ruta="partida.dinero" valor={p.dinero} set={set} err={err} modo="decimal" prefijo="S/" label="¿Con cuánto dinero cuentas hoy para esto?" ayuda="Solo números. Si no tienes, escribe 0." />
      <Texto req filtro="decimal" ruta="partida.inicial" valor={p.inicial} set={set} err={err} modo="decimal" prefijo="S/" label="¿Cuánto puedes poner de inicial?" ayuda="Solo números." />
      <Texto filtro="decimal" ruta="partida.retiro" valor={p.retiro} set={set} err={err} modo="decimal" prefijo="S/" label="¿Cuánto necesitas retirar al mes para tu casa? (opcional)" ayuda="Solo números." />
    </>
  );
}

function Unidad({ d, set, err }) {
  const u = d.unidad;
  return (
    <>
      <Opciones req ruta="unidad.carga" valor={u.carga} set={set} err={err} label="¿Qué tipo de carga quieres mover?" lista={CARGAS} />
      <Opciones req ruta="unidad.tipo" valor={u.tipo} set={set} err={err} label="¿Qué tipo de unidad estás evaluando?" lista={UNIDADES} />
      <Texto req filtro="decimal" ruta="unidad.precio" valor={u.precio} set={set} err={err} ns modo="decimal" prefijo="S/" label="¿Cuál es el precio aproximado de la unidad?" ayuda="Solo números." />
      <Opciones req ruta="unidad.pago" valor={u.pago} set={set} err={err} label="¿Cómo la pagarías?" lista={PAGO} />
      {u.pago && u.pago !== 'contado' && (
        <Texto req filtro="decimal" ruta="unidad.cuota" valor={u.cuota} set={set} err={err} ns modo="decimal" prefijo="S/" label="¿Cuánto sería la cuota mensual aproximada?" ayuda="Solo números." />
      )}
    </>
  );
}

function PrimerCliente({ d, set, err }) {
  const c = d.cliente;
  return (
    <>
      <Opciones req ruta="cliente.compromiso" valor={c.compromiso} set={set} err={err} label="¿Tienes algún cliente o compromiso de servicios antes de comprar?" lista={CLIENTE} variante="columna" />
      <Texto req filtro="entero2" ruta="cliente.servicios" valor={c.servicios} set={set} err={err} ns modo="numeric" sufijo="servicios" label="¿Cuántos servicios al mes esperas hacer?" ayuda="Solo números. Si todavía no tienes cliente, es un supuesto tuyo." maxLength={2} />
      <Texto req filtro="decimal" ruta="cliente.tarifa" valor={c.tarifa} set={set} err={err} ns modo="decimal" prefijo="S/" label="¿Qué tarifa por servicio esperas cobrar?" ayuda="Solo números, sin IGV. Ejemplo: 900" />
    </>
  );
}

function Preparacion({ d, set, err }) {
  return (
    <>
      {PREGUNTAS.map((p) => (
        <Opciones req key={p.id} ruta={`semaforo.${p.id}`} valor={d.semaforo[p.id]} set={set} err={err} label={p.texto} lista={RESPUESTAS} variante="tres" />
      ))}
    </>
  );
}

export const COMPONENTES = {
  contacto: Contacto,
  partida: Partida,
  unidad: Unidad,
  cliente: PrimerCliente,
  empresa: Preparacion,
  palabras: Palabras,
};
