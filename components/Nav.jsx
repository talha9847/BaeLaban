'use client';

import Image from 'next/image';
import { ScrollTrigger, useGSAP } from '@/lib/site';

export default function Nav() {
  useGSAP(() => {
    const nav = document.querySelector('.nav');
    let lastY = 0;
    // hide on scroll down, show on scroll up
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (self) => {
        const y = self.scroll();
        nav.classList.toggle('is-hidden', y > lastY && y > 200);
        lastY = y;
      },
    });
    // switch to ink colours over the light sections (refreshPriority -1 so it measures after the pinned lineup)
    ScrollTrigger.create({
      trigger: '.bento-wrap', start: 'top 60px', endTrigger: '.store', end: 'bottom 60px', refreshPriority: -1,
      toggleClass: { targets: nav, className: 'nav--light' },
    });
  });

  return (
    <header className="nav">
      <a href="#top" className="nav__brand" aria-label="Bae Laban home">
        <Image src="/img/logo.jpg" alt="" width={40} height={41} priority />
        <span>Bae Laban</span>
      </a>
      <nav className="nav__links" aria-label="Main">
        <a href="#lineup">Menu</a>
        <a href="#store">Stores</a>
        <a href="#franchise">Franchise</a>
      </nav>
      <a href="#lineup" className="btn btn--glass magnetic">Order now <span className="btn__dot" /></a>
    </header>
  );
}
