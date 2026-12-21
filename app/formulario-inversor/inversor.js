'use client';
import Formulario from '../formulario-comun/Formulario';
import { PASOS, STORAGE_KEY, estadoInicial } from './datos';
import { validarPaso } from './validar';
import { COMPONENTES } from './pasos';
import { enviar, ENDPOINT, textoResumen, waLink, mensajeAviso } from './enviar';

const cfg = {
  pasos: PASOS, storageKey: STORAGE_KEY, estadoInicial, validarPaso, componentes: COMPONENTES,
  enviar, endpoint: ENDPOINT, textoResumen, waLink, mensajeAviso,
  hero: { antes: 'Cuéntame cómo piensas', destacado: 'comprar tu camión' },
  extra: {
    texto: 'No tienes que mandarme nada antes. En la reunión te pediré ver las cotizaciones del camión, del seguro o del financiamiento, si ya las tienes. Si no, las conseguimos después.',
  },
};

export default function FormularioInversor() {
  return <Formulario cfg={cfg} />;
}
