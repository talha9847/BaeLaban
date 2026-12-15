'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Lenis instance, shared between the smooth-scroll provider and anything that needs to scroll programmatically. */
let lenis = null;
export const setLenis = (l) => { lenis = l; };
export const getLenis = () => lenis;

/* "Site ready" signal: the loader fires it when it lifts, the hero waits for it to play its intro. */
const READY = 'bl:ready';
export const isReady = () => typeof document !== 'undefined' && document.documentElement.dataset.ready === '1';
export function markReady() {
  document.documentElement.dataset.ready = '1';
  window.dispatchEvent(new Event(READY));
}
export function onReady(cb) {
  if (isReady()) { cb(); return () => {}; }
  const h = () => cb();
  window.addEventListener(READY, h, { once: true });
  return () => window.removeEventListener(READY, h);
}

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export { gsap, ScrollTrigger, useGSAP };
