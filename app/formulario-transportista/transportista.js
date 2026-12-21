'use client';
import Formulario from '../formulario-comun/Formulario';
import { PASOS, STORAGE_KEY, estadoInicial } from './datos';
import { validarPaso } from './validar';
import { COMPONENTES } from './pasos';
import { enviar, ENDPOINT, textoResumen, waLink, mensajeAviso, mensajeFacturas } from './enviar';

const cfg = {
  pasos: PASOS, storageKey: STORAGE_KEY, estadoInicial, validarPaso, componentes: COMPONENTES,
  enviar, endpoint: ENDPOINT, textoResumen, waLink, mensajeAviso,
  hero: { antes: 'Cuéntame cómo opera', destacado: 'tu camión' },
  extra: {
    texto: 'Mándame por WhatsApp una foto de tus facturas o estado de cuenta del último mes (combustible, cuota, mantenimiento). Es opcional, pero ahorra tiempo en la reunión.',
    boton: 'Enviar mis facturas',
    mensaje: mensajeFacturas,
  },
};

export default function FormularioTransportista() {
  return <Formulario cfg={cfg} />;
}
