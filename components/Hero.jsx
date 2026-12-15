'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, onReady, prefersReduced, finePointer } from '@/lib/site';
import { createHalo } from '@/lib/halo';
import { createParticles } from '@/lib/particles';
import { hero } from '@/data/menu';

const WORD = 'BAE LABAN';

// Hero: glowing arch (WebGL) + the product as hero, with toppings drifting in depth around it.
export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const reduce = prefersReduced();
    const word = q('.hero__word')[0];
    const inner = q('.hero__word-inner')[0];
    const chars = q('.ch');
    const cup = q('.hero__cup')[0];
    const product = q('.hero__product')[0];

    const halo = createHalo(q('.hero__gl')[0]);
    const back = createParticles(q('.hero__particles--back')[0], { count: 34, depth: [0.15, 0.6], blurFar: 3.5 });
    const front = createParticles(q('.hero__particles--front')[0], { count: 9, depth: [0.85, 1], blurFar: 0, blurNear: 5 });

    // fit the wordmark to 90% of the viewport at its widest axis setting
    const fit = () => {
      const prev = word.style.fontVariationSettings;
      word.style.fontVariationSettings = '"wdth" 150';
      word.style.fontSize = '100px';
      const w = inner.getBoundingClientRect().width;
      word.style.fontSize = Math.min(240, (window.innerWidth * 0.9 * 100) / w) + 'px';
      word.style.fontVariationSettings = prev;
    };
    fit();
    window.addEventListener('resize', fit);

    // scroll: the arch opens, the bowl sinks, the toppings scatter (built before the intro so it records the resting state)
    gsap.timeline({
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: 'bottom top', scrub: true,
        onUpdate: (s) => { halo && halo.setOpen(s.progress); back.setSpread(s.progress); front.setSpread(s.progress * 1.5); },
      },
    })
      .to(product, { yPercent: 22, scale: 0.82, ease: 'none' }, 0)
      .to(word, { yPercent: -30, opacity: 0.15, letterSpacing: '0.12em', ease: 'none' }, 0)
      .to(q('.hero__bottom, .hero__top'), { opacity: 0, y: -40, ease: 'none' }, 0);

    // intro, played when the loader lifts
    const wd = { w: 60 };
    const intro = gsap.timeline({ paused: true });
    intro
      .from(chars, { yPercent: 120, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: 0.045 })
      .fromTo(wd, { w: 60 }, { w: 150, duration: 1.8, ease: 'expo.out', onUpdate: () => (word.style.fontVariationSettings = `"wdth" ${wd.w}`) }, 0)
      .from(cup, { yPercent: 40, scale: 0.7, rotate: -14, opacity: 0, duration: 1.6, ease: 'expo.out' }, 0.25)
      .from(q('.hero__shadow'), { opacity: 0, scaleX: 0.4, duration: 1.4, ease: 'expo.out' }, 0.4)
      .from(q('.hero__top, .mini-card, .hero__tag, .hero__buy'), { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 0.6)
      .from(document.querySelector('.nav'), { y: -40, opacity: 0, duration: 1, ease: 'expo.out' }, 0.7);
    if (!reduce) {
      intro.add(() => {
        gsap.to(cup, { y: -16, rotate: 2.5, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        gsap.to(q('.hero__shadow'), { scaleX: 0.86, opacity: 0.7, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
    }
    const offReady = onReady(() => { fit(); intro.play(); });

    // pointer parallax
    let onMove = null;
    if (finePointer() && !reduce) {
      const px = gsap.quickTo(product, 'x', { duration: 1.2, ease: 'expo.out' });
      const py = gsap.quickTo(product, 'y', { duration: 1.2, ease: 'expo.out' });
      const wx = gsap.quickTo(word, 'x', { duration: 1.4, ease: 'expo.out' });
      onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
        px(nx * 26); py(ny * 18); wx(nx * -22);
        halo && halo.setMouse(nx, -ny);
        back.setMouse(nx, ny);
        front.setMouse(nx * 1.6, ny * 1.6);
      };
      window.addEventListener('pointermove', onMove);
    }

    return () => {
      offReady();
      window.removeEventListener('resize', fit);
      if (onMove) window.removeEventListener('pointermove', onMove);
      halo && halo.destroy();
      back.destroy();
      front.destroy();
    };
  }, { scope: root });

  const { product, trending } = hero;

  return (
    <section className="hero" ref={root} aria-labelledby="hero-title">
      <canvas className="hero__gl" aria-hidden="true" />
      <canvas className="hero__particles hero__particles--back" aria-hidden="true" />

      <div className="hero__top">
        <p className="eyebrow"><span className="eyebrow__line" />Authentic Egyptian dessert · Mumbai</p>
      </div>

      <h1 id="hero-title" className="hero__word" aria-label="Bae Laban">
        <span className="hero__word-inner" aria-hidden="true">
          {[...WORD].map((c, i) => <span className="ch" key={i}>{c === ' ' ? ' ' : c}</span>)}
        </span>
      </h1>

      <div className="hero__product" data-cursor="Order">
        <Image className="hero__cup" src={product.img} alt={`${product.name} laban bowl`} width={product.w} height={product.h} priority sizes="(max-width: 1000px) 74vw, 31vw" />
        <div className="hero__shadow" />
      </div>

      <canvas className="hero__particles hero__particles--front" aria-hidden="true" />

      <div className="hero__bottom">
        <a href="#lineup" className="mini-card" data-cursor="View">
          <Image src={trending.img} alt="" width={128} height={102} />
          <span>
            <small>Trending this week</small>
            <strong>{trending.name}</strong>
          </span>
          <span className="mini-card__arrow" aria-hidden="true">↗</span>
        </a>

        <div className="hero__tag">
          <p className="hero__lede">Velvet-thick laban, layered by hand and<br /> crowned with pistachio &amp; Lotus.</p>
          <p className="hero__ar" lang="ar">باي لبن</p>
        </div>

        <div className="hero__buy">
          <div>
            <small>{product.line}</small>
            <strong>{product.name}</strong>
          </div>
          <div className="hero__price">₹{product.price}</div>
          <a href="#lineup" className="btn btn--gold magnetic">Order now</a>
        </div>
      </div>
    </section>
  );
}
