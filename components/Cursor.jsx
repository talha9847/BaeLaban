'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, finePointer, prefersReduced } from '@/lib/site';

// Custom cursor that grows and labels itself over [data-cursor] elements, plus magnetic pull on .magnetic buttons.
export default function Cursor() {
  const [on, setOn] = useState(false);
  const dot = useRef(null);
  const label = useRef(null);

  useEffect(() => { setOn(finePointer() && !prefersReduced()); }, []);

  useEffect(() => {
    if (!on) return;
    const cx = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3.out' });
    const cy = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3.out' });
    const move = (e) => { cx(e.clientX); cy(e.clientY); };
    const over = (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t) { label.current.textContent = t.dataset.cursor; dot.current.classList.add('is-big'); }
      else dot.current.classList.remove('is-big');
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);

    const cleanups = [...document.querySelectorAll('.magnetic')].map((el) => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const pm = (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.3);
        my((e.clientY - r.top - r.height / 2) * 0.4);
      };
      const pl = () => { mx(0); my(0); };
      el.addEventListener('pointermove', pm);
      el.addEventListener('pointerleave', pl);
      return () => { el.removeEventListener('pointermove', pm); el.removeEventListener('pointerleave', pl); gsap.set(el, { x: 0, y: 0 }); };
    });

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      cleanups.forEach((c) => c());
    };
  }, [on]);

  if (!on) return null;
  return (
    <div className="cursor" ref={dot} aria-hidden="true">
      <span className="cursor__label" ref={label}>Order</span>
    </div>
  );
}
