'use client';
import { useEffect, useRef } from 'react';

// - Dibuja la barra de progreso de lectura en el borde superior.
// - Muestra el botón fijo del celular después de la portada.
// - Oculta ese botón fijo mientras haya un botón de la página (o el pie) a la vista,
//   para que no se superpongan ni se repitan.
export default function Avance() {
  const barra = useRef(null);

  useEffect(() => {
    let cuadro = 0;
    const medir = () => {
      cuadro = 0;
      document.body.classList.toggle('bajado', window.scrollY > 500);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const avance = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      if (barra.current) barra.current.style.transform = `scaleX(${avance})`;
    };
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir);
    };
    medir();
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);

    const visibles = new Set();
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
        document.body.classList.toggle('cta-visible', visibles.size > 0);
      },
      { threshold: 0.4 }
    );
    document
      .querySelectorAll('a.boton, .pie')
      .forEach((el) => { if (!el.closest('.fija')) observador.observe(el); });

    return () => {
      cancelAnimationFrame(cuadro);
      removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
      observador.disconnect();
      document.body.classList.remove('bajado', 'cta-visible');
    };
  }, []);

  return <div className="progreso" ref={barra} aria-hidden="true" />;
}
