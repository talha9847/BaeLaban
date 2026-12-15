'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP, markReady, isReady, prefersReduced } from '@/lib/site';

function loadImages(srcs) {
  return Promise.all(srcs.map((src) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = src; })));
}

// Milk fills the arch badge while fonts and the hero images load, then the curtain lifts.
export default function Loader() {
  const root = useRef(null);
  const count = useRef(null);
  const [gone, setGone] = useState(false);

  useGSAP(() => {
    if (isReady()) { setGone(true); return; }
    let cancelled = false;
    const quick = prefersReduced();
    const counter = { v: 0 };
    const paint = () => { if (count.current) count.current.textContent = Math.round(counter.v); };

    const fill = gsap.timeline();
    fill.to(counter, { v: 86, duration: quick ? 0.2 : 1.4, ease: 'power2.inOut', onUpdate: paint })
        .to('.loader__fill', { height: '86%', duration: quick ? 0.2 : 1.4, ease: 'power2.inOut' }, 0);

    Promise.all([document.fonts.ready, loadImages(['/img/pistachio-lotus.png', '/img/kinder-nutella.png']), fill.then()]).then(() => {
      if (cancelled) return;
      gsap.timeline({ onComplete: () => setGone(true) })
        .to(counter, { v: 100, duration: 0.4, ease: 'power1.out', onUpdate: paint })
        .to('.loader__fill', { height: '100%', duration: 0.4 }, '<')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '+=0.15')
        .add(() => markReady(), '-=0.55');
    });
    return () => { cancelled = true; };
  }, { scope: root });

  if (gone) return null;
  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader__badge"><span className="loader__fill" /><span className="loader__ar">باي لبن</span></div>
      <div className="loader__count"><span ref={count}>0</span>%</div>
    </div>
  );
}
