'use client';
import { Texto, Opciones } from '../formulario-comun/campos';
import { Contacto as ContactoTransportista, Palabras } from '../formulario-transportista/pasos';
import { SITUACION, PLAZO, CARGAS, PAGO, CLIENTE } from './datos';

function Contacto(props) {
  return <ContactoTransportista {...props} zonaLabel="¿Dónde piensas operar?" />;
}

function Partida({ d, set, err }) {
  const p = d.partida;
  return (
    <>
      <Opciones req ruta="partida.situacion" valor={p.situacion} set={set} err={err} label="¿Cuál es tu situación?" lista={SITUACION} variante="columna" />
      <Opciones req ruta="partida.plazo" valor={p.plazo} set={set} err={err} label="¿En qué plazo piensas comprar?" lista={PLAZO} />
      <Opciones req ruta="partida.carga" valor={p.carga} set={set} err={err} label="¿Qué tipo de carga quieres mover?" lista={CARGAS} />
    </>
  );
}

function Compra({ d, set, err }) {
  const c = d.compra;
  return (
    <>
      <Texto req filtro="decimal" ruta="compra.dinero" valor={c.dinero} set={set} err={err} modo="decimal" prefijo="S/" label="¿Con cuánto dinero cuentas hoy para esto?" ayuda="Solo números. Si no tienes, escribe 0." />
      <Texto req filtro="decimal" ruta="compra.precio" valor={c.precio} set={set} err={err} ns modo="decimal" prefijo="S/" label="¿Cuál es el precio aproximado del camión?" ayuda="Solo números." />
      <Opciones req ruta="compra.pago" valor={c.pago} set={set} err={err} label="¿Cómo lo pagarías?" lista={PAGO} />
    </>
  );
}

function Final(props) {
  const { d, set, err } = props;
  return (
    <>
      <Opciones req ruta="cliente.compromiso" valor={d.cliente.compromiso} set={set} err={err} label="¿Tienes algún cliente o compromiso de servicios antes de comprar?" lista={CLIENTE} variante="columna" />
      <Palabras {...props} pregunta="¿Qué es lo que más te preocupa de comprar tu camión?" />
    </>
  );
}

export const COMPONENTES = {
  contacto: Contacto,
  partida: Partida,
  compra: Compra,
  final: Final,
};
