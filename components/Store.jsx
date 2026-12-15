'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/site';
import { outlets } from '@/data/menu';

// Store: the photo is cut by notched corners that hold the heading and the button.
export default function Store() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const notch = q('.notch')[0];
    gsap.to(q('.notch__img'), { scale: 1, ease: 'none', scrollTrigger: { trigger: notch, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(q('.notch__chip'), { scale: 0.6, opacity: 0, duration: 1, ease: 'back.out(2)', stagger: 0.12, scrollTrigger: { trigger: notch, start: 'top 60%' } });
    gsap.from(q('.outlets li'), { y: 20, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: q('.outlets')[0], start: 'top 90%' } });
    gsap.from(q('.h2'), { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: q('.h2')[0], start: 'top 85%' } });
  }, { scope: root });

  return (
    <section className="store" id="store" ref={root} aria-labelledby="store-title">
      <div className="notch">
        <Image className="notch__img" src="/img/storefront.jpg" alt="Bae Laban store with cobalt facade, white arches and pendant lights" width={1589} height={1600} sizes="(max-width: 1400px) 100vw, 1400px" />
        <div className="notch__tl">
          <p className="eyebrow eyebrow--ink"><span className="eyebrow__line" />Visit us</p>
          <h2 id="store-title" className="h2 h2--ink">Cobalt arches.<br /><em>Milk-white calm.</em></h2>
        </div>
        <div className="notch__br">
          <a href="#" className="btn btn--ink magnetic">Find your nearest outlet</a>
        </div>
        <div className="notch__chip notch__chip--a">Mumbai · 7 outlets</div>
        <div className="notch__chip notch__chip--b">Ahmedabad · 3 outlets</div>
      </div>
      <ul className="outlets" aria-label="Operating outlets">
        {outlets.map((o) => <li key={o}>{o}</li>)}
      </ul>
    </section>
  );
}
