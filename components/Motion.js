'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    let cancelled = false;
    const land = () => {
      if (cancelled) return;
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const frame = requestAnimationFrame(() => requestAnimationFrame(land));
    if (window.location.hash) document.fonts?.ready.then(land);
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }, [pathname]);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = document.querySelector('.hero');
      if (hero) {
        gsap.from('.hero-copy > *', { y: 18, opacity: 0, duration: 0.75, stagger: 0.07, ease: 'power2.out' });
        gsap.fromTo('.hero-media img', { scale: 1.025 }, { scale: 1, duration: 1.8, ease: 'power2.out', force3D: true });
      }
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });
  return null;
}
