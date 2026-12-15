'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/site';
import { bento } from '@/data/menu';

// Full menu as a bento grid; products overflow their tiles and drift on scroll.
export default function Bento() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q('.tile'), { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: q('.bento')[0], start: 'top 80%' } });
    q('.tile__img').forEach((img) =>
      gsap.fromTo(img, { yPercent: 12 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: img.closest('.tile'), start: 'top bottom', end: 'bottom top', scrub: true } })
    );
    gsap.from(q('.h2'), { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: q('.h2')[0], start: 'top 85%' } });
  }, { scope: root });

  return (
    <section className="bento-wrap" ref={root} aria-labelledby="menu-title">
      <div className="section-head">
        <p className="eyebrow eyebrow--ink"><span className="eyebrow__line" />The full menu</p>
        <h2 id="menu-title" className="h2 h2--ink">Something for<br /><em>every craving.</em></h2>
      </div>
      <div className="bento">
        {bento.map((t) => (
          <a key={t.key} className={`tile tile--${t.key}`} href="#" data-cursor={t.cursor}>
            <div className="tile__text">
              <small>{t.label}</small>
              <h3>{t.title}</h3>
              <span className="tile__price">{t.price}</span>
            </div>
            <Image className="tile__img" src={t.img} alt={t.alt} width={t.w} height={t.h} sizes="(max-width: 600px) 70vw, (max-width: 1000px) 45vw, 30vw" />
          </a>
        ))}
      </div>
    </section>
  );
}
