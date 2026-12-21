'use client';
import Formulario from '../formulario-comun/Formulario';
import { PASOS, STORAGE_KEY, estadoInicial } from './datos';
import { validarPaso } from './validar';
import { COMPONENTES } from './pasos';
import { enviar, ENDPOINT, textoResumen, waLink, mensajeAviso, mensajeCotizaciones } from './enviar';

const cfg = {
  pasos: PASOS, storageKey: STORAGE_KEY, estadoInicial, validarPaso, componentes: COMPONENTES,
  enviar, endpoint: ENDPOINT, textoResumen, waLink, mensajeAviso,
  hero: { antes: 'Cuéntame cómo piensas', destacado: 'comprar tu camión' },
  extra: {
    texto: 'Si ya tienes cotizaciones del camión, del seguro o del financiamiento, mándame por WhatsApp una foto. Es opcional, pero ahorra tiempo en la reunión.',
    boton: 'Enviar mis cotizaciones',
    mensaje: mensajeCotizaciones,
  },
};

export default function FormularioInversor() {
  return <Formulario cfg={cfg} />;
}
