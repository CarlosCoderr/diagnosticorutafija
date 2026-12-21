'use client';
import Formulario from '../formulario-comun/Formulario';
import { PASOS, STORAGE_KEY, estadoInicial } from './datos';
import { validarPaso } from './validar';
import { COMPONENTES } from './pasos';
import { enviar, ENDPOINT, textoResumen, waLink, mensajeAviso } from './enviar';

const cfg = {
  pasos: PASOS, storageKey: STORAGE_KEY, estadoInicial, validarPaso, componentes: COMPONENTES,
  enviar, endpoint: ENDPOINT, textoResumen, waLink, mensajeAviso,
  hero: { antes: 'Cuéntame cómo opera', destacado: 'tu camión' },
  extra: {
    texto: 'No tienes que mandarme nada antes. En la reunión te pediré ver tus facturas o estado de cuenta del último mes (combustible, cuota, mantenimiento). Si las tienes a la mano, avanzamos más rápido.',
  },
};

export default function FormularioTransportista() {
  return <Formulario cfg={cfg} />;
}
