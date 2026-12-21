'use client';
import { WA_LINK } from './config';

// Botón naranja a WhatsApp con registro del clic (GA4, Meta Pixel o dataLayer si existen).
export default function BotonWA({ children = 'Quiero mi diagnóstico', lugar = 'cta' }) {
  const registrar = () => {
    try {
      window.dataLayer?.push({ event: 'click_whatsapp', lugar });
      window.gtag?.('event', 'click_whatsapp', { lugar });
      window.fbq?.('track', 'Contact', { lugar });
    } catch {}
  };
  return (
    <a className="boton" href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={registrar}>
      {children}
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
    </a>
  );
}
