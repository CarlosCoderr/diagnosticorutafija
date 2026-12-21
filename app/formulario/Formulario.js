'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import './formulario.css';
import { PASOS, STORAGE_KEY, estadoInicial } from './datos';
import { validarPaso } from './validar';
import { COMPONENTES } from './pasos';
import { enviar, ENDPOINT, textoResumen, waLink, mensajeAviso, mensajeFacturas } from './enviar';
import { Icono, CHECK, ALERTA, INFO, RELOJ, DISCO, PREGUNTA, FLECHA_DER, FLECHA_IZQ } from './campos';

const TOTAL = PASOS.length; // pasos 1 a 6; 0 = bienvenida; TOTAL + 1 = gracias
const LOGO = '/ruta-fija-logo.png?v=4';

// Actualiza una ruta tipo 'contacto.nombre' sin mutar el estado
function setIn(obj, ruta, valor) {
  const [k, ...resto] = ruta.split('.');
  return { ...obj, [k]: resto.length ? setIn(obj[k], resto.join('.'), valor) : valor };
}

function primerPasoInvalido(d) {
  for (let i = 0; i < TOTAL; i++) {
    const e = validarPaso(PASOS[i].id, d);
    if (Object.keys(e).length) return { paso: i + 1, errores: e };
  }
  return null;
}

function Cabecera({ guardado }) {
  return (
    <header className="fm-top">
      <img className="fm-logo" src={LOGO} alt="Ruta Fija de Miguel Chinchay" width="489" height="170" />
      <p className={`fm-guardado ${guardado ? 'visible' : ''}`} role="status" aria-live="polite">
        <Icono d={CHECK} /><span className="fm-guardado-txt"> Guardado en este celular</span>
      </p>
    </header>
  );
}

function Pie() {
  return (
    <footer className="fm-pie">
      <p>Tus datos son confidenciales y solo los usa Miguel para tu diagnóstico. El diagnóstico no promete contratos ni ingresos: te da claridad sobre tus números.</p>
    </footer>
  );
}

export default function Formulario() {
  const [d, setD] = useState(estadoInicial);
  const [cargado, setCargado] = useState(false);
  const [err, setErr] = useState({});
  const [retomado, setRetomado] = useState(false);
  const [guardado, setGuardado] = useState(false);
  const [aviso, setAviso] = useState('');
  const [envio, setEnvio] = useState('');
  const [copiado, setCopiado] = useState(false);
  const titulo = useRef(null);
  const primeraVez = useRef(true);
  const temporizador = useRef(null);

  // Retomar lo guardado en este navegador
  useEffect(() => {
    try {
      const crudo = localStorage.getItem(STORAGE_KEY);
      if (crudo) {
        const g = JSON.parse(crudo);
        setD({ ...estadoInicial(), ...g });
        setRetomado(Boolean(g.paso > 0 && g.paso <= TOTAL));
      }
    } catch {}
    setCargado(true);
  }, []);

  // Guardado automático, 400 ms después del último cambio
  const guardar = useCallback((estado) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
      setGuardado(true);
      clearTimeout(temporizador.current);
      temporizador.current = setTimeout(() => setGuardado(false), 2200);
      return true;
    } catch {
      return false;
    }
  }, []);
  useEffect(() => {
    if (!cargado) return;
    const t = setTimeout(() => guardar(d), 400);
    return () => clearTimeout(t);
  }, [d, cargado, guardar]);

  // Al cambiar de paso: subir al inicio y llevar el foco al título
  useEffect(() => {
    if (!cargado) return;
    if (primeraVez.current) { primeraVez.current = false; return; }
    window.scrollTo({ top: 0 });
    titulo.current?.focus({ preventScroll: true });
  }, [d.paso, cargado]);

  const set = (ruta, valor) => {
    setD((prev) => setIn(prev, ruta, valor));
    setErr((e) => {
      if (!(ruta in e)) return e;
      const { [ruta]: _quitado, ...resto } = e;
      return resto;
    });
  };

  const irA = (p) => {
    setD((prev) => ({ ...prev, paso: p, maxPaso: Math.max(prev.maxPaso, p) }));
    setErr({});
    setAviso('');
  };

  const enfocarPrimerError = () => {
    setTimeout(() => {
      const el = document.querySelector('.fm-card [aria-invalid="true"]');
      if (!el) return;
      const objetivo = el.matches('[role="radiogroup"]') ? el.querySelector('input') || el : el;
      objetivo.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }, 60);
  };

  const mostrarErrores = (e) => { setErr(e); enfocarPrimerError(); };

  const enviarTodo = async () => {
    const malo = primerPasoInvalido(d);
    if (malo) {
      irA(malo.paso);
      setTimeout(() => mostrarErrores(malo.errores), 80);
      setAviso('Faltaban algunos datos. Te llevé al paso que hay que completar.');
      return;
    }
    setEnvio('enviando');
    const r = await enviar(d);
    if (!r.ok) { setEnvio('error'); return; }
    setEnvio('');
    setD((prev) => ({ ...prev, enviado: true, modoEnvio: r.modo, paso: TOTAL + 1, maxPaso: TOTAL + 1 }));
  };

  const siguiente = () => {
    if (d.paso === 0) return irA(1);
    const e = validarPaso(PASOS[d.paso - 1].id, d);
    if (Object.keys(e).length) return mostrarErrores(e);
    if (d.paso === TOTAL) return enviarTodo();
    irA(d.paso + 1);
  };

  const guardarYSalir = () => {
    setAviso(guardar(d)
      ? 'Listo. Tu avance quedó guardado en este celular. Para seguir, abre de nuevo este enlace desde el mismo celular.'
      : 'No pude guardar en este celular. Revisa que el navegador permita guardar datos.');
  };

  const reiniciar = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setD(estadoInicial());
    setErr({});
    setRetomado(false);
    setEnvio('');
    setAviso('');
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoResumen(d));
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setAviso('No se pudo copiar. Prueba desde otro navegador.');
    }
  };

  if (!cargado) return <div className="fm fm-cargando" aria-busy="true" />;
  const paso = d.paso;

  /* ---------- Bienvenida ---------- */
  if (paso === 0) {
    return (
      <div className="fm">
        <main className="fm-hero">
          <img className="fm-hero-logo" src={LOGO} alt="Ruta Fija de Miguel Chinchay" width="489" height="170" />
          <h1 ref={titulo} tabIndex={-1}>Cuéntame cómo opera <em>tu camión</em></h1>
          <p className="fm-hero-texto">Llego a la reunión con lo básico ya leído y aprovechamos la hora completa para decidir, no para pedir datos.</p>
          <ul className="fm-hero-lista">
            <li><span className="fm-hero-icono"><Icono d={RELOJ} /></span><span><b>Unos 5 minutos.</b> Son 6 pasos cortos.</span></li>
            <li><span className="fm-hero-icono"><Icono d={DISCO} /></span><span><b>Se guarda solo.</b> Puedes parar y seguir después.</span></li>
            <li><span className="fm-hero-icono"><Icono d={PREGUNTA} /></span><span><b>«No sé» también vale.</b> Lo vemos juntos en la reunión.</span></li>
          </ul>
          {retomado && (
            <p className="fm-retomado">Tienes un formulario empezado en este celular. <button type="button" className="fm-link fm-link-claro" onClick={reiniciar}>Empezar de nuevo</button></p>
          )}
          <button type="button" className="fm-btn fm-btn-grande" onClick={() => irA(retomado ? Math.max(1, d.maxPaso) : 1)}>
            {retomado ? 'Seguir donde lo dejé' : 'Empezar'}
            <Icono d={FLECHA_DER} />
          </button>
          <p className="fm-hero-pie">Tus datos son confidenciales y solo los usa Miguel para tu diagnóstico.</p>
        </main>
      </div>
    );
  }

  /* ---------- Gracias ---------- */
  if (paso > TOTAL) {
    const local = d.modoEnvio !== 'remoto';
    const nombre = d.contacto.nombre.trim().split(/\s+/)[0] || '';
    const textoAviso = local ? `${mensajeAviso(d)}\n\n${textoResumen(d)}` : mensajeAviso(d);
    return (
      <div className="fm">
        <Cabecera guardado={false} />
        <main className="fm-main fm-angosto">
          <div className="fm-card fm-gracias">
            <span className="fm-gracias-icono" aria-hidden="true"><Icono d={CHECK} /></span>
            <h1 ref={titulo} tabIndex={-1}>{local ? 'Falta un último paso' : `¡Listo${nombre ? `, ${nombre}` : ''}!`}</h1>
            {local ? (
              <p>Tus respuestas quedaron guardadas solo en este celular. Toca el botón para mandárselas a Miguel por WhatsApp; así se prepara para tu reunión.</p>
            ) : (
              <p>Recibí tu formulario. Voy a revisar tus números antes de la reunión y te escribo por WhatsApp para confirmar el día y la hora.</p>
            )}
            <a className="fm-btn fm-btn-grande" href={waLink(textoAviso)} target="_blank" rel="noopener noreferrer">
              {local ? 'Enviar mis respuestas a Miguel' : 'Avisar a Miguel'}
              <Icono d={FLECHA_DER} />
            </a>

            <div className="fm-facturas">
              <h2>Mientras tanto, si puedes</h2>
              <p>Mándame por WhatsApp una foto de tus facturas o estado de cuenta del último mes (combustible, cuota, mantenimiento). Es opcional, pero ahorra tiempo en la reunión.</p>
              <a className="fm-btn fm-btn-sec" href={waLink(mensajeFacturas(d))} target="_blank" rel="noopener noreferrer">
                Enviar mis facturas
                <Icono d={FLECHA_DER} />
              </a>
            </div>

            <div className="fm-siguiente">
              <h2>Qué sigue</h2>
              <ol>
                <li><span className="fm-num">1</span> Reviso tus números y preparo tu reunión.</li>
                <li><span className="fm-num">2</span> Te escribo para confirmar el día y la hora.</li>
                <li><span className="fm-num">3</span> Nos vemos 1 hora por Meet y calculamos todo en vivo.</li>
              </ol>
            </div>
            <div className="fm-acciones-finales">
              <button type="button" className="fm-link" onClick={copiar}>{copiado ? '¡Copiado!' : 'Copiar mis respuestas'}</button>
              <button type="button" className="fm-link" onClick={() => irA(TOTAL)}>Revisar mis respuestas</button>
              <button type="button" className="fm-link" onClick={reiniciar}>Llenar otro formulario</button>
            </div>
            {aviso && <p className="fm-nota" role="status">{aviso}</p>}
          </div>
        </main>
        <Pie />
      </div>
    );
  }

  /* ---------- Pasos 1 a 6 ---------- */
  const info = PASOS[paso - 1];
  const Paso = COMPONENTES[info.id];
  const nErrores = Object.keys(err).length;
  const esUltimo = paso === TOTAL;
  return (
    <div className="fm">
      <Cabecera guardado={guardado} />
      <main className="fm-main">
        <nav className="fm-linea" aria-label="Pasos del formulario">
          <ol>
            {PASOS.map((p, i) => {
              const n = i + 1;
              const estado = n === paso ? 'actual' : n < paso ? 'hecho' : 'futuro';
              const puede = n < paso || (n !== paso && n <= d.maxPaso);
              return (
                <li key={p.id} className={`fm-parada ${estado}`}>
                  <button type="button" disabled={!puede} onClick={() => irA(n)} aria-current={n === paso ? 'step' : undefined} aria-label={`Paso ${n}: ${p.corto}${estado === 'hecho' ? ' (listo)' : ''}`}>
                    <span className="fm-stop">{estado === 'hecho' ? <Icono d={CHECK} /> : null}</span>
                    <span className="fm-parada-nombre">{p.corto}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="fm-contador">Paso {paso} de {TOTAL}</p>
        </nav>

        <div className="fm-card">
          <div className="fm-cabecera" key={`cab-${paso}`}>
            <h1 ref={titulo} tabIndex={-1}>{info.titulo}</h1>
            <p className="fm-paraque"><Icono d={INFO} /><span>{info.paraQue}</span></p>
            <p className="fm-leyenda"><span className="fm-req" aria-hidden="true">*</span> Obligatorio</p>
          </div>

          {nErrores > 0 && (
            <p className="fm-resumen-errores" role="alert">
              <Icono d={ALERTA} /> Revisa {nErrores === 1 ? 'el campo marcado' : `los ${nErrores} campos marcados`} en rojo para continuar.
            </p>
          )}
          {aviso && <p className="fm-nota" role="status">{aviso}</p>}
          {envio === 'error' && (
            <p className="fm-resumen-errores" role="alert">
              <Icono d={ALERTA} /> No pude enviar tus respuestas. Revisa tu conexión e inténtalo otra vez; no perdiste nada.
            </p>
          )}

          <form noValidate onSubmit={(e) => { e.preventDefault(); siguiente(); }}>
            <div className="fm-cuerpo" key={`paso-${paso}`}>
              <Paso d={d} set={set} err={err} />
            </div>

            <div className="fm-nav">
              {paso > 1 && (
                <button type="button" className="fm-btn fm-btn-sec" onClick={() => irA(paso - 1)}>
                  <Icono d={FLECHA_IZQ} />
                  Atrás
                </button>
              )}
              <button type="submit" className="fm-btn" disabled={envio === 'enviando'}>
                {envio === 'enviando' ? 'Enviando…' : esUltimo ? 'Enviar mis respuestas' : 'Continuar'}
                {envio !== 'enviando' && <Icono d={FLECHA_DER} />}
              </button>
            </div>
          </form>

          {esUltimo && !ENDPOINT && (
            <p className="fm-pie-nota">Por ahora tus respuestas se guardan en este celular y se las mandas a Miguel por WhatsApp en el paso siguiente.</p>
          )}
          <button type="button" className="fm-link fm-guardar" onClick={guardarYSalir}>Guardar y seguir después</button>
        </div>
      </main>
      <Pie />
    </div>
  );
}
