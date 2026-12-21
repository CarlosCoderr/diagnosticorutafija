import { Oswald, Inter } from 'next/font/google';
import './globals.css';

const oswald = Oswald({ subsets: ['latin'], weight: ['500', '700'], variable: '--f-titulo' });
const inter = Inter({ subsets: ['latin'], variable: '--f-texto' });

export const metadata = {
  title: 'Diagnóstico Ruta Fija — cuánto te deja cada camión',
  description: 'En 1 hora por Meet revisamos tus números, calculamos tu tarifa mínima y sales con un plan de 30 días.',
};
// Política de contenido (solo en producción; el modo desarrollo necesita eval y websockets).
// Si más adelante se agrega Meta Pixel o Google Analytics, hay que autorizar sus dominios aquí.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://script.google.com https://script.googleusercontent.com",
  "frame-src https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

export const viewport = { themeColor: '#0F2433' };

export default function Layout({ children }) {
  return (
    <html lang="es-PE" className={`${oswald.variable} ${inter.variable}`}>
      <head>
        {process.env.NODE_ENV === 'production' && (
          <>
            <meta httpEquiv="Content-Security-Policy" content={CSP} />
            <meta name="referrer" content="strict-origin-when-cross-origin" />
          </>
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
