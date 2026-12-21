'use client';
import { NS } from './datos';

/* Íconos dibujados en un solo trazo (24x24) */
export const CHECK = 'M5 12.5l4.5 4.5L19 7.5';
export const ALERTA = 'M12 8v5M12 17h.01M10.3 3.9L2.8 17a2 2 0 001.7 3h15a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z';
export const INFO = 'M12 11v5M12 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
export const RELOJ = 'M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
export const DISCO = 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6';
export const PREGUNTA = 'M9.1 9a3 3 0 115.8 1c-.6 1.2-1.9 1.6-2.4 2.5M12 17h.01';
export const FLECHA_DER = 'M4 12h15M13 6l6 6-6 6';
export const FLECHA_IZQ = 'M20 12H5M11 6l-6 6 6 6';
export const WHATSAPP_ICONO = 'M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.8-1zM9 9c0 3 3 6 6 6l1-1.5-2-1-.8.8c-.9-.4-1.7-1.200-2.100-2.100l.8-.8-1-2z';

export function Icono({ d, className = '' }) {
  return (
    <svg className={`fm-icono ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

const idDe = (ruta) => `f-${ruta.replace(/\./g, '-')}`;

// Marco común: etiqueta, ayuda y error. «grupo» = varias opciones (la etiqueta no apunta a un solo input).
function Bloque({ id, label, ayuda, error, grupo, children }) {
  const ayudaId = ayuda ? `${id}-ayuda` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedby = [ayudaId, errId].filter(Boolean).join(' ') || undefined;
  return (
    <div className="fm-campo">
      {grupo
        ? <p className="fm-label" id={`${id}-label`}>{label}</p>
        : <label className="fm-label" htmlFor={id}>{label}</label>}
      {ayuda && <p className="fm-ayuda" id={ayudaId}>{ayuda}</p>}
      {children(describedby)}
      {error && <p className="fm-error" id={errId}><Icono d={ALERTA} />{error}</p>}
    </div>
  );
}

/* Texto o número. «prefijo» (S/) y «sufijo» (km) van dentro del campo; «ns» agrega el botón «No sé». */
export function Texto({ ruta, valor, set, err, label, ayuda, modo, auto, tipo = 'text', prefijo, sufijo, ns, placeholder, maxLength }) {
  const id = idDe(ruta);
  const error = err[ruta];
  const esNS = valor === NS;
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error}>
      {(describedby) => (
        <>
          <div className={`fm-grupo ${prefijo ? 'con-prefijo' : ''} ${sufijo ? 'con-sufijo' : ''}`}>
            {prefijo && <span className="fm-afijo fm-prefijo" aria-hidden="true">{prefijo}</span>}
            <input
              id={id} name={ruta} type={tipo} inputMode={modo} autoComplete={auto || 'off'} maxLength={maxLength}
              value={esNS ? '' : valor} disabled={esNS}
              placeholder={esNS ? 'No sé' : placeholder}
              onChange={(e) => set(ruta, e.target.value)}
              aria-invalid={error ? 'true' : undefined} aria-describedby={describedby}
            />
            {sufijo && <span className="fm-afijo fm-sufijo" aria-hidden="true">{sufijo}</span>}
          </div>
          {ns && (
            <button type="button" className="fm-ns" aria-pressed={esNS} onClick={() => set(ruta, esNS ? '' : NS)}>
              <Icono d={esNS ? CHECK : PREGUNTA} /> {esNS ? 'Marcado: no sé' : 'No sé'}
            </button>
          )}
        </>
      )}
    </Bloque>
  );
}

export function Area({ ruta, valor, set, err, label, ayuda, placeholder, maxLength }) {
  const id = idDe(ruta);
  const error = err[ruta];
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error}>
      {(describedby) => (
        <textarea
          id={id} name={ruta} rows={4} maxLength={maxLength ? maxLength + 200 : undefined} value={valor} placeholder={placeholder}
          onChange={(e) => set(ruta, e.target.value)}
          aria-invalid={error ? 'true' : undefined} aria-describedby={describedby}
        />
      )}
    </Bloque>
  );
}

export function Lista({ ruta, valor, set, err, label, ayuda, opciones, auto }) {
  const id = idDe(ruta);
  const error = err[ruta];
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error}>
      {(describedby) => (
        <div className="fm-grupo fm-select">
          <select id={id} name={ruta} value={valor} autoComplete={auto} onChange={(e) => set(ruta, e.target.value)}
            aria-invalid={error ? 'true' : undefined} aria-describedby={describedby}>
            <option value="">Elige una opción</option>
            {opciones.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      )}
    </Bloque>
  );
}

/* Opciones en fichas. variante: 'fichas' (varias por fila), 'columna' (una por fila) o 'tres' (Sí / A medias / No). */
export function Opciones({ ruta, valor, set, err, label, ayuda, lista, variante = 'fichas' }) {
  const id = idDe(ruta);
  const error = err[ruta];
  const ayudaId = ayuda ? `${id}-ayuda` : undefined;
  const errId = error ? `${id}-err` : undefined;
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error} grupo>
      {(describedby) => (
        <div className={`fm-opciones fm-${variante}`} role="radiogroup" aria-labelledby={`${id}-label`} aria-describedby={describedby || undefined} aria-invalid={error ? 'true' : undefined} data-ayuda={ayudaId} data-err={errId}>
          {lista.map(([k, texto]) => (
            <label key={k} className={`fm-ficha ${valor === k ? 'marcada' : ''}`}>
              <input type="radio" name={ruta} value={k} checked={valor === k} onChange={() => set(ruta, k)} />
              <span className="fm-punto" aria-hidden="true" />
              <span className="fm-ficha-texto">{texto}</span>
            </label>
          ))}
        </div>
      )}
    </Bloque>
  );
}

export function Casilla({ ruta, valor, set, err, children }) {
  const id = idDe(ruta);
  const error = err[ruta];
  const errId = error ? `${id}-err` : undefined;
  return (
    <div className="fm-campo">
      <label className={`fm-casilla ${valor ? 'marcada' : ''}`} htmlFor={id}>
        <input id={id} type="checkbox" name={ruta} checked={valor} onChange={(e) => set(ruta, e.target.checked)}
          aria-invalid={error ? 'true' : undefined} aria-describedby={errId} />
        <span className="fm-caja" aria-hidden="true"><Icono d={CHECK} /></span>
        <span>{children}</span>
      </label>
      {error && <p className="fm-error" id={errId}><Icono d={ALERTA} />{error}</p>}
    </div>
  );
}
