import FormularioTransportista from './transportista';

export const metadata = {
  title: 'Formulario del Diagnóstico Ruta Fija',
  description: 'Llena tus números antes de la reunión para aprovechar la hora completa.',
  robots: { index: false, follow: false }, // el formulario es solo para quien recibe el enlace
};

export default function Page() {
  return <FormularioTransportista />;
}
