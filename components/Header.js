'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '../data/content';
import { MenuIcon, Arrow } from './Icons';

export default function Header() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ pathname, open: false });
  const open = menuState.pathname === pathname && menuState.open;
  const setOpen = useCallback((value) => setMenuState({ pathname, open: typeof value === 'function' ? value(open) : value }), [pathname, open]);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => panelRef.current?.querySelector('a')?.focus());
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === 'Tab') {
        const items = [toggleRef.current, ...panelRef.current.querySelectorAll('a, button')].filter(Boolean);
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', onKeyDown);
    const media = window.matchMedia('(min-width: 1101px)');
    const onResize = () => { if (media.matches) setOpen(false); };
    media.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      media.removeEventListener('change', onResize);
      document.body.style.overflow = previousOverflow;
      if (main) main.inert = false;
      if (footer) footer.inert = false;
    };
  }, [open, setOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" prefetch={false} aria-label="La Tribu Bali home">
          <img src="/images/logo.png" width="622" height="132" alt="La Tribu Bali" fetchPriority="high" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <Link key={href} href={href} prefetch={false} className={pathname === href ? 'active' : ''} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <Link className="button button-dark header-cta" href="/book" prefetch={false}>Book a class<Arrow /></Link>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><MenuIcon open={open} /></button>
      </div>
      <div ref={panelRef} className="mobile-menu" id="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile navigation">
          {navItems.map(([label, href]) => <Link key={href} href={href} prefetch={false} onClick={() => setOpen(false)} aria-current={pathname === href ? 'page' : undefined}>{label}<Arrow /></Link>)}
          <Link className="button button-dark" href="/book" prefetch={false} onClick={() => setOpen(false)}>Book a class<Arrow /></Link>
        </nav>
        <p>Yoga, dance and movement in Uluwatu, Bali.</p>
        <div className="menu-visual arch-frame"><img src="/images/community-800.webp" width="800" height="1067" alt="" loading="lazy" decoding="async" /></div>
      </div>
    </header>
  );
}
