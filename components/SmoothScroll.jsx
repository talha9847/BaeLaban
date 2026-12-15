'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, setLenis, getLenis, onReady, prefersReduced } from '@/lib/site';

// Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis stay in lockstep.
export default function SmoothScroll() {
  useEffect(() => {
    let lenis = null;
    let tick = null;
    if (!prefersReduced()) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
      lenis.stop();
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    }
    const offReady = onReady(() => {
      lenis && lenis.start();
      ScrollTrigger.refresh();
    });

    // in-page anchors scroll smoothly
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const l = getLenis();
      l ? l.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      offReady();
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
