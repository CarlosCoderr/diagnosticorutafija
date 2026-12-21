'use client';
import { useState } from 'react';

export default function Faq({ items }) {
  const [abiertas, setAbiertas] = useState([]);
  const alternar = (i) =>
    setAbiertas((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));

  return (
    <div className="faq">
      {items.map(([q, a], i) => {
        const abierta = abiertas.includes(i);
        return (
          <div className={`faq-item${abierta ? ' abierta' : ''}`} key={q}>
            <h3>
              <button type="button" id={`faq-b-${i}`} aria-expanded={abierta} aria-controls={`faq-p-${i}`} onClick={() => alternar(i)}>
                <span>{q}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
            </h3>
            <div className="faq-cuerpo" id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`}>
              <div><p>{a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
