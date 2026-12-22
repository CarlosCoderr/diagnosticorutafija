'use client';
import { EXIGIR_CAMPOS } from './modo';
const NS = 'ns'; // valor interno de «No sé»; es el mismo que exportan los datos de cada formulario

/* Íconos dibujados en un solo trazo (24x24) */
export const CHECK = 'M5 12.5l4.5 4.5L19 7.5';
export const ALERTA = 'M12 8v5M12 17h.01M10.3 3.9L2.8 17a2 2 0 001.7 3h15a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z';
export const INFO = 'M12 11v5M12 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
export const RELOJ = 'M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
export const DISCO = 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6';
export const PREGUNTA = 'M9.1 9a3 3 0 115.8 1c-.6 1.2-1.9 1.6-2.4 2.5M12 17h.01';
export const FLECHA_DER = 'M4 12h15M13 6l6 6-6 6';
export const FLECHA_IZQ = 'M20 12H5M11 6l-6 6 6 6';

export function Icono({ d, className = '' }) {
  return (
    <svg className={`fm-icono ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

/* Filtros: limpian lo que escribe o pega el cliente, así nunca queda algo que no corresponde en el campo. */
const soloDigitos = (max) => (v) => v.replace(/\D/g, '').slice(0, max);
export const FILTROS = {
  letras: (v) => v.replace(/[^\p{L}\s]/gu, '').replace(/^\s+/, '').replace(/\s{2,}/g, ' ').slice(0, 80), // solo letras y espacios
  whatsapp: soloDigitos(9),                                    // solo números, 9 como máximo
  entero2: soloDigitos(2),                                     // servicios del mes (0 a 99)
  entero4: soloDigitos(4),                                     // kilómetros
  decimal: (v) => {                                            // soles: números y, si quiere, 2 decimales
    let s = v.replace(/,/g, '.').replace(/[^\d.]/g, '');
    const i = s.indexOf('.');
    if (i !== -1) s = s.slice(0, i + 1) + s.slice(i + 1).replace(/\./g, '').slice(0, 2);
    return s.slice(0, 9);
  },
  ruta: (v) => v.replace(/[^\p{L}\p{N}\s\-–—.,/()]/gu, '').replace(/^\s+/, '').slice(0, 120),
};

const idDe = (ruta) => `f-${ruta.replace(/\./g, '-')}`;

// Marco común: etiqueta (con asterisco rojo si es obligatoria), ayuda y error.
function Bloque({ id, label, ayuda, error, grupo, req, children }) {
  const ayudaId = ayuda ? `${id}-ayuda` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedby = [ayudaId, errId].filter(Boolean).join(' ') || undefined;
  const marca = req && EXIGIR_CAMPOS ? <><span className="fm-req" aria-hidden="true"> *</span><span className="fm-sr"> (obligatorio)</span></> : null;
  return (
    <div className="fm-campo">
      {grupo
        ? <p className="fm-label" id={`${id}-label`}>{label}{marca}</p>
        : <label className="fm-label" htmlFor={id}>{label}{marca}</label>}
      {ayuda && <p className="fm-ayuda" id={ayudaId}>{ayuda}</p>}
      {children(describedby)}
      {error && <p className="fm-error" id={errId}><Icono d={ALERTA} />{error}</p>}
    </div>
  );
}

/* Texto o número. «filtro» limpia lo escrito; «prefijo» (S/) y «sufijo» (km) van dentro del campo; «ns» agrega «No sé». */
export function Texto({ ruta, valor, set, err, label, ayuda, modo, auto, tipo = 'text', prefijo, sufijo, ns, placeholder, maxLength, filtro, req }) {
  const id = idDe(ruta);
  const error = err[ruta];
  const esNS = valor === NS;
  const limpiar = filtro ? FILTROS[filtro] : (v) => v;
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error} req={req}>
      {(describedby) => (
        <>
          <div className={`fm-grupo ${prefijo ? 'con-prefijo' : ''} ${prefijo && prefijo.length > 2 ? 'es-tel' : ''} ${sufijo ? 'con-sufijo' : ''}`}>
            {prefijo && <span className="fm-afijo fm-prefijo" aria-hidden="true">{prefijo}</span>}
            <input
              id={id} name={ruta} type={tipo} inputMode={modo} autoComplete={auto || 'off'} maxLength={maxLength}
              value={esNS ? '' : valor} disabled={esNS}
              placeholder={esNS ? 'No sé' : placeholder}
              onChange={(e) => set(ruta, limpiar(e.target.value))}
              aria-required={req && EXIGIR_CAMPOS ? 'true' : undefined}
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

export function Area({ ruta, valor, set, err, label, ayuda, placeholder, maxLength, req }) {
  const id = idDe(ruta);
  const error = err[ruta];
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error} req={req}>
      {(describedby) => (
        <textarea
          id={id} name={ruta} rows={4} maxLength={maxLength ? maxLength + 200 : undefined} value={valor} placeholder={placeholder}
          onChange={(e) => set(ruta, e.target.value)}
          aria-required={req && EXIGIR_CAMPOS ? 'true' : undefined}
          aria-invalid={error ? 'true' : undefined} aria-describedby={describedby}
        />
      )}
    </Bloque>
  );
}

export function Lista({ ruta, valor, set, err, label, ayuda, opciones, auto, req }) {
  const id = idDe(ruta);
  const error = err[ruta];
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error} req={req}>
      {(describedby) => (
        <div className="fm-grupo fm-select">
          <select id={id} name={ruta} value={valor} autoComplete={auto} onChange={(e) => set(ruta, e.target.value)}
            aria-required={req && EXIGIR_CAMPOS ? 'true' : undefined}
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
export function Opciones({ ruta, valor, set, err, label, ayuda, lista, variante = 'fichas', req }) {
  const id = idDe(ruta);
  const error = err[ruta];
  return (
    <Bloque id={id} label={label} ayuda={ayuda} error={error} grupo req={req}>
      {(describedby) => (
        <div className={`fm-opciones fm-${variante}`} role="radiogroup" aria-labelledby={`${id}-label`} aria-describedby={describedby || undefined}
          aria-required={req && EXIGIR_CAMPOS ? 'true' : undefined} aria-invalid={error ? 'true' : undefined}>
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

export function Casilla({ ruta, valor, set, err, children, req }) {
  const id = idDe(ruta);
  const error = err[ruta];
  const errId = error ? `${id}-err` : undefined;
  return (
    <div className="fm-campo">
      <label className={`fm-casilla ${valor ? 'marcada' : ''}`} htmlFor={id}>
        <input id={id} type="checkbox" name={ruta} checked={valor} onChange={(e) => set(ruta, e.target.checked)}
          aria-required={req && EXIGIR_CAMPOS ? 'true' : undefined} aria-invalid={error ? 'true' : undefined} aria-describedby={errId} />
        <span className="fm-caja" aria-hidden="true"><Icono d={CHECK} /></span>
        <span>{children}{req && EXIGIR_CAMPOS && <><span className="fm-req" aria-hidden="true"> *</span><span className="fm-sr"> (obligatorio)</span></>}</span>
      </label>
      {error && <p className="fm-error" id={errId}><Icono d={ALERTA} />{error}</p>}
    </div>
  );
}
