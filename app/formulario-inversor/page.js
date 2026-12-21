import FormularioInversor from './inversor';

export const metadata = {
  title: 'Formulario del Diagnóstico Ruta Fija · Inversor',
  description: 'Cuéntame tu plan de compra antes de la reunión para aprovechar la hora completa.',
  robots: { index: false, follow: false }, // el formulario es solo para quien recibe el enlace
};

export default function Page() {
  return <FormularioInversor />;
}
