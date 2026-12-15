'use client';

import { Fragment, useRef } from 'react';
import { gsap, useGSAP } from '@/lib/site';

const PARTS = [
  { text: "Mumbai's first laban-only dessert house." },
  { text: 'Ten outlets,', em: true },
  { text: 'one central kitchen, and a taste built to bring you back.' },
];
const STATS = [
  { n: 10, label: 'Outlets open' },
  { n: 19, label: 'Opening next' },
  { n: 15, label: 'Signature flavours' },
];

const words = (text) =>
  text.split(' ').map((w, i, arr) => (
    <Fragment key={i}>
      <span className="w">{w}</span>
      {i < arr.length - 1 ? ' ' : null}
    </Fragment>
  ));

// Kinetic statement: each word lights up as you read; numbers count up.
export default function Statement() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.to(q('.w'), { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: q('.statement__text')[0], start: 'top 80%', end: 'bottom 45%', scrub: true } });
    q('[data-num]').forEach((el) => {
      const o = { v: 0 };
      gsap.to(o, { v: +el.dataset.num, duration: 1.8, ease: 'expo.out', onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
  }, { scope: root });

  return (
    <section className="statement" ref={root}>
      <p className="statement__text split">
        {PARTS.map((p, i) => (
          <Fragment key={i}>
            {p.em ? <em>{words(p.text)}</em> : words(p.text)}
            {i < PARTS.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </p>
      <div className="statement__stats">
        {STATS.map((s) => (
          <div key={s.label}><strong data-num={s.n}>0</strong><span>{s.label}</span></div>
        ))}
      </div>
    </section>
  );
}
