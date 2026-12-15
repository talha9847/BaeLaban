'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/site';
import { franchiseStats, contact } from '@/data/menu';

// Franchise: a step pyramid rises under the offer.
export default function Franchise() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q('.pyramid span'), { scaleY: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: root.current, start: 'top 55%' } });
    gsap.from(q('.franchise__stats > div'), { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: q('.franchise__stats')[0], start: 'top 85%' } });
    gsap.from(q('.h2'), { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: q('.h2')[0], start: 'top 85%' } });
  }, { scope: root });

  return (
    <section className="franchise" id="franchise" ref={root} aria-labelledby="fr-title">
      <div className="pyramid" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ '--i': i }} />)}
      </div>
      <div className="franchise__inner">
        <p className="eyebrow"><span className="eyebrow__line" />Franchise · FOFO</p>
        <h2 id="fr-title" className="h2">Build your own<br /><em>dessert destination.</em></h2>
        <p className="franchise__lede">Compact outlets, a lean team of six, and central-kitchen supply. You run the store; we bring the brand, training and marketing.</p>
        <div className="franchise__stats">
          {franchiseStats.map((s) => (
            <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
        </div>
        <div className="franchise__cta">
          <a href="#" className="btn btn--gold magnetic">Request the franchise kit</a>
          <a href={`tel:${contact.tel}`} className="btn btn--glass magnetic">{contact.phone}</a>
        </div>
      </div>
    </section>
  );
}
