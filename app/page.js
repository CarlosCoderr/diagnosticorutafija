import Avance from './Avance';
import Faq from './Faq';
import BotonWA from './BotonWA';

// Iconos de la oferta: SVG en JSX (sin dangerouslySetInnerHTML).
const iconos = {
  previa: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  meet: <><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M15 10l6-3v10l-6-3z" /></>,
  hoja: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h4" /></>,
  semaforo: <><rect x="8" y="2" width="8" height="20" rx="3" /><circle cx="12" cy="7" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="12" cy="17" r="1.6" /></>,
  plan: <><path d="M5 21V4" /><path d="M5 4h12l-2 4 2 4H5" /></>,
};

const IconoOferta = ({ d }) => (
  <svg className="icono-oferta" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>
);

const MICRO = 'Pago único S/ 300 · 1h por Meet · Si no recibes tu hoja y plan de 30 días, te devolvemos el dinero.';

// Botón principal: siempre lleva debajo la micro-línea de la oferta.
const Boton = ({ children = 'Quiero mi diagnóstico', micro = true }) => (
  <>
    <BotonWA>{children}</BotonWA>
    {micro && <p className="micro-cta">{typeof micro === 'string' ? micro : MICRO}</p>}
  </>
);

const reglas = [
  ['Primero el número, después la tarifa.', 'Costos + utilidad esperada = precio mínimo.'],
  ['Primero el contrato, después el camión.', 'Se proyecta la caja antes de firmar otra cuota.'],
  ['Prevenir, no apagar incendios.', 'Mantenimiento, frío y la cuenta de cada viaje.'],
];

const estados = { verde: 'Bien', ambar: 'A medias', rojo: 'Urgente' };

const etapas = [
  ['Costos y rentabilidad', 'verde', '¿Sabes cuánto te queda de cada viaje?'],
  ['Salud financiera', 'ambar', '¿Aguantas un mes sin facturar?'],
  ['Camión y operación', 'ambar', '¿Tu camión, sus papeles y tu chofer están cubiertos?'],
  ['Gestión comercial', 'rojo', '¿Puedes cotizar como proveedor serio?'],
  ['Gestión empresarial', 'rojo', '¿Tu operación funciona sin ti?'],
];

const preguntas = [
  ['No tengo tiempo, paro en la calle todo el día.', 'El formulario toma unos 5 minutos y el diagnóstico dura 1 hora por Meet. Está armado para no quitarte semanas de ruta ni pedirte carpetas eternas.'],
  ['Las empresas grandes solo trabajan con argolla.', 'Trabajamos con empresas líderes como RANSA, Emergent Cold y San Fernando. Lo que define si entras cuando se abre una puerta es tener números claros, cotización formal y operación ordenada.'],
  ['Quiero meter otro camión, ¿no me conviene más?', 'Justo en el diagnóstico proyectamos tu flujo de caja antes de sumar otra cuota mensual, para que no conviertas una expansión en un hueco de liquidez.'],
  ['Estoy en provincia, ¿esto me sirve?', 'El cálculo de costos, margen y tarifa mínima aplica igual; lo que no puedo garantizar —porque no está validado en todos los casos— es la demanda corporativa de tu plaza.'],
  ['No tengo mis cuentas ordenadas ni sé un dato.', 'No pasa nada: pon «No sé» en el formulario y lo aterrizamos en la sesión. Venir desordenado es justamente el motivo del diagnóstico.'],
  ['¿Qué pasa si después quiero seguir acompañado?', 'El plan de 30 días separa lo que puedes hacer solo de lo que conviene trabajar acompañado; el diagnóstico no te amarra a ningún plan ni tiene descuento oculto.'],
];

const dolores = [
  'Tu camión trabaja todo el mes, pero no sabes cuánto dinero realmente te deja.',
  'Cotizas un flete según lo que cobra la competencia, sin conocer tu costo real.',
  'Facturas miles de soles, pero las cuentas bancarias vacías.',
  'No puedes detener tu unidad porque las cuotas del banco no perdonan.',
  'Si tu conductor falta, pueden cancelarte la ruta.',
  'Reparas tu camión cuando falla, en lugar de planificar su mantenimiento.',
  'Quieres trabajar con grandes empresas, pero no sabes cómo llegar a ellas.',
  'Quieres comprar otro camión, pero no sabes si crecer significa ganar más o endeudarte más.',
  'Trabajas todos los días y no tienes descanso.',
];

const cifras = [
  ['+10', 'Unidades de transporte'],
  ['+40', <>Trabajadores<br />en estiba</>],
  ['+12', 'Años de trayectoria empresarial'],
];


const pila = [
  ['No sé cuánto gano', 'Hoja de rentabilidad', 'Utilidad real y margen por servicio, llena con tus números.'],
  ['No sé hasta dónde bajar el precio', 'Tu tarifa mínima', 'El piso exacto para no cotizar a ciegas ni regalar el flete.'],
  ['No sé qué está primero', 'Semáforo de las 5 etapas', 'Costos, Salud financiera, Camión, Comercial y Empresarial en verde, amarillo o rojo.'],
  ['No sé qué hacer el lunes', '3 prioridades y plan de 30 días', 'Qué ordenas primero y qué conviene trabajar acompañado.'],
  ['Quiero comprar otro camión', 'Proyección de caja', 'Ves qué pasa con tu liquidez antes de firmar otra cuota.'],
];

export default function Pagina() {
  return (
    <>
      <main>
        <section className="portada">
          <div className="hero-oscuro">
            <img fetchPriority="high" decoding="async" className="logo-marca" src="/ruta-fija-logo.png?v=4" alt="Ruta Fija de Miguel Chinchay" width="489" height="170" />
            <h1>Gestionas conductores, combustible y mantenimiento, pagas la cuota del camión <em>y al cierre sigues sin ver el dinero.</em></h1>
            <p className="entrada">En 1 hora por Meet revisamos tus números reales, sacamos tu <strong>tarifa mínima</strong> y armamos tu plan de 30 días para dejar de cotizar a ciegas.</p>
          </div>
          <div className="reproductor">
            <iframe
              src="https://www.youtube-nocookie.com/embed/z-kkiO_PIcs?rel=0"
              title="Video del Diagnóstico Ruta Fija"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <Boton />
        </section>

        <div className="recorrido">
          <Avance />

          <section className="paradero ancho familiar">
            <div className="familiar-texto">
              <h2>¿Tienes un camión o estás construyendo una empresa de transporte?</h2>
              <ul className="dolores">
                {dolores.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className="cierre-dolor">Si te toca más de uno, no es que te falte sacrificio. <strong>Es que estás manejando a ciegas.</strong></p>
            </div>
            <img loading="lazy" decoding="async" className="familiar-foto" src="/camion-frigorifico.svg" alt="Camión frigorífico blanco" width="800" height="900" />
          </section>

          <section className="mito-split">
            <div className="mito-blanca">
              <div className="mito-in">
                <h2>Facturar más no siempre significa ganar más.</h2>
                <p>Puedes tener tu camión trabajando todos los días, conseguir nuevos clientes e incluso aumentar tu flota, sin que eso mejore tu rentabilidad.</p>
                <p>La diferencia está en conocer tus costos, controlar tu operación y tomar decisiones basadas en números.</p>
              </div>
            </div>
            <div className="mito-azul">
              <div className="mito-in">
                <p className="golpe">No se trata de cuántos camiones tienes, sino de cuánto valor genera cada uno.</p>
                <p>Antes de crecer, aprende a medir la rentabilidad de tu negocio.</p>
                <div className="mito-cta"><Boton /></div>
              </div>
            </div>
          </section>

          <section className="paradero ancho historia">
            <div className="historia-texto">
            <h2>No te hablo desde la teoría. Te hablo desde la experiencia.</h2>
              <p>Soy Miguel Chinchay, ingeniero industrial, fundador de FALCON Logística y Servicios y especialista en logística de cadena de frío.</p>
              <p>En 2014 empecé con camiones usados, buscando mis propios clientes. Cometí errores, perdí contratos y pagué grandes multas. Así entendí que un camión no basta para construir una empresa rentable.</p>
              <p>Aprendí a gestionar costos, controlar el flujo de caja y negociar con grandes clientes como RANSA, Emergent Cold y San Fernando. Estamos homologados como proveedores de servicios generales de Tottus. Eso es lo que reviso contigo en el diagnóstico.</p>
              <p>Mi propósito es que no cometas mis errores: <strong>antes de comprar otro camión, revisa tu flujo de caja y proyéctalo.</strong></p>
              <p>Tener un camión puede ser el comienzo; aprender a construir una empresa puede cambiar tu futuro.</p>
              <div className="historia-cta"><Boton /></div>
            </div>
            <div className="historia-lado">
            {/* TODO: FOTO PROVISIONAL de otra persona. Reemplazar por la foto real de Miguel Chinchay (public/especialista-provisional.webp) ANTES de publicar. */}
            <img loading="lazy" decoding="async" className="historia-foto" src="/especialista-provisional.webp" alt="Foto provisional del especialista" width="880" height="1024" />
            <div className="cifras">
                <dl className="cifras-grid">
                  {cifras.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}
                </dl>
              </div>
            </div>
          </section>

          <section className="paradero">
            <div className="ancho porque">
              <div className="porque-texto">
                <h2>Por qué el Diagnóstico Ruta Fija es el paso que toca ahora</h2>
                <p className="porque-intro">Cuando estás metido en la operación, no ves dónde se fuga el margen. No necesitas un curso: necesitas una hora con quien ya lo vivió para ordenar tus números y decidir el lunes.</p>
                <p className="porque-sub">Las 3 reglas que guían esa revisión:</p>
                <ol className="reglas">
                  {reglas.map(([t, d], i) => (
                    <li key={t}><i>{i + 1}</i><div><b>{t}</b><span>{d}</span></div></li>
                  ))}
                </ol>
                <div className="porque-cta"><Boton /></div>
              </div>
              <div className="semaforo">
                <h3>Semáforo de las 5 etapas</h3>
                <p className="semaforo-nota">Ejemplo de cómo ves tu operación al terminar la reunión.</p>
                <ol className="semaforo-lista">
                  {etapas.map(([nombre, estado, pregunta], i) => (
                    <li className={`semaforo-fila es-${estado}`} key={nombre}>
                      <i aria-hidden="true">{i + 1}</i>
                      <b>{nombre}</b>
                      <em>{estados[estado]}</em>
                      <span>{pregunta}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <section className="paradero oscura">
            <div className="ancho">
              <h2 className="centro">Qué solucionas en esa hora <span className="acento">(y qué te llevas)</span></h2>
              <table className="tabla-valor">
                <thead>
                  <tr><th scope="col">Si te pasa esto…</th><td aria-hidden="true" className="tv-vacio">→</td><th scope="col">…sales con esto</th></tr>
                </thead>
                <tbody>
                  {pila.map(([problema, entrega, detalle]) => (
                    <tr key={entrega}>
                      <td className="tv-problema">"{problema}"</td>
                      <td className="tv-flecha" aria-hidden="true">→</td>
                      <td className="tv-entrega"><b>{entrega}</b><span>{detalle}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="tv-cierre">Todo calculado con tus datos reales en una sola sesión por Meet.</p>
              <div className="tv-cta"><Boton /></div>
            </div>
          </section>

          <section className="paradero ancho asi">
            <div className="asi-texto">
              <h2>Así se hace (sin quitarte semanas)</h2>
              <ol className="pasos">
                <li><b>Haz clic en «Quiero mi diagnóstico».</b> Te lleva a WhatsApp, resolvemos tus dudas y te paso mi calendario: ahí eliges el día y la hora y marcas si eres transportista o inversor.</li>
                <li><b>Pagas S/ 300</b> por Yape o transferencia y envías la captura. Ahí te llega por WhatsApp un formulario corto (unos 5 minutos). Si no tienes un dato exacto, pon «No sé»; lo aterrizamos juntos.</li>
                <li><b>Confirmo tu pago</b> y tu espacio queda confirmado. El enlace de Meet te llega por correo y por WhatsApp al reservar.</li>
                <li><b>Nos vemos 1 hora por Meet.</b> Ya revisé tu caso antes y calculamos en vivo.</li>
                <li><b>Te llevas tu hoja y tu informe de 2 páginas</b> listos para ejecutar.</li>
              </ol>
              <Boton />
            </div>
            <img loading="lazy" decoding="async" className="asi-foto" src="/reunion-diagnostico.svg" alt="Revisión de la hoja de rentabilidad en laptop junto a un camión frigorífico en el andén" width="800" height="900" />
          </section>

          <section className="paradero oferta-band">
            <div className="ancho"><div className="oferta-card">
              <h2>Diagnóstico Ruta Fija — S/ 300 <span>(pago único)</span></h2>
              <p className="oferta-intro">Una revisión técnica de tu operación para dejar de cotizar a ciegas.</p>
              <ul className="incluye">
                <li><IconoOferta d={iconos.meet} /><span><b>Sesión de diagnóstico por Meet (1 hora 1 a 1):</b> desarmamos costos, márgenes y cuellos de botella en vivo.</span></li>
                <li><IconoOferta d={iconos.hoja} /><span><b>Hoja de rentabilidad:</b> ves cuánto deja hoy cada servicio y cuál es tu tarifa mínima para no perder dinero.</span></li>
                <li><IconoOferta d={iconos.semaforo} /><span><b>Semáforo de las 5 etapas:</b> ubicas en verde, amarillo o rojo Costos, Salud financiera, Camión, Comercial y Empresarial.</span></li>
                <li><IconoOferta d={iconos.plan} /><span><b>3 prioridades + plan de 30 días:</b> sabes qué ordenar primero y qué tarea te toca el lunes.</span></li>
                <li><IconoOferta d={iconos.previa} /><span><b>Informe de 2 páginas:</b> tus números, tus etapas y tu plan en un solo documento.</span></li>
              </ul>
              <p><strong>Hablemos claro:</strong> no te prometo contratos ni ingresos asegurados en una hora. Te prometo claridad: saber cuánto deja hoy tu camión, dónde se está yendo el dinero y qué ordenar primero.</p>
              <Boton />
            </div>
            </div>
          </section>

          <section className="paradero ancho">
            <h2 className="centro">Para quién sí es (y para quién no)</h2>
            <div className="encaje">
              <div className="tarjeta tarjeta-si">
                <h3>Sí es para ti si:</h3>
                <ul>
                  <li>Ya operas de 1 a 3 camiones (propios o en cuotas) y quieres orden real.</li>
                  <li>Aún no tienes camión y vas a comprar el primero (o manejas para otro y quieres independizarte): hay un formulario para ti y la reunión se centra en si te conviene comprar.</li>
                  <li>Vives de fletes sueltos y buscas estructura para cotizar con mayor criterio.</li>
                  <li>Aceptas ver tus números sin maquillaje, aunque duela el margen actual.</li>
                  <li>Estás dispuesto a revisar mantenimiento, choferes y control de viaje.</li>
                  <li>Quieres un plan de 30 días accionable, no teoría de aula.</li>
                  <li>Entiendes que el diagnóstico da claridad, no contratos firmados en 1 hora.</li>
                </ul>
              </div>
              <div className="tarjeta tarjeta-no">
                <h3>No es para ti si:</h3>
                <ul>
                  <li>Buscas fórmulas rápidas, atajos o dinero fácil sin cambiar hábitos.</li>
                  <li>Quieres delegar el 100% de las decisiones sin involucrarte en tu caja.</li>
                  <li>Estás dispuesto a recortar cadena de frío o permisos (MTC/DIGESA) para abaratar.</li>
                  <li>Esperas que te entreguen clientes corporativos garantizados por pagar S/ 300.</li>
                  <li>Solo quieres «curiosear» sin compartir datos básicos de tu operación.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="paradero ancho faq-seccion">
            <h2 className="centro">Preguntas frecuentes</h2>
            <Faq items={preguntas} />
          </section>
        </div>

        <section className="terminal">
          <div className="ancho">
            <p className="regla-etiqueta">Regla de Ruta Fija</p>
            <h2>Antes de firmar la cuota de otro camión, mira qué te está dejando el que ya tienes.</h2>
            <p className="terminal-contexto">Un camión sin margen claro no se arregla sumando otra deuda; primero se mide lo que ya rueda.</p>
            <div className="terminal-cta">
              <Boton micro="Pago único S/ 300 · 1h por Meet · Si no recibes tu hoja y plan de 30 días, te devolvemos el dinero.">Quiero mi diagnóstico</Boton>
            </div>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="ancho">
          <p>Descargo de resultados: las cifras mencionadas corresponden a la operación real de Miguel Chinchay; no son típicas ni garantizan ingresos. El Diagnóstico Ruta Fija entrega claridad y estrategia; el resultado depende de tu ejecución.</p>
          <p>Este sitio no es parte del sitio web de Facebook, Meta Platforms, Inc. ni de Google LLC. Este sitio no está respaldado por Facebook ni Google de ninguna manera.</p>
          <p className="pie-copy">© 2026 Ruta Fija · Miguel Chinchay. Todos los derechos reservados.</p>
        </div>
      </footer>

      <div className="fija"><Boton micro={false}>Quiero mi diagnóstico</Boton></div>
    </>
  );
}
