'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/site';
import { contact } from '@/data/menu';

export default function Footer() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q('.footer__big'), { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } });
    gsap.from(q('.footer__halo'), { scale: 0.6, opacity: 0, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } });
  }, { scope: root });

  return (
    <footer className="footer" ref={root}>
      <div className="footer__halo" aria-hidden="true" />
      <p className="footer__big">Made for <em>craving.</em></p>
      <div className="footer__row">
        <span>© 2026 Bae Laban · Mumbai, India</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href="#">{contact.instagram}</a>
      </div>
    </footer>
  );
}
