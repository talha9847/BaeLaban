'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/site';
import { lineup } from '@/data/menu';

// Pinned horizontal gallery; the stage colour follows the flavour on screen.
export default function Lineup() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const section = root.current;
    const track = q('.lineup__track')[0];
    const slides = q('.slide');
    const bar = q('.lineup__progress span')[0];

    let active = -1;
    const setActive = (i) => {
      if (i === active) return;
      active = i;
      section.style.backgroundColor = lineup[i].bg;
      slides.forEach((s, j) =>
        gsap.to(s.querySelector('img'), { scale: j === i ? 1 : 0.86, opacity: j === i ? 1 : 0.45, duration: 0.9, ease: 'expo.out' })
      );
    };
    setActive(0);

    const dist = () => track.scrollWidth - window.innerWidth;
    gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: section, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => {
          gsap.set(bar, { scaleX: s.progress });
          setActive(Math.min(slides.length - 1, Math.round(s.progress * (slides.length - 1))));
        },
      },
    });
  }, { scope: root });

  return (
    <section className="lineup" id="lineup" ref={root} aria-label="The lineup" style={{ backgroundColor: lineup[0].bg }}>
      <div className="lineup__head">
        <p className="eyebrow"><span className="eyebrow__line" />The lineup</p>
        <h2 className="h2">Pick your <em>weakness.</em></h2>
      </div>
      <div className="lineup__track">
        {lineup.map((item, i) => (
          <article className="slide" key={item.name} style={{ '--glow': item.glow }}>
            <div className="slide__glow" />
            <Image src={item.img} alt={item.name} width={item.w} height={item.h} sizes="(max-width: 1000px) 80vw, 45vw" data-cursor="Order" />
            <div className="slide__meta">
              <span className="slide__idx">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.name}</h3>
              <p>{item.line}</p>
              <span className="slide__price">{item.tag}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="lineup__progress" aria-hidden="true"><span /></div>
    </section>
  );
}
