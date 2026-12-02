'use client';

import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { contact, navItems } from '../data/content';
import { SocialIcon } from './Icons';

export default function Footer() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const update = () => document.documentElement.style.setProperty('--footer-h', `${ref.current?.offsetHeight || 128}px`);
    const observer = new ResizeObserver(update);
    if (ref.current) observer.observe(ref.current);
    update();
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer">
      <div className="footer-main shell">
        <Link href="/" prefetch={false} className="footer-brand" aria-label="La Tribu Bali home">LA TRIBU</Link>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navItems.slice(0, 5).map(([label, href]) => <Link key={href} href={href} prefetch={false}>{label}</Link>)}
          <Link href="/training" prefetch={false}>YTT & retreats</Link>
        </nav>
        <div className="footer-socials">
          <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="La Tribu on Instagram"><SocialIcon name="instagram" /></a>
          <a href={contact.facebook} target="_blank" rel="noreferrer" aria-label="La Tribu on Facebook"><SocialIcon name="facebook" /></a>
          <a href={`mailto:${contact.email}`} aria-label={`Email ${contact.email}`}><SocialIcon name="mail" /></a>
          <a href={`tel:${contact.phoneHref}`} aria-label={`Call La Tribu at ${contact.phone}`}><SocialIcon name="phone" /></a>
        </div>
      </div>
      <div className="footer-base shell">
        <div className="legal-links"><Link href="/legal#privacy" prefetch={false}>Privacy</Link><Link href="/legal#terms_and_conditions" prefetch={false}>Terms</Link><Link href="/legal#studio-waiver" prefetch={false}>Studio waiver</Link></div>
        <p>© {new Date().getFullYear()} La Tribu Bali</p>
      </div>
    </footer>
  );
}
